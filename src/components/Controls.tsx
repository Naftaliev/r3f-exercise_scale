import { useState } from "react"

type ControlsProps = {
        onSpeedChange: (value: number) => void
        onPulseSpeedChange: (value: number) => void
        onScaleChange: (value: number) => void
    }


export default function Controls ({onSpeedChange, onPulseSpeedChange, onScaleChange}: ControlsProps) {

    const [speed, setSpeed] = useState(1)
    const [pulseSpeed, setPulseSpeed] = useState(1)
    const [scale, setScale] = useState(1)

    //rotation speed
    const speedIncrease = () => {
        const newSpeed = speed + 1
        setSpeed(newSpeed)
        onSpeedChange(newSpeed)
    }
     const speedDecrease = () => {
        const newSpeed = speed - 1
        setSpeed(newSpeed)
        onSpeedChange(newSpeed)
    }
    //pulse speed
    const pulseSpeedIncrease = () => {
        const newSpeed = pulseSpeed + 1
        setPulseSpeed(newSpeed)
        onPulseSpeedChange(newSpeed)
    }
     const pulseSpeedDecrease = () => {
        const newSpeed = pulseSpeed - 1
        setPulseSpeed(newSpeed)
        onPulseSpeedChange(newSpeed)
    }
    //pulse scale
    const pulseScaleIncrease = () => {
        const newScale = scale + 1
        setScale(newScale)
        onScaleChange(newScale)
    }
    const pulseScaleDecrease = () => {
        const newScale = scale - 1
        setScale(newScale)
        onScaleChange(newScale)
    }
    

    return (
        <div className="controls-wrap">
            <div className="controls">
                <div className="controlGroup">
                    <span>Rotation speed: {speed}</span>
                    <button className="button" onClick={speedDecrease}>-</button>
                    <button className="button" onClick={speedIncrease}>+</button>
                </div>
                 <div className="controlGroup">
                    <span>Pulse speed: {pulseSpeed}</span>
                    <button className="button" onClick={pulseSpeedDecrease}>-</button>
                    <button className="button" onClick={pulseSpeedIncrease}>+</button>
                </div>
                 <div className="controlGroup">
                    <span>Pulse scale: {scale}</span>
                    <button className="button" onClick={pulseScaleDecrease}>-</button>
                    <button className="button" onClick={pulseScaleIncrease}>+</button>
                </div>
            </div>
            
        </div>
    )
} 