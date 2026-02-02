import { useEffect, useRef, useState } from "react"

const CountdownTimer = () => {
    const [endTime, setEndTime] = useState(
        () => localStorage.getItem('endTime') || null
    )
    const [timeLeft, setTimeLeft] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    const intervalRef = useRef(null)

    useEffect(() => {
        if (!endTime || !isRunning) return

        intervalRef.current = setInterval(() => {
            const diff = +endTime - Date.now()
            if (diff <= 0) {
                clearInterval(intervalRef.current)
                setTimeLeft(0)
                setIsRunning(false)
                localStorage.removeItem("endTime")
            } else {
                setTimeLeft(diff)
            }
        }, 10)

        return () => clearInterval(intervalRef.current)
    }, [endTime, isRunning])

    useEffect(() => {
        if (endTime && +endTime > Date.now()) {
            setTimeLeft(+endTime - Date.now())
            setIsRunning(true)
        }
    }, [])

    const start = seconds => {
        const target = Date.now() + seconds * 1000
        setEndTime(target)
        localStorage.setItem('endTime', target)
        setIsRunning(true)
    }

    const pause = () => {
        clearInterval(intervalRef.current)
        setIsRunning(false)

        const updatedEnd = Date.now() + timeLeft
        setEndTime(updatedEnd)
        localStorage.setItem('endTime', updatedEnd)
    }

    const reset = () => {
        clearInterval(intervalRef.current)
        setIsRunning(false)
        setEndTime(null)
        setTimeLeft(0)
        localStorage.removeItem("endTime")
    }

    const formatTime  = ms => {
        const totalSeconds = Math.floor(ms/1000)
        const minutes = Math.floor(totalSeconds/ 60).toString().padStart(2, "0")
        const seconds = (totalSeconds % 60).toString().padStart(2, "0")
        const centis = Math.floor((ms % 1000 / 10)).toString().padStart(2, "0")

        return `${minutes}:${seconds}:${centis}`
    }

    return (
        <div className="p-4 text-center space-y-4">
            <h1 className="text-3xl font-bold">{formatTime(timeLeft)}</h1>
            {!isRunning ? (
                <>
                    <button onClick={() => start(60)} className="px-4 py-2 bg-blue-500 text-white rounded">Start 60s</button>
                    {timeLeft > 0 && (
                        <button onClick={() => setIsRunning(true)} className="px-4 py-2 bg-green-500 text-white rounded ml-2">Resume</button>

                    )}
                </>
            ) : (
                <button onClick={pause} className="px-4 py-2 bg-yellow-500 text-white rounded">Pause</button>
            )}
            <button onClick={reset} className="px-4 py-2 bg-red-500 text-white rounded ml-2">Reset</button>
        </div>
    )
}

export default CountdownTimer