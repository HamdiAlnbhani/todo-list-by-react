import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import React from "react";

// ICON
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import "../App.css";
import { TodosContext } from "../contexts/todosContext";
import { useContext } from "react";
import TextField from "@mui/material/TextField";

// DIALOG
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import Button from "@mui/material/Button";

export default function Todo({ todoo }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updateTodo,setUpdateTodo]=useState({title:todoo.title,details:todoo.details})
  const { todos, setTodos } = useContext(TodosContext);
  // EVNTE HANDLERS
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todoo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
 localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  const handleClickshowDeleteDialog = () => {
    setShowDeleteDialog(true);
  };
  const handleClickshowUpdateDialog = () => {
    setShowUpdateDialog(true);
  };
  const handleDeleteDialogClose = () => {
    setShowDeleteDialog(false);
  };

  const handleUpdateDialogClose = () => {
    setShowUpdateDialog(false);
  };
  function handleDelete() {
    const updatedTodos = todos.filter((t) => {
      return t.id != todoo.id;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos)); 
  }

  function handleUpdate() {
    const updatedTodos=todos.map((t)=>{
      if(t.id===todoo.id)
      {
        return{...t,title:updateTodo.title,details:updateTodo.details}
      }else{
        return t
      }
    })
    setTodos(updatedTodos)
    setShowUpdateDialog(false)
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  return (
    <>
      {/* DELET DIALOG */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteDialog}
        onClose={handleDeleteDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description">
        <DialogTitle id="alert-dialog-title">
          <b>{"هل انت متاكد من رغبتك في حذف المهمة؟"}</b>
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <small>لا يمكنك التراجع عن الحذف في حالة ختيارك لحذف </small>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleDeleteDialogClose}
            variant="text"
            style={{ color: "#ffffffe3" }}>
            إغلاق
          </Button>
          <Button
            onClick={() => {
              handleDelete();
            }}
            autoFocus
            style={{ color: "#d32f2f" }}>
            نعم . قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      {/*// DELET DIALOG// */}

      {/* UPDATE DIALOG */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showUpdateDialog}
        onClose={handleUpdateDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description">
        <DialogTitle id="alert-dialog-title">
          <b>{"تعديل المهمة"}</b>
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
            value={updateTodo.title}
            onChange={(e)=>{
              setUpdateTodo({...updateTodo,title:e.target.value})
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
            value={updateTodo.details}
               onChange={(e)=>{
              setUpdateTodo({...updateTodo,details:e.target.value})
               }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleUpdateDialogClose}
            variant="text"
            style={{ color: "#ffffffe3" }}>
            إلغاء
          </Button>
          <Button
            onClick={() => {
              handleUpdate();
            }}
            autoFocus
            style={{ color: "#d32f2fdb" }}>
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      {/*// UPDATE DIALOG// */}
      <Container maxWidth="sm">
        <Card
          className="todoCard"
          sx={{
            minWidth: 275,
            background: "#424242",
            color: "white",
            marginTop: "30px",
          }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid
                style={{ direction: "rtl" }}
                size={4}
                display="flex"
                justifyContent="space-around"
                alignItems="center">
                {/* ACTION BUTTON */}

                {/* CHECK BUTTON */}
                <IconButton
                  onClick={() => {
                    handleCheckClick();
                  }}
                  className="iconButton"
                  aria-label="checkIcon"
                  style={{
                    color: "white",
                    backgroundColor: todoo.isCompleted ? "#424242" : "#212121",
                    border: "solid white 1px ",
                  }}>
                  <CheckIcon />
                </IconButton>
                {/* //CHECK BUTTON// */}

                <IconButton
                  className="iconButton"
                  aria-label="editIcon"
                  style={{
                    color: "white",
                    backgroundColor: "#212121",
                    border: "solid white 1px ",
                  }}
                  onClick={() => {
                    handleClickshowUpdateDialog();
                  }}>
                  <ModeEditOutlineOutlinedIcon />
                </IconButton>

                <IconButton
                  className="iconButton"
                  aria-label="deleteIcon"
                  onClick={() => {
                    handleClickshowDeleteDialog();
                  }}
                  style={{
                    color: "white",
                    backgroundColor: "#212121",
                    border: "solid white 1px ",
                  }}>
                  <DeleteOutlineOutlinedIcon />
                </IconButton>
                {/* //ACTION BUTTON //*/}
              </Grid>
              <Grid size={8}>
                {" "}
                <Typography variant="h5" sx={{ textAlign: "right" ,textDecoration:todoo.isCompleted?"line-through":"none"}}>
                  {" "}
                  {todoo.title}
                </Typography>
                <Typography variant="h6" sx={{ textAlign: "right" }}>
                  {" "}
                  {todoo.details}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
