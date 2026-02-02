import { useState } from "react"
import TaskForm from "./TaskForm"
import FilterControls from "./FilterControls"
import TaskList from "./TaskList"
import useLocalStorage from "../../hooks/useLocalStorage"

const TodoApp = () => {
    const [tasks, setTasks] = useLocalStorage("tasks", [])
    const [filter, setFilter] = useState("all")

    const filteredTasks = tasks.filter(task => 
        filter === "all" ? true : filter === "active" ? !task.completed : task.completed
    )

    return (
        <div className="p-4 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Todo App</h1>
            <TaskForm setTasks={setTasks} />
            <FilterControls filter={filter} setFilter={setFilter} />
            <TaskList tasks={filteredTasks} setTasks={setTasks} />
        </div>
    )
}

export default TodoApp