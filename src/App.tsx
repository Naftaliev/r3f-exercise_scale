import { Canvas } from "@react-three/fiber"
import { useRef } from "react"
import Scene from "./components/Scene"
import Controls from "./components/Controls"

export default function App() {
  const heartSpeedRef = useRef<number>(1)
  const heartScaleRef = useRef<number>(1)

  const handleSpeedChange = (newSpeed: number) => {
  heartSpeedRef.current = newSpeed
}


  return (
    <div className="app">
      <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
        <Scene heartSpeedRef={heartSpeedRef} heartScaleRef={heartScaleRef}/>
      </Canvas>
      <Controls onSpeedChange={handleSpeedChange} /> 
    </div>
  )
  

}
