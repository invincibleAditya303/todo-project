const TaskList = ({tasks, setTasks}) => {
    const toggleComplete = id => {
        setTasks(prev => 
            prev.map(task =>
                task.id === id ? {...task, completed: !task.completed} : task
            )
        )
    }

    const removeTask = id => {
        setTasks(prev => prev.filter(task => task.id !== id))
    }

    return (
        <ul>
            {tasks.map(eachTask =>
                <li key={eachTask.id} className={`flex justify-between items-center border p-2 mb-2 ${
                    eachTask.completed ? "line-through text-gray-500" : ""
                }`}
                >
                    <div>
                        <input type="checkbox" checked={eachTask.completed} onChange={() => toggleComplete(eachTask.id)} />
                        <span className="ml-2">{eachTask.text} ({eachTask.priority})</span>
                    </div>
                    <button onClick={() => removeTask(eachTask.id)} className="text-red-500">X</button>
                </li>
            )}
        </ul>
    )
}

export default TaskList