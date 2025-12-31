import { OrbitControls } from "@react-three/drei"
import Heart from "./Heart"

type SceneProps = {
  heartSpeedRef: React.MutableRefObject<number>,
  heartScaleRef: React.MutableRefObject<THREE.Vector3>,
  heartPulseSpeedRef: React.MutableRefObject<number>
}

export default function Scene({heartSpeedRef, heartScaleRef, heartPulseSpeedRef}: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} />
      <Heart heartSpeedRef={heartSpeedRef} heartScaleRef={heartScaleRef} heartPulseSpeedRef={heartPulseSpeedRef}/>
      <OrbitControls />
    </>
  )
}
