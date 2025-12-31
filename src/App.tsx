import { Canvas } from "@react-three/fiber"
import { useRef } from "react"
import Scene from "./components/Scene"
import Controls from "./components/Controls"
import * as THREE from "three"


export default function App() {
  const heartSpeedRef = useRef<number>(1)
  const heartScaleRef = useRef<number>(1)
  const heartPulseSpeedRef = useRef<number>(1)


  const handleSpeedChange = (newSpeed: number) => {
  heartSpeedRef.current = newSpeed
  }

  const handlePulseSpeedChange = (newSpeed: number) => {
  heartPulseSpeedRef.current = newSpeed

}

  const handleScaleChange = (newScale: number) => {
  heartScaleRef.current = newScale * 0.2

}


  return (
    <div className="app">
      <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
        <Scene heartSpeedRef={heartSpeedRef} heartScaleRef={heartScaleRef} heartPulseSpeedRef={heartPulseSpeedRef}/>
      </Canvas>
      <Controls onSpeedChange={handleSpeedChange} onPulseSpeedChange={handlePulseSpeedChange} onScaleChange={handleScaleChange} /> 
    </div>
  )
  

}
