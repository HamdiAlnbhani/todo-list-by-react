import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "../App.css";
// buttons;
import { v4 as uuidv4 } from "uuid";
// import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
// import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
// import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
// import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";


import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
// component
import Todo from "./Todo";

//OTHERS
import { TodosContext } from "../contexts/todosContext";
import { useContext } from "react";
import { useState,useEffect } from "react";


export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [detailsInput, setDetailsInput] = useState("");
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [displayedTodosType, setDisplayedTodosType] = useState("all");

  useEffect(() => {
    const storegTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storegTodos);
  }, [setTodos]);


  function handleOpenAdd ()  {
    setOpenAddDialog(true);
  };
    
   function handleCloseAdd () {
     setOpenAddDialog(false);
     setTitleInput("");
     setDetailsInput("");
   };
  function changeDisplayedType(e,newType) {
    if(newType!==null){
    setDisplayedTodosType(newType);
    }
  }
  function handleAddClick() 
  {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: detailsInput,
      isCompleted: false,
    };

    const updatedTodos = [...todos, newTodo];

    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
      handleCloseAdd();
  }
  // FILTERATION ARRAYS
  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });

  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });
   let todosToBeRendered = todos;
 
   if(displayedTodosType==="completed"){
     todosToBeRendered=completedTodos
   }else if(displayedTodosType==="non-completed")
   {
    todosToBeRendered = notCompletedTodos;
   }else{
    todosToBeRendered=todos
   }

  const todosJSX = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todoo={t} />;
  });

 
  return (
    <Container maxWidth="sm">
      <Card
        sx={{ minWidth: 275, background: "#212121", color: "white" }}
        style={{
          height: "90vh",
          display: "flex",
          flexDirection: "column",
        }}>
        <CardContent
          style={{
            position: "sticky",
            top: "0",
            background: "#212121",
            zIndex: "10",
          }}>
          <Typography variant="h2" style={{ fontSize: "bold" }}>
            مهامي
          </Typography>
          <Divider sx={{ background: "#9e9e9e" }} />

          {/* FILTER BUTTONS */}
          <ToggleButtonGroup
            value={displayedTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="text alignment"
            style={{
              direction: "rtl",
              border: "1px solid #424242",
              marginTop: "30px",
            }}>
            <ToggleButton
              style={{ color: "white", borderLeft: "1px solid #424242" }}
              value="all">
              الكل
            </ToggleButton>
            <ToggleButton
              style={{ color: "white", borderLeft: "1px solid #424242" }}
              value="completed">
              المنجز
            </ToggleButton>
            <ToggleButton
              style={{ color: "white", borderLeft: "1px solid #424242" }}
              value="non-completed">
              غير منجز
            </ToggleButton>
          </ToggleButtonGroup>
          {/* //FILTER BUTTONS// */}

          {/* INPUT + ADD BUTTON */}
          <Grid
            container
            spacing={1}
            style={{
              marginTop: "30px",
              justifyContent: "center",
              paddingLeft: "24px",
              paddingRight: "24px",
              borderRadius:"16px",
            }}>
            <Grid size={8}>
              <Button
                variant="contained"
                onClick={() => {
                  handleOpenAdd();
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#424242",
                  borderRadius:"15px",
                }}
                
              >
                إضافة
              </Button>
            </Grid>
            {/* <Grid size={8} style={{}}>
              <TextField
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                value={titleInput}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
                style={{
                  width: "100%",
                  color: "white",
                }}
              />
            </Grid> */}
          </Grid>

          <Dialog
            style={{ direction: "rtl" }}
            open={openAddDialog}
            onClose={handleCloseAdd}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description">
            <DialogTitle id="alert-dialog-title">
              <b>{"إضافة مهمة جديدة"}</b>
            </DialogTitle>
            <DialogContent>
              <TextField
                autoFocus
                margin="dense"
                id="name"
                name="email"
                label="العنوان"
                fullWidth
                variant="standard"
                value={titleInput}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
              />
              <TextField
                autoFocus
                margin="dense"
                id="name"
                name="email"
                label="التفاصيل"
                fullWidth
                variant="standard"
                value={detailsInput}
                onChange={(e) => {
                  setDetailsInput(e.target.value);
                }}
              />
            </DialogContent>
            <DialogActions>
              <Button
                onClick={handleCloseAdd}
                variant="text"
                style={{ color: "#ffffffe3" }}>
                إلغاء
              </Button>
              <Button
                onClick={() => {
                  handleAddClick();
                }}
                autoFocus
                style={{ color: "#ffffffe3" }}
                disabled={titleInput.length==0 && detailsInput.length == 0}
                >
                إضافة
              </Button>
            </DialogActions>
          </Dialog>

          {/* //INPUT + ADD BUTTON// */}
          <div
            style={{
              overflowY: "auto",
              maxHeight: "calc(90vh - 300px)",
              padding: "10px",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}>
            {/* ALL TODOS */}
            {todosJSX}
            {/*// ALL TODOS// */}
          </div>
        </CardContent>
      </Card>
    </Container>
  );
}
