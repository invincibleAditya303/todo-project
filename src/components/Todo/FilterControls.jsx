const taskStatusList = ["all", "active", "completed"]

const FilterControls = ({filter, setFilter}) => {
    return (
        <div className="mb-4 space-x-2">
            {taskStatusList.map(statusBar =>
                <button key={statusBar} onClick={() => setFilter(statusBar)} className={`px-3 py-1 border ${filter === statusBar ? "bg-blue-300": ""}`}>
                  {statusBar}  
                </button>
            )}
        </div>
    )
}

export default FilterControls