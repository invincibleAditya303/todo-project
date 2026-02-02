import { useState } from "react";
import {v4 as uuidv4} from "uuid"

const TaskForm = ({setTasks}) => {
    const [text, setText] = useState("")
    const [priority, setPriority] = useState("low")

    const handleSubmit = event => {
        event.preventDefault()
        if(!text.trim()) return

        const newTask = {
            id: uuidv4(),
            text,
            completed: false,
            priority
        }

        setTasks(prev => [
            ...prev,
            newTask
        ])
        setText("")
    }

    const onChangeTaskInput = event => setText(event.target.value)
    const onChangePriorityInput = event => setPriority(event.target.value)

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" className="border p-2 w-2/3" value={text} placeholder="Add task" onChange={onChangeTaskInput} />
            <select className="border p-2" value={priority} onChange={onChangePriorityInput}>
                <option>low</option>
                <option>medium</option>
                <option>high</option>
            </select>
            <button className="bg-blue-500 text-white p-2 ml-2">Add</button>
        </form>
    )
}

export default TaskForm