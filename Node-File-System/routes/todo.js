const express = require("express");

const {
    addTodo,
    getAllTodos
} = require("../Controllers/todo");

const router = express.Router();

router.post("/add", (req, res) => {

    addTodo(req.body.data);

    res.send("Todo Added!");

});

router.get("/", (req, res) => {

    res.render("todo", {
        todos: getAllTodos()
    });

});

module.exports = router;