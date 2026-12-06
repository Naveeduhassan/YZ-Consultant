import { useEffect, useRef } from 'react';
import {
  BufferAttribute,
  BufferGeometry,
  Clock,
  Color,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

/**
 * Lightweight, mobile-safe Three.js WebGL canvas rendering an atmospheric
 * Deep Navy & Champagne Gold planetary horizon, GPU starfield particles, and
 * a smooth orbital flight arc behind the Hero skyline.
 */
export function HeroHorizonCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: WebGLRenderer | null = null;
    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 0.35, 7.2);

    // 1. Custom GLSL Fresnel Atmospheric Horizon Sphere
    const globeGeo = new SphereGeometry(4.6, isMobile ? 48 : 72, isMobile ? 48 : 72);
    const globeMat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uCoreColor: { value: new Color('#071A35') },
        uRimColor: { value: new Color('#1F5DA8') },
        uGoldColor: { value: new Color('#C6A15B') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uCoreColor;
        uniform vec3 uRimColor;
        uniform vec3 uGoldColor;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.4);
          float topGlow = smoothstep(-0.15, 0.85, vNormal.y);
          float shimmer = 0.88 + 0.12 * sin(uTime * 0.7 + vNormal.x * 3.0);
          vec3 col = mix(uCoreColor, uRimColor, fresnel * 0.85);
          col = mix(col, uGoldColor, fresnel * topGlow * 0.55 * shimmer);
          float alpha = clamp(0.18 + fresnel * 0.78 * topGlow, 0.0, 0.92);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const globeMesh = new Mesh(globeGeo, globeMat);
    globeMesh.position.set(0.35, -4.25, -1.6);
    scene.add(globeMesh);

    // 2. Champagne Gold Orbital Flight Trajectory Arc + Traveling Light Pulse
    const curve = new QuadraticBezierCurve3(
      new Vector3(-4.2, -1.45, -0.6),
      new Vector3(0.45, 1.85, 0.35),
      new Vector3(4.3, -0.85, -0.9),
    );
    const tubeGeo = new TubeGeometry(curve, 64, 0.012, 8, false);
    const tubeMat = new MeshBasicMaterial({
      color: '#C6A15B',
      transparent: true,
      opacity: 0.45,
    });
    const arcMesh = new Mesh(tubeGeo, tubeMat);
    scene.add(arcMesh);

    const beaconGeo = new SphereGeometry(0.055, 16, 16);
    const beaconMat = new MeshBasicMaterial({
      color: '#F6DFAB',
      transparent: true,
      opacity: 0.95,
    });
    const beaconMesh = new Mesh(beaconGeo, beaconMat);
    scene.add(beaconMesh);

    // 3. Lightweight GPU Starfield Particles
    const starCount = isMobile ? 80 : 170;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 5.6 - 1.2;
      positions[i * 3 + 2] = -2.5 - Math.random() * 4.5;
    }
    const starsGeo = new BufferGeometry();
    starsGeo.setAttribute('position', new BufferAttribute(positions, 3));
    const starsMat = new PointsMaterial({
      color: '#E7ECF3',
      size: isMobile ? 0.035 : 0.04,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true,
    });
    const stars = new Points(starsGeo, starsMat);
    scene.add(stars);

    // Pointer parallax (desktop fine pointer only)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const onPointerMove = (e: PointerEvent) => {
      if (!isFinePointer) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = nx * 0.22;
      pointerTarget.y = -ny * 0.14;
    };

    if (isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    // ResizeObserver for container-accurate sizing
    const resizeObserver = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const width = container.clientWidth;
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    // Pause animation when Hero is offscreen
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    visibilityObserver.observe(container);

    let rafId = 0;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const clock = new Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const elapsed = clock.getElapsedTime();
      globeMat.uniforms.uTime.value = elapsed;

      // Subtle beacon travel along orbital flight arc
      const progress = (elapsed * 0.09) % 1;
      const point = curve.getPointAt(progress);
      beaconMesh.position.copy(point);

      stars.rotation.y = elapsed * 0.012;

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.05;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.05;
      camera.position.x = pointerCurrent.x;
      camera.position.y = 0.35 + pointerCurrent.y;
      camera.lookAt(0, -0.1, -1.5);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      if (isFinePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      if (renderer) {
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
      globeGeo.dispose();
      globeMat.dispose();
      tubeGeo.dispose();
      tubeMat.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
    };
  }, [prefersReduced]);

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1]"
    />
  );
}
export default HeroHorizonCanvas;
