// imports the todo model
const Todo = require("../models/todos.model");

// make a controller for get all todos
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({}).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Get all todos successfully.",
      todos: todos,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// make a controller for get a todo
exports.getATodo = async (req, res) => {
  try {
    const { id: todoId } = req.params;
    const todo = await Todo.findOne({ _id: todoId });

    if (!todo) {
      return res.status(404).json({ msg: `No task with id: ${todoId} ` });
    }

    return res.status(200).json({
      message: "Get a todo successfully.",
      todo: todo,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// make a controller for create a todo
exports.createATodo = async (req, res) => {
  try {
    const newTodo = new Todo(req.body);
    await newTodo.save();

    return res.status(201).json({
      message: "Create a new todo successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// make a controller for create many todos
exports.createManyTodos = async (req, res) => {
  try {
    await Todo.insertMany(req.body);

    return res.status(201).json({
      message: "Create many new todos successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// make a controller for update a todo
exports.updateATodo = async (req, res) => {
  try {
    const { id: todoId } = req.params;
    const todo = await Todo.findByIdAndUpdate(
      todoId,
      req.body,
      { returnDocument: "after", runValidators: true }
    );

    if (!todo) {
      return res.status(404).json({ msg: `No todo with id: ${todoId} ` });
    }

    return res.status(200).json({
      msg: `Todo with id: ${todoId} updated successfully.`,
      todo: todo,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// make a controller for delete a todo
exports.deleteATodo = async (req, res) => {
  try {
    const { id: todoId } = req.params;
    const todo = await Todo.findByIdAndDelete(todoId);

    if (!todo) {
      return res.status(404).json({ msg: `No todo with id: ${todoId} ` });
    }

    return res.status(200).json({
      message: `Todo with id: ${todoId} deleted successfully.`,
      todo: todo,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
