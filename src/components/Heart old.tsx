import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { useRef } from "react"
import { Group } from "three"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

type HeartProps = {
    heartSpeedRef: React.MutableRefObject<number>,
    heartScaleRef: React.MutableRefObject<number>,
    heartPulseSpeedRef: React.MutableRefObject<number>
    }

export default function Heart({heartSpeedRef, heartPulseSpeedRef, heartScaleRef}: HeartProps) {
    const heartGroup = useRef<Group>(null!) 
    const gltf = useLoader(GLTFLoader, '/Heart2.glb')

    let scaleIncrease = useRef(true)
    const minScale = 0.8

    
  useFrame((_, delta) => {
    const mesh = heartGroup.current
    //rotation
    heartGroup.current.rotation.y += delta * (heartSpeedRef.current * 0.1)
    //scale
    const maxScale = heartScaleRef.current
    const current = mesh.scale.x
    const target = scaleIncrease.current ? (maxScale * 0.4) : minScale

    mesh.scale.setScalar(
    THREE.MathUtils.lerp(current, target, delta * (heartPulseSpeedRef.current * 1))
    )      

    if (Math.abs(current - target) < 0.01) {
    scaleIncrease.current = !scaleIncrease.current
    }


  })

  return (
    
    <primitive ref={heartGroup} object={gltf.scene} />
    
  )
}
