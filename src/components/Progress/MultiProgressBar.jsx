import { useState } from "react"

const MultiProgressBar = () => {
    const [values, setValues] = useState([0, 0, 0])

    const total = values.reduce((a,b) => a+b, 0)
    const avg = total / values.length

    const updateValue = (i, val) => {
        const copy = [...values]
        copy[i] = Math.min(Math.max(val, 0), 100)
        setValues(copy)
    }

    return (
        <div>
            {values.map((v,i) => (
                <input key={i} type="range" value={v} className="w-full my-2" onChange={event => updateValue(i, +event.target.value)} />
            ))}
            <div className="h-4 bg-gray-200">
                <div style={{width: `${avg}%`}} className={`h-4 ${avg < 40 ? "bg-red-500": "bg-green-500"}`}></div>
            </div>
            <p className="text-center mt-2 ">{Math.round(avg)}%</p>
        </div>
    )
}

export default MultiProgressBar