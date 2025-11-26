import "./App.css";
import TodoList from "./Components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/todosContext";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
});
const initialTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تفاصيل متعددة",
    isCompleted: false,
  },

  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تفاصيل متعددة",
    isCompleted: false,
  },

  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تفاصيل متعددة",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);
  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#424242",
          height: "100vh",
          overflow: "scroll",
          direction: "ltr",
        }}>
        <TodosContext.Provider value={{todos,setTodos}}>
          {" "}
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
