import { Todo } from "../models/index.js";
import User from "../models/user.js";

const getTodos = async (req, res) => {
    const todos = await Todo.findAll();
    res.status(200).json(todos);
}

const getTodoById = async (req, res) => {
    const { id } = req.params;
    const todo = await Todo.findByPk(id);
    if (!todo)
        return res.status(404).json({ message: "Todo not found" });
    res.status(200).json(todo);
}

const createTodo = async (req, res) => {
    const { title, completed, userId } = req.body;
    const user = await User.findByPk(userId);
    if (!user)
        return res.status(404).json({ message: "User not found" });
    const todo = await Todo.create({ title, completed, userId });
    res.status(201).json({message: "Todo created successfully", todo: { id: todo.id, title: todo.title, completed: todo.completed, userId: todo.userId }});
}

const updateTodo = async (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;
    const todo = await Todo.findByPk(id);
    if (!todo)
        return res.status(404).json({ message: "Todo not found" });
    const updatedTodo = await Todo.update({ title, completed }, { where: { id }, returning: true });
    res.status(200).json({message: "Todo updated successfully", todo: { id: updatedTodo.id, title: updatedTodo.title, completed: updatedTodo.completed, userId: updatedTodo.userId }});
}

const deleteTodo = async (req, res) => {
    const { id } = req.params;
    const todo = await Todo.findByPk(id);
    if (!todo)
        return res.status(404).json({ message: "Todo not found" });
        await Todo.destroy({ where: { id } });
    res.status(200).json({ message: 'Todo deleted successfully' });
}
export { getTodos, getTodoById , createTodo, updateTodo, deleteTodo };