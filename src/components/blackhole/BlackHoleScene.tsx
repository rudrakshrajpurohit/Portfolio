import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollTelemetry } from '../../types/scroll';
import {
  accretionDiskFragmentShader,
  accretionDiskVertexShader,
  lensingArchFragmentShader,
  lensingArchVertexShader,
  photonHaloFragmentShader,
  photonHaloVertexShader,
} from './shaders';

interface BlackHoleSceneProps {
  telemetry: React.MutableRefObject<ScrollTelemetry>;
  reducedMotion: boolean;
  isMobile: boolean;
}

const CORE_RADIUS = 1.62;
const DISK_INNER = 1.72;
const DISK_OUTER = 6.9;

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function BlackHoleScene({
  telemetry,
  reducedMotion,
  isMobile,
}: BlackHoleSceneProps) {
  const { camera } = useThree();

  const rootGroupRef = useRef<THREE.Group>(null);
  const blackHoleGroupRef = useRef<THREE.Group>(null);
  const diskGroupRef = useRef<THREE.Group>(null);
  const geodesicRef = useRef<THREE.LineSegments>(null);
  const orbitalRingsRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const starfieldRef = useRef<THREE.Points>(null);
  const interiorFieldRef = useRef<THREE.Points>(null);
  const haloMeshRef = useRef<THREE.Mesh>(null);
  const archMeshRef = useRef<THREE.Mesh>(null);

  const accumulatedDiskTime = useRef(0);
  const smoothedDive = useRef(0);
  const smoothedPointerX = useRef(0);
  const smoothedPointerY = useRef(0);

  // Target hero framing offset: slightly right of center on desktop, centered on mobile
  const targetOffsetX = isMobile ? 0 : 1.52;
  const targetOffsetY = isMobile ? 0.52 : 0.24;

  // Custom shader materials
  const diskMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: accretionDiskVertexShader,
        fragmentShader: accretionDiskFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 1 },
          uInnerRadius: { value: DISK_INNER },
          uOuterRadius: { value: DISK_OUTER },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  const haloMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: photonHaloVertexShader,
        fragmentShader: photonHaloFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  const archMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: lensingArchVertexShader,
        fragmentShader: lensingArchFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0.92 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  // Faint geodesic wireframe inside/just over the event horizon core
  const geodesicGeometry = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(CORE_RADIUS + 0.015, 2);
    const wire = new THREE.WireframeGeometry(ico);
    ico.dispose();
    return wire;
  }, []);

  // Delicate concentric orbital rings around the accretion disk
  const orbitalRingLines = useMemo(() => {
    const radii = [2.15, 2.55, 3.05, 3.7, 4.45, 5.25];
    const material = new THREE.LineBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return {
      material,
      lines: radii.map((radius) => {
        const segments = 128;
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          pts.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(pts);
        return new THREE.Line(geometry, material);
      }),
    };
  }, []);

  // Rotating accretion disk dust particles
  const accretionParticles = useMemo(() => {
    const count = isMobile ? 1600 : 3800;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const rand = seededRandom(4207);

    for (let i = 0; i < count; i++) {
      // Bias density closer to the inner photon ring
      const u = Math.pow(rand(), 1.65);
      const r = DISK_INNER + u * (DISK_OUTER * 0.94 - DISK_INNER);
      const angle = rand() * Math.PI * 2;
      const verticalSpread = (rand() - 0.5) * (0.06 + u * 0.34);

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = Math.sin(angle) * r;
      positions[i * 3 + 2] = verticalSpread;
      sizes[i] = 0.6 + rand() * 1.4;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geometry;
  }, [isMobile]);

  // Subtle deep-space background starfield (outer hero view)
  const starfieldGeometry = useMemo(() => {
    const count = isMobile ? 220 : 480;
    const positions = new Float32Array(count * 3);
    const rand = seededRandom(9001);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 38;
      positions[i * 3 + 1] = (rand() - 0.5) * 24;
      positions[i * 3 + 2] = -6 - rand() * 20;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [isMobile]);

  // Calm interior deep-space particle field revealed after the event horizon flash
  const interiorFieldGeometry = useMemo(() => {
    const count = isMobile ? 450 : 1200;
    const positions = new Float32Array(count * 3);
    const rand = seededRandom(1337);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 28;
      positions[i * 3 + 1] = (rand() - 0.5) * 20;
      positions[i * 3 + 2] = -14 + rand() * 22;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [isMobile]);

  const particlesMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#ffffff',
        size: isMobile ? 0.048 : 0.042,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      }),
    [isMobile],
  );

  const starfieldMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#e5e5e5',
        size: isMobile ? 0.068 : 0.056,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    [isMobile],
  );

  const interiorMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#d8d8d8',
        size: isMobile ? 0.055 : 0.046,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      }),
    [isMobile],
  );

  const geodesicMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.14,
      }),
    [],
  );

  // Clean GPU resource disposal on unmount
  useEffect(() => {
    return () => {
      diskMaterial.dispose();
      haloMaterial.dispose();
      archMaterial.dispose();
      geodesicGeometry.dispose();
      orbitalRingLines.lines.forEach((l) => l.geometry.dispose());
      orbitalRingLines.material.dispose();
      accretionParticles.dispose();
      starfieldGeometry.dispose();
      interiorFieldGeometry.dispose();
      particlesMaterial.dispose();
      starfieldMaterial.dispose();
      interiorMaterial.dispose();
      geodesicMaterial.dispose();
    };
  }, [
    diskMaterial,
    haloMaterial,
    archMaterial,
    geodesicGeometry,
    orbitalRingLines,
    accretionParticles,
    starfieldGeometry,
    interiorFieldGeometry,
    particlesMaterial,
    starfieldMaterial,
    interiorMaterial,
    geodesicMaterial,
  ]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = telemetry.current;

    // Lenis already provides smooth scroll inertia, so keep camera coupling tight
    // to eliminate double-damping lag/jitter.
    const dampFactor = reducedMotion ? 1 : 1 - Math.exp(-delta * 24);
    smoothedDive.current = THREE.MathUtils.lerp(smoothedDive.current, t.diveProgress, dampFactor);
    const dive = smoothedDive.current;

    const pointerDamp = reducedMotion ? 1 : 1 - Math.exp(-delta * 6);
    smoothedPointerX.current = THREE.MathUtils.lerp(
      smoothedPointerX.current,
      reducedMotion ? 0 : t.pointerX,
      pointerDamp,
    );
    smoothedPointerY.current = THREE.MathUtils.lerp(
      smoothedPointerY.current,
      reducedMotion ? 0 : t.pointerY,
      pointerDamp,
    );

    const px = smoothedPointerX.current;
    const py = smoothedPointerY.current;

    // Ease dive progress for cinematic zoom acceleration into the event horizon
    const easeDive = Math.pow(dive, 1.38);

    // Fade outer black hole assets near the event horizon threshold (0.78 -> 0.98)
    const horizonFade = 1 - THREE.MathUtils.smoothstep(dive, 0.78, 0.98);
    const showBlackHole = horizonFade > 0.008;

    if (blackHoleGroupRef.current) {
      blackHoleGroupRef.current.visible = showBlackHole;
    }
    if (starfieldRef.current) {
      starfieldRef.current.visible = dive < 0.92;
    }

    // Reveal the calm interior particle field right after the flash threshold
    const interiorReveal = THREE.MathUtils.smoothstep(dive, 0.78, 0.98);
    interiorMaterial.opacity = interiorReveal * 0.62;
    if (interiorFieldRef.current) {
      interiorFieldRef.current.visible = interiorReveal > 0.008;
      const driftSpeed = reducedMotion ? 0 : 1;
      const postDiveOffset = Math.max(0, t.pageProgress - 0.35) * 4.2;
      interiorFieldRef.current.rotation.y = state.clock.elapsedTime * 0.018 * driftSpeed;
      interiorFieldRef.current.rotation.x = py * 0.04 + state.clock.elapsedTime * 0.008 * driftSpeed;
      interiorFieldRef.current.position.y = -postDiveOffset * 0.85;
    }

    // Skip heavy accretion shader uniform & transform updates while inside <main>
    if (showBlackHole) {
      const speedMultiplier = reducedMotion ? 0.15 : 1 + easeDive * 6.5;
      accumulatedDiskTime.current += delta * speedMultiplier;

      diskMaterial.uniforms.uTime.value = accumulatedDiskTime.current;
      haloMaterial.uniforms.uTime.value = accumulatedDiskTime.current * 0.8;
      archMaterial.uniforms.uTime.value = accumulatedDiskTime.current * 0.75;

      diskMaterial.uniforms.uOpacity.value = horizonFade;
      haloMaterial.uniforms.uOpacity.value = horizonFade;
      archMaterial.uniforms.uOpacity.value = 0.9 * horizonFade;
      particlesMaterial.opacity = 0.72 * horizonFade;
      geodesicMaterial.opacity = 0.14 * horizonFade;
      orbitalRingLines.material.opacity = 0.12 * horizonFade;

      // Camera zoom directly into the black hole core
      const heroCamZ = isMobile ? 13.8 : 11.2;
      const targetCamX =
        THREE.MathUtils.lerp(0, targetOffsetX, easeDive) + px * (1 - easeDive) * 0.42;
      const targetCamY =
        THREE.MathUtils.lerp(0.12, targetOffsetY, easeDive) + py * (1 - easeDive) * 0.28;
      const targetCamZ = THREE.MathUtils.lerp(heroCamZ, 0.65, easeDive);

      camera.position.set(targetCamX, targetCamY, targetCamZ);
      camera.lookAt(
        THREE.MathUtils.lerp(0, targetOffsetX, easeDive * 1.15),
        THREE.MathUtils.lerp(0.1, targetOffsetY, easeDive * 1.15),
        0,
      );

      if (blackHoleGroupRef.current) {
        blackHoleGroupRef.current.position.set(targetOffsetX, targetOffsetY, 0);
        blackHoleGroupRef.current.rotation.x = py * 0.08 * (1 - easeDive);
        blackHoleGroupRef.current.rotation.y = px * 0.1 * (1 - easeDive);
      }

      if (diskGroupRef.current) {
        const stretch = 1 + Math.pow(dive, 1.9) * 1.95;
        diskGroupRef.current.scale.set(stretch, stretch, 1 + dive * 0.25);
        diskGroupRef.current.rotation.x =
          Math.PI * 0.43 +
          Math.sin(state.clock.elapsedTime * 0.25) * 0.012 * (reducedMotion ? 0 : 1);
        diskGroupRef.current.rotation.z = -0.15 - dive * 0.18;
      }

      if (particlesRef.current && !reducedMotion) {
        particlesRef.current.rotation.z -= delta * (0.11 + easeDive * 1.35);
      }

      if (orbitalRingsRef.current && !reducedMotion) {
        orbitalRingsRef.current.rotation.z += delta * (0.045 + easeDive * 0.55);
      }

      if (geodesicRef.current && !reducedMotion) {
        geodesicRef.current.rotation.y += delta * (0.08 + easeDive * 0.45);
        geodesicRef.current.rotation.x += delta * 0.03;
      }

      if (haloMeshRef.current) {
        haloMeshRef.current.quaternion.copy(camera.quaternion);
        const haloScale = 1 + Math.pow(dive, 1.8) * 1.65;
        haloMeshRef.current.scale.setScalar(haloScale);
      }
      if (archMeshRef.current) {
        archMeshRef.current.quaternion.copy(camera.quaternion);
        const archScale = 1 + Math.pow(dive, 1.85) * 1.8;
        archMeshRef.current.scale.set(archScale * 1.05, archScale, 1);
      }
    }

    if (starfieldRef.current && starfieldRef.current.visible) {
      starfieldMaterial.opacity = 0.65 * (1 - THREE.MathUtils.smoothstep(dive, 0.55, 0.9));
      starfieldRef.current.position.x = -px * 0.35;
      starfieldRef.current.position.y = -py * 0.25;
    }

    if (rootGroupRef.current) {
      rootGroupRef.current.visible = true;
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* Deep-space sparse outer starfield */}
      <points ref={starfieldRef} geometry={starfieldGeometry} material={starfieldMaterial} />

      {/* Calm interior floating particle field (revealed post-horizon flash) */}
      <points
        ref={interiorFieldRef}
        geometry={interiorFieldGeometry}
        material={interiorMaterial}
      />

      {/* Black Hole Hero Assembly */}
      <group ref={blackHoleGroupRef} position={[targetOffsetX, targetOffsetY, 0]}>
        {/* Pitch-black central event horizon shadow sphere */}
        <mesh renderOrder={1}>
          <sphereGeometry args={[CORE_RADIUS, isMobile ? 48 : 64, isMobile ? 48 : 64]} />
          <meshBasicMaterial color="#020202" />
        </mesh>

        {/* Faint geodesic wireframe mesh visible inside the dark core silhouette */}
        <lineSegments
          ref={geodesicRef}
          geometry={geodesicGeometry}
          material={geodesicMaterial}
          renderOrder={2}
        />

        {/* Gravitational lensing arch curving over the top & faint crescent below */}
        <mesh ref={archMeshRef} renderOrder={3} material={archMaterial}>
          <planeGeometry args={[10.8, 7.6]} />
        </mesh>

        {/* Bright crisp photon ring halo billboard */}
        <mesh ref={haloMeshRef} renderOrder={4} material={haloMaterial}>
          <planeGeometry args={[8.1, 8.1]} />
        </mesh>

        {/* Tilted volumetric accretion disk + custom particles + fine orbital rings */}
        <group ref={diskGroupRef} rotation={[Math.PI * 0.43, 0, -0.15]}>
          <mesh renderOrder={5} material={diskMaterial}>
            <ringGeometry args={[DISK_INNER, DISK_OUTER, isMobile ? 96 : 160, 1]} />
          </mesh>

          <points
            ref={particlesRef}
            geometry={accretionParticles}
            material={particlesMaterial}
            renderOrder={6}
          />

          <group ref={orbitalRingsRef} renderOrder={6}>
            {orbitalRingLines.lines.map((lineObj, index) => (
              <primitive key={index} object={lineObj} />
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}
