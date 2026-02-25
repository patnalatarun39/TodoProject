import { useEffect, useState } from "react";
import "./App.css";
import TodoList from "./TodoList";
import RouteParams from "./RouteParams";



function App() {
  
  const [theme,setTheme] = useState("light")
  
      useEffect(()=>{
          localStorage.setItem("Theme",theme)
          if(theme === "dark"){
              document.documentElement.classList.add("dark")
          }else{
              document.documentElement.classList.remove("dark")
          }
  
      },[theme])

  return (
    <>
  
      <RouteParams />
      <TodoList theme={theme} setTheme={setTheme}/>
    </>
  );
}

export default App;
