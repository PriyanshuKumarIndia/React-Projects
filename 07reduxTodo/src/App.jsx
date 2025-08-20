import "./App.css";
import AddTodo from "./components/AddTodo";
import CatImages from "./components/CatImages";
import Todos from "./components/Todos";

function App() {
  return (
    <div className="flex items-start justify-center gap-8 mt-8">
      <CatImages side="left" />
      <div className="">
        <h1>Hello INDIA! I am learning React-redux</h1>
        <AddTodo />
        <Todos />
      </div>
      <CatImages side="right" />
    </div>
  );
}

export default App;
