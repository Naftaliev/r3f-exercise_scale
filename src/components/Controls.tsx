import { useState } from "react"

type ControlsProps = {
        onSpeedChange: (value: number) => void
    }


export default function Controls ({onSpeedChange}: ControlsProps) {

    const [speed, setSpeed] = useState(1)

    
    const handleClick = () => {
        const newSpeed = speed + 1
        setSpeed(newSpeed)
        onSpeedChange(newSpeed)
    }

    return (
        <div className="controls-wrap">
            <div className="controls">
                <span>Current speed: {speed}</span>
                <button className="speedButton" onClick={handleClick}>+</button>
            </div>
            
        </div>
    )
} 