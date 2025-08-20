import Body from "./Body";
import Footer from "./Footer";
import Header from "./Header";
import { TaskProvider } from "../contexts/TaskContext";

function TodoApp() {
  return (
    <div className="flex flex-col bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl p-4 shadow-lg justify-center items-center">
      <Header />
      <TaskProvider>
        <Body />
        <Footer />
      </TaskProvider>
    </div>
  );
}

export default TodoApp;
