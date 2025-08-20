import { useState } from "react";

function App() {
  const [color, setColor] = useState("olive");
  const colors = ["red", "blue", "green", "yellow", "purple", "pink"];

  return (
    <>
      <div
        className="w-full h-screen duration-200"
        style={{ backgroundColor: color }}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          <div className="flex flex-wrap justify-center gap-3 bg-white px-3 py-2 rounded-3xl">
            {colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`px-3 py-1 rounded-3xl text-white outline-none shadow-lg`}
                style={{ backgroundColor: c }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
