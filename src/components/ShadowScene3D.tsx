import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ShadowScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const _dummy = new THREE.Object3D();
const _targetPos = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ShadowScene3D({
  scrollProgressRef,
  reducedMotion,
}: ShadowScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 1);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.036);

    // Mandatory studio environment map for metallic/crystalline reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 120);
    camera.position.set(0, 0.4, 15.5);

    // 3-point atmospheric lighting rig (cobalt + royal violet)
    const hemiLight = new THREE.HemisphereLight(0x3b82f6, 0x2e1065, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0e7ff, 1.3);
    keyLight.position.set(8, 10, 12);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6d28d9, 2.0);
    rimLight.position.set(-10, -4, -6);
    scene.add(rimLight);

    const cyanPoint = new THREE.PointLight(0x3b82f6, 12, 28, 1.6);
    cyanPoint.position.set(3.2, 0.5, 4);
    scene.add(cyanPoint);

    // Composite Shadow Monarch Portal Group (multi-part geometry)
    const portalGroup = new THREE.Group();
    portalGroup.position.set(3.4, 0.1, -3.5);
    scene.add(portalGroup);

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x05050a,
      metalness: 0.9,
      roughness: 0.25,
    });

    const cyanEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 1.8,
      metalness: 0.6,
      roughness: 0.22,
    });

    const violetEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x5b21b6,
      emissiveIntensity: 1.7,
      metalness: 0.7,
      roughness: 0.35,
    });

    // Primary beveled outer frame ring
    const outerFrame = new THREE.Mesh(
      new THREE.TorusGeometry(4.6, 0.14, 16, 84),
      obsidianMat,
    );
    portalGroup.add(outerFrame);

    // Secondary glowing cyan energy ring
    const innerCyanRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.045, 12, 96),
      cyanEmissiveMat,
    );
    portalGroup.add(innerCyanRing);

    // Counter-rotating violet arc segments
    const sigilGroup = new THREE.Group();
    portalGroup.add(sigilGroup);
    const segmentGeo = new THREE.TorusGeometry(
      3.78,
      0.032,
      8,
      28,
      Math.PI * 0.42,
    );
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(segmentGeo, violetEmissiveMat);
      seg.rotation.z = (i * Math.PI) / 2;
      sigilGroup.add(seg);
    }

    // Accent diamond nodes around outer ring
    const nodeGeo = new THREE.OctahedronGeometry(0.18, 0);
    const nodeGroup = new THREE.Group();
    portalGroup.add(nodeGroup);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const node = new THREE.Mesh(
        nodeGeo,
        i % 3 === 0 ? cyanEmissiveMat : obsidianMat,
      );
      node.position.set(Math.cos(angle) * 4.88, Math.sin(angle) * 4.88, 0.05);
      node.rotation.z = angle + Math.PI / 4;
      node.scale.set(0.85, 1.35, 0.6);
      nodeGroup.add(node);
    }

    // Inner dimensional vortex shader disc
    const vortexGeo = new THREE.CircleGeometry(3.65, 64);
    const vortexMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float angle = atan(p.y, p.x);

          float swirl = sin(angle * 4.0 - r * 7.0 + uTime * 0.9) * 0.5 + 0.5;
          float pulse = sin(r * 10.0 - uTime * 1.4) * 0.5 + 0.5;

          float core = smoothstep(0.95, 0.05, r);
          float rim = smoothstep(0.65, 0.96, r) * (1.0 - smoothstep(0.96, 1.0, r));

          vec3 abyss = vec3(0.0, 0.0, 0.01);
          vec3 violet = vec3(0.37, 0.19, 0.73);
          vec3 cyan = vec3(0.23, 0.51, 0.96);

          vec3 col = mix(abyss, violet, swirl * 0.48 * core);
          col = mix(col, cyan, (pulse * 0.25 * rim) + rim * 0.85);

          float alpha = clamp((rim * 0.72 + core * 0.34) * uIntensity, 0.0, 0.84);
          alpha *= (1.0 - smoothstep(0.94, 1.0, r));
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const vortexMesh = new THREE.Mesh(vortexGeo, vortexMat);
    vortexMesh.position.z = -0.08;
    portalGroup.add(vortexMesh);

    // Instanced drifting obsidian/glass shards
    const isMobile = width < 768;
    const shardCount = isMobile ? 36 : 72;
    const shardGeo = new THREE.TetrahedronGeometry(0.16, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.35,
    });
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    shards.frustumCulled = false;

    const shardData = Array.from({ length: shardCount }, (_, idx) => {
      const seed = idx * 1.6180339;
      return {
        x: (Math.sin(seed * 12.7) * 0.5) * 26,
        y: (Math.cos(seed * 7.3) * 0.5) * 16,
        z: -12 + ((idx * 17) % 20),
        rotX: seed * 3.1,
        rotY: seed * 1.9,
        speed: 0.2 + (idx % 7) * 0.08,
        scale: 0.5 + (idx % 5) * 0.28,
        phase: seed * 5.2,
      };
    });

    const colorA = new THREE.Color(0x3b82f6);
    const colorB = new THREE.Color(0x6d28d9);
    const colorC = new THREE.Color(0xe2e8f0);
    for (let i = 0; i < shardCount; i++) {
      const d = shardData[i];
      _dummy.position.set(d.x, d.y, d.z);
      _dummy.scale.set(d.scale * 0.6, d.scale * 1.4, d.scale * 0.4);
      _dummy.updateMatrix();
      shards.setMatrixAt(i, _dummy.matrix);
      shards.setColorAt(i, i % 3 === 0 ? colorA : i % 3 === 1 ? colorB : colorC);
    }
    shards.instanceMatrix.needsUpdate = true;
    if (shards.instanceColor) shards.instanceColor.needsUpdate = true;
    shards.computeBoundingSphere();
    scene.add(shards);

    // Shadow energy dust particle field
    const particleCount = isMobile ? 260 : 620;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22 - 3;
      const pick = Math.random();
      const c = pick < 0.58 ? colorA : pick < 0.85 ? colorB : colorC;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync
        ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderFrame = (elapsed: number, delta: number) => {
      const scroll = scrollProgressRef.current;
      const motionFactor = reducedMotion ? 0 : 1;

      vortexMat.uniforms.uTime.value = elapsed * motionFactor;
      vortexMat.uniforms.uIntensity.value = Math.max(0.28, 1.0 - scroll * 0.55);

      // Subtle scroll-driven portal drift & perspective shift
      const desktopOffset = window.innerWidth < 768 ? 0 : 3.4 - scroll * 3.2;
      _targetPos.set(
        desktopOffset + pointerRef.current.x * 0.55 * motionFactor,
        0.1 - scroll * 1.4 + pointerRef.current.y * 0.35 * motionFactor,
        -3.5 - scroll * 5.2,
      );
      const damp = reducedMotion ? 1 : 1 - Math.exp(-3.5 * Math.min(delta, 0.05));
      portalGroup.position.lerp(_targetPos, damp);

      portalGroup.rotation.y =
        (pointerRef.current.x * 0.18 - scroll * 0.38) * motionFactor;
      portalGroup.rotation.x = (-pointerRef.current.y * 0.12) * motionFactor;

      innerCyanRing.rotation.z = elapsed * 0.22 * motionFactor;
      sigilGroup.rotation.z = -elapsed * 0.31 * motionFactor;
      nodeGroup.rotation.z = elapsed * 0.08 * motionFactor;

      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        pointerRef.current.x * 0.9 * motionFactor,
        2.5,
        Math.min(delta, 0.05),
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        0.4 + pointerRef.current.y * 0.55 * motionFactor - scroll * 0.9,
        2.5,
        Math.min(delta, 0.05),
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        15.5 + scroll * 3.5,
        2.5,
        Math.min(delta, 0.05),
      );
      camera.lookAt(0, -scroll * 0.6, -3);

      particles.rotation.y = elapsed * 0.018 * motionFactor;
      particles.position.y = scroll * 2.2;

      for (let i = 0; i < shardCount; i++) {
        const d = shardData[i];
        const driftY = Math.sin(elapsed * d.speed + d.phase) * 0.85 * motionFactor;
        _dummy.position.set(d.x, d.y + driftY + scroll * 3.0, d.z);
        _dummy.rotation.set(
          d.rotX + elapsed * d.speed * 0.4 * motionFactor,
          d.rotY + elapsed * d.speed * 0.6 * motionFactor,
          0,
        );
        _dummy.scale.set(d.scale * 0.55, d.scale * 1.45, d.scale * 0.35);
        _dummy.updateMatrix();
        shards.setMatrixAt(i, _dummy.matrix);
      }
      shards.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      renderFrame(elapsed, delta);

      if (reducedMotion) {
        return;
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      envTexture.dispose();
      outerFrame.geometry.dispose();
      innerCyanRing.geometry.dispose();
      segmentGeo.dispose();
      nodeGeo.dispose();
      vortexGeo.dispose();
      vortexMat.dispose();
      obsidianMat.dispose();
      cyanEmissiveMat.dispose();
      violetEmissiveMat.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, reducedMotion]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(34,211,238,0.12), transparent 36%), radial-gradient(circle at 30% 60%, rgba(124,58,237,0.12), transparent 40%), #03050a',
        }}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
