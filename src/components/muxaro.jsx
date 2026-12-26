import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { LoopOnce, LoopRepeat } from "three";

/**
 * MUXARO — the 3D mascot (public/models/muxaro.glb, authored in Blender) that
 * sits inside the chatbot launcher in place of the flat CX mark.
 *
 * The clips below are the GLB's own animation tracks. "Greeting" is a one-shot
 * (a looping wave reads as a glitch), so it clamps on its last frame and then
 * hands over to "Idle"; every other clip loops.
 */

const MODEL_URL = "/models/muxaro.glb";

export const MUXARO_ANIMATIONS = [
  "Idle",
  "Greeting",
  "Thinking",
  "Happy",
  "Speaking",
];

const ONE_SHOT = new Set(["Greeting"]);

/* Bounding box of muxaro.glb, read off its POSITION accessors. The mesh is
   wider than it is tall, so the framing has to be driven by whichever edge
   runs out of room first. */
const MODEL = { width: 0.95, height: 0.763, depth: 0.722, centerY: 0.27 };

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Pulls the camera back far enough for the whole model to fit whatever shape
 * the container happens to be, and re-fits when that shape changes.
 */
function FitCamera({ margin = 1.12 }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    if (!size.width || !size.height) return;
    const fov = (camera.fov * Math.PI) / 180;
    const aspect = size.width / size.height;
    const reach = 2 * Math.tan(fov / 2);
    const forHeight = (MODEL.height * margin) / reach;
    const forWidth = (MODEL.width * margin) / (reach * aspect);

    // Half the depth, because the near face of the model sits that much
    // closer to the camera than its centre does.
    camera.position.set(0, MODEL.centerY, Math.max(forHeight, forWidth) + MODEL.depth / 2);
    camera.lookAt(0, MODEL.centerY, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, invalidate, margin, size.height, size.width]);

  return null;
}

function Model({ animation, onFinished, onReady, still }) {
  const { scene, animations } = useGLTF(MODEL_URL);
  const { actions, mixer } = useAnimations(animations, scene);

  useEffect(() => {
    if (still) return undefined;
    const action = actions[animation];
    if (!action) return undefined;

    const once = ONE_SHOT.has(animation);
    action.reset();
    action.setLoop(once ? LoopOnce : LoopRepeat, once ? 1 : Infinity);
    action.clampWhenFinished = once;
    action.fadeIn(0.3).play();

    // Cross-fade out so the next clip blends in instead of snapping.
    return () => {
      action.fadeOut(0.3);
    };
  }, [actions, animation, still]);

  useEffect(() => {
    if (!onFinished || still) return undefined;
    const handleFinished = () => onFinished();
    mixer.addEventListener("finished", handleFinished);
    return () => mixer.removeEventListener("finished", handleFinished);
  }, [mixer, onFinished, still]);

  // Runs just before the first frame with the model in it is drawn.
  const drawn = useRef(false);
  useFrame(() => {
    if (drawn.current) return;
    drawn.current = true;
    requestAnimationFrame(() => onReady?.());
  });

  return <primitive object={scene} />;
}

/**
 * Renders MUXARO on a transparent canvas, sized by its container. Pass any
 * name from MUXARO_ANIMATIONS; "Greeting" plays once and settles into "Idle".
 * `onReady` is called once the model is on screen.
 */
export function MuxaroStage({ animation = "Idle", className, label = "", onReady, style }) {
  const [still] = useState(prefersReducedMotion);
  const [clip, setClip] = useState(animation);

  useEffect(() => setClip(animation), [animation]);

  const settle = useCallback(() => setClip("Idle"), []);

  return (
    <Canvas
      className={className}
      // r3f sets pointerEvents inline, so a stylesheet cannot turn it off:
      // the mascot is decorative and clicks belong to whatever contains it.
      style={{ pointerEvents: "none", ...style }}
      camera={{ position: [0, MODEL.centerY, 3.5], fov: 35 }}
      // Measure the layout size, not the on-screen one: the launcher scales in as
      // the page opens, and the canvas would keep that smaller size until a scroll.
      resize={{ offsetSize: true, scroll: false }}
      dpr={[1, 2]}
      // A static pose needs a frame on demand, not a render loop.
      frameloop={still ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      // The launcher it lives in is the labelled control, so stay out of the
      // accessibility tree unless a caller asks for a label.
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      role={label ? "img" : undefined}
    >
      <FitCamera />
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 3, 3]} intensity={2.2} />
      <directionalLight position={[-3, 1, -2]} intensity={0.8} />
      <Suspense fallback={null}>
        <Model animation={clip} onFinished={settle} onReady={onReady} still={still} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);
