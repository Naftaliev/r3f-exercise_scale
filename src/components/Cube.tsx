import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"


export default function Cube({cubeSpeedRef}: CubeProps) {
  const meshRef = useRef<THREE.Mesh>(null!)

    type CubeProps = {
    cubeSpeedRef: React.MutableRefObject<number>
    }

  useFrame((_, delta) => {
    meshRef.current.rotation.y += delta * cubeSpeedRef.current
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry />
      <meshStandardMaterial color="orange" />
    </mesh>
  )
}
