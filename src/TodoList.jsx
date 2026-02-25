import { useEffect, useState } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, completedTodo, deleteTodo } from "./Store";
import Theme from "./Theme";

function TodoList({ theme, setTheme }) {
  const [todoInput, setTodoInput] = useState("");  // State to hold the value of the input field

  const Todo = useSelector((state) => state.todo1);  // Accessing the todo list from the Redux store

  const activeTodos = Todo.filter((todo) => !todo.completed);
  const completedTodos = Todo.filter((todo) => todo.completed);

  const dispatch = useDispatch(); // Hook to dispatch actions to the Redux store

  const AddHandler = () => {
    // Function to handle adding a new todo
    if (!todoInput.trim()) return;
    dispatch(addTodo(todoInput));
    setTodoInput(""); // Clear the input field after adding a todo
  };
  const deleteHandler = (id) => {
    dispatch(deleteTodo(id));
  };
  const completeHandler = (id) => {
    dispatch(completedTodo(id));
  };
  useEffect(() => {
    console.log(Todo); // Log the current todo list to the console
  }, [Todo]);
  useEffect(()=>{
      localStorage.setItem("todos",JSON.stringify(Todo))
  },[Todo])

  // Light theme colors + some shared styles
  const isDark = theme === "dark";

  return (
    <div
      className={`
        min-h-screen transition-colors duration-300
        ${
          isDark ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfaf7] text-gray-800"
        }   // cream-warm light bg
      `}
    >
      <div className="max-w-2xl mx-auto px-4 py-10 md:py-12 space-y-8">
        <Theme theme={theme} setTheme={setTheme} />

        {/* Header / Title Area (optional - matches planner style) */}
        <div className="text-center mb-10">
          <h1
            className={`
            text-3xl md:text-4xl font-bold tracking-tight
            ${isDark ? "text-amber-400" : "text-gray-800"}
          `}
          >
            Planner
          </h1>
          <p
            className={`
            mt-2 text-sm md:text-base
            ${isDark ? "text-zinc-400" : "text-gray-500"}
          `}
          >
            Organize tasks. Clear your mind.
          </p>
        </div>

        {/* Input Card - clean & elevated */}
        <div
          className={`
            rounded-2xl p-5 shadow-lg border transition-all
            ${
              isDark
                ? "bg-zinc-900 border-zinc-800"
                : "bg-white border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
            }
          `}
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={todoInput}
              onChange={(e) => setTodoInput(e.target.value)}
              placeholder="Add a task..."
              className={`
                flex-1 p-4 rounded-xl outline-none text-base
                transition-colors duration-200
                ${
                  isDark
                    ? "bg-zinc-800 text-zinc-100 placeholder-zinc-500 border-zinc-700"
                    : "bg-gray-50 text-gray-800 placeholder-gray-400 border-gray-200 focus:border-orange-400"
                }
              `}
            />
            <button
              onClick={AddHandler}
              className={`
                px-7 py-4 rounded-xl font-medium text-base
                transition-all duration-200 active:scale-95
                ${
                  isDark
                    ? "bg-amber-600 hover:bg-amber-500 text-black"
                    : "bg-orange-500 hover:bg-orange-600 text-white shadow-md"
                }
              `}
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Active Tasks */}
        <div className="space-y-5">
          <h2
            className={`
            text-xs md:text-sm font-semibold tracking-widest uppercase
            ${isDark ? "text-amber-400" : "text-orange-600"}
          `}
          >
            Active Tasks
          </h2>

          {activeTodos.length === 0 ? (
            <p
              className={`
              text-center py-8 opacity-60
              ${isDark ? "text-zinc-500" : "text-gray-400"}
            `}
            >
              No active tasks yet — add one!
            </p>
          ) : (
            activeTodos.map((item) => (
              <div
                key={item.id}
                className={`
                  rounded-2xl p-5 flex justify-between items-center gap-4 border
                  transition-all duration-200 hover:shadow-sm
                  ${
                    isDark
                      ? "bg-zinc-900 border-zinc-800"
                      : "bg-white border-gray-100 shadow-sm hover:border-orange-200"
                  }
                `}
              >
                <p
                  className={`
                  flex-1 font-medium
                  ${isDark ? "text-zinc-100" : "text-gray-800"}
                `}
                >
                  {item.text}
                </p>

                <div className="flex gap-5 text-sm font-medium">
                  <button
                    onClick={() => completeHandler(item.id)}
                    className={`
                      transition-colors
                      ${
                        isDark
                          ? "text-green-400 hover:text-green-300"
                          : "text-green-600 hover:text-green-700"
                      }
                    `}
                  >
                    Complete
                  </button>
                  <button
                    onClick={() => deleteHandler(item.id)}
                    className={`
                      transition-colors
                      ${
                        isDark
                          ? "text-red-400 hover:text-red-300"
                          : "text-red-500 hover:text-red-700"
                      }
                    `}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Completed Tasks */}
        {completedTodos.length > 0 && (
          <div className="space-y-5 pt-8">
            <h2
              className={`
              text-xs md:text-sm font-semibold tracking-widest uppercase
              ${isDark ? "text-zinc-500" : "text-gray-300"}
            `}
            >
              Completed
            </h2>

            {completedTodos.map((item) => (
              <div
                key={item.id}
                className={`
                  rounded-2xl p-5 flex justify-between items-center gap-4 border
                  ${
                    isDark
                      ? "bg-zinc-900/60 border-zinc-800 opacity-80"
                      : "bg-gray-50/80 border-gray-100"
                  }
                `}
              >
                <p
                  className={`
                  flex-1 line-through font-medium
                  ${isDark ? "text-zinc-500" : "text-gray-400"}
                `}
                >
                  {item.text}
                </p>

                <button
                  onClick={() => deleteHandler(item.id)}
                  className={`
                    text-sm font-medium transition-colors
                    ${
                      isDark
                        ? "text-red-400 hover:text-red-300"
                        : "text-red-400 hover:text-red-600"
                    }
                  `}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoList;
