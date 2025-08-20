import TodoApp from "./components/TodoApp";

function App() {
  return (
    <>
      <div
        className="w-full flex items-center justify-center h-screen"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1475070929565-c985b496cb9f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <TodoApp />
      </div>
    </>
  );
}

export default App;
