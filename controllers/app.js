const express = require("express");
const UserController = require("./controllers/UserController");

const app = express();

app.use(express.json());

app.get("/users", UserController.getAllUsers);

app.get("/users/:id", UserController.getUserById);

app.get("/user-form", UserController.getUserFromForm);

app.listen(3000, () => {
    console.log("Server started on port 3000");
});