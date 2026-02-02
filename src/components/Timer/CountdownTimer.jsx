import { useEffect, useState } from "react"

const CountdownTimer = () => {
    const [endTime, setEndTime] = useState(
        () => localStorage.getItem('endTime') || null
    )
    const [timeLeft, setTimeLeft] = useState(0)

    useEffect(() => {
        if (!endTime) return

        const interval = setInterval(() => {
            const diff = +endTime - Date.now()
            setTimeLeft(diff > 0 ? diff : 0)
        }, 10)

        return () => clearInterval(interval)
    }, [endTime])

    const start = seconds => {
        const target = Date.now() + seconds * 1000
        setEndTime(target)
        localStorage.setItem('endTime', target)
    }

    return (
        <div>
            <button onClick={() => start(60)} className="bg-blue-500 text-white">Start 60s</button>
            <h1>
                {Math.floor(timeLeft/1000)}s {Math.floor((timeLeft % 1000)/10)}ms
            </h1>
        </div>
    )
}

export default CountdownTimer