import UserForm from "./components/Forms/UserForm"
import MultiProgressBar from "./components/Progress/MultiProgressBar"
import SearchList from "./components/Search/SearchList"
import CountdownTimer from "./components/Timer/CountdownTimer"
import TodoApp from "./components/Todo/TodoApp"

const names = ["Alice", "Bob", "Charlie", "David", "Eve"]

const App = () => {

  return (
   <div className="space-y-8 p-4">
    <TodoApp />
    <UserForm />
    <MultiProgressBar />
    <CountdownTimer />
    <SearchList names={names} />
   </div>
  )
}

export default App
