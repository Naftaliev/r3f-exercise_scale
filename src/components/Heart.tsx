import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { useRef } from "react"
import { Group } from "three"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useLayoutEffect } from 'react'

type HeartProps = {
    heartSpeedRef: React.MutableRefObject<number>,
    heartScaleRef: React.MutableRefObject<number>,
    heartPulseSpeedRef: React.MutableRefObject<number>
    }

export default function Heart({heartSpeedRef, heartPulseSpeedRef, heartScaleRef}: HeartProps) {
   
    const heartGroup = useRef<Group>(null!) 
   
    const gltf = useLoader(GLTFLoader, '/Heart2.glb')

    const baseScaleRef = useRef(1)

  useFrame(({clock}, delta) => {
    const mesh = heartGroup.current
     if (!mesh) return
    //rotation
    heartGroup.current.rotation.y += delta * (heartSpeedRef.current * 0.1)
    //pulse
    const t = clock.getElapsedTime()

    const amplitude = heartScaleRef.current
    const frequency = heartPulseSpeedRef.current

    const scale = baseScaleRef.current + Math.sin(t * frequency  * Math.PI * 2) * amplitude

    mesh.scale.setScalar(scale)
  })      

  return (
    
    <primitive ref={heartGroup} object={gltf.scene} />
    
  )
}
