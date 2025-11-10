import { User } from "../models/index.js";
import bcrypt from "bcryptjs";


const getUsers = async (req, res) => {
    const users = await User.findAll();
    res.status(200).json({users: users.map(user => ({id: user.id, username: user.username, email: user.email}))});
}

const getUserById = async (req, res) => {
    const { id } = req.params;
    const user = await User.findByPk(id);
    res.status(200).json({id: user.id, username: user.username, email: user.email});
}

const createUser = async (req, res) => {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser)
        return res.status(400).json({ message: "User already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashedPassword });
    res.status(201).json({message: "User created successfully", user: { id: user.id, username: user.username, email: user.email }});
}

const updateUser = async (req, res) => {
    const { id } = req.params;
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.update({ username, email, password: hashedPassword }, { where: { id } });
    res.status(200).json({message: "User updated successfully", user: { id: user.id, username: user.username, email: user.email }});
}

const deleteUser = async (req, res) => {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user)
        return res.status(404).json({ message: "User not found" });
    await User.destroy({ where: { id } });
    res.status(200).json({ message: 'User deleted successfully' });
}
export { getUsers, getUserById , createUser, updateUser, deleteUser };