// Test for the r3f-3d skill: physics BAKED once with Rapier (deterministic, any frame order) + Bloom glow.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import RAPIER from '@dimforge/rapier3d-compat';

const COLORS = ['#ff2d95', '#00e5ff', '#ffd400', '#7cff4f', '#b388ff'];
type Pose = { p: [number, number, number]; q: [number, number, number, number] };

// Simulate every frame once, return poses[frame][body].
async function bake(frames: number, fps: number): Promise<Pose[][]> {
  await RAPIER.init();
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = 1 / fps;
  world.createCollider(RAPIER.ColliderDesc.cuboid(10, 0.5, 10).setTranslation(0, -2, 0));
  const bodies = COLORS.map((_, i) => {
    const b = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic().setTranslation((i - 2) * 0.9, 4 + i * 1.6, 0)
        .setRotation({ x: Math.sin(i / 2), y: 0, z: 0, w: Math.cos(i / 2) }));
    world.createCollider(RAPIER.ColliderDesc.cuboid(0.5, 0.5, 0.5).setRestitution(0.5), b);
    return b;
  });
  const out: Pose[][] = [];
  for (let f = 0; f < frames; f++) {
    out.push(bodies.map((b) => {
      const t = b.translation(); const r = b.rotation();
      return { p: [t.x, t.y, t.z], q: [r.x, r.y, r.z, r.w] };
    }));
    world.step();
  }
  return out;
}

export const PhysicsGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const [poses, setPoses] = useState<Pose[][] | null>(null);
  const [handle] = useState(() => delayRender('baking physics'));
  useEffect(() => { bake(durationInFrames, fps).then((p) => { setPoses(p); continueRender(handle); }); }, [durationInFrames, fps, handle]);
  if (!poses) return null;
  const now = poses[Math.min(frame, poses.length - 1)];
  return (
    <AbsoluteFill style={{ background: '#05030c' }}>
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 2, 16], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 8, 6]} intensity={80} />
        {COLORS.map((c, i) => (
          <mesh key={i} position={now[i].p} quaternion={now[i].q}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={2.5} toneMapped={false} />
          </mesh>
        ))}
        <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#120a24" />
        </mesh>
        <EffectComposer>
          <Bloom intensity={1.6} luminanceThreshold={0.2} mipmapBlur />
        </EffectComposer>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
