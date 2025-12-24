import { OrbitControls } from "@react-three/drei"
import Cube from "./Cube"

type SceneProps = {
  cubeSpeedRef: React.MutableRefObject<number>
}

export default function Scene({cubeSpeedRef}: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} />
      <Cube cubeSpeedRef={cubeSpeedRef}/>
      <OrbitControls />
    </>
  )
}
