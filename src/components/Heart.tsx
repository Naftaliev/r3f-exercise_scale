import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { useRef } from "react"
import { Group } from "three"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

type HeartProps = {
    heartSpeedRef: React.MutableRefObject<number>,
    heartScaleRef: React.MutableRefObject<number>
    }

export default function Heart({heartSpeedRef, heartScaleRef}: HeartProps) {
    const heartGroup = useRef<Group>(null!) 
    const gltf = useLoader(GLTFLoader, '/HeartModel.gltf')
    
    

  useFrame((_, delta) => {
    heartGroup.current.rotation.y += delta * heartSpeedRef.current
  })

  return (
    
    <primitive ref={heartGroup} object={gltf.scene} />
    
  )
}
