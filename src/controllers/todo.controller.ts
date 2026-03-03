import { Request, Response } from "express";
import Todo from "../models/todo.model";

export const createTodo = async (req: Request, res: Response) => {
  const { title, description } = req.body;

  const todo = await Todo.create({
    title,
    description,
    owner: req.user!.id,
  });

  res.status(201).json(todo);
};

export const getTodos = async (req: Request, res: Response) => {
  if (req.user!.role === "admin") {
    const todos = await Todo.find().populate("owner", "email");
    return res.json(todos);
  }

  const todos = await Todo.find({ owner: req.user!.id });
  res.json(todos);
};

export const updateTodo = async (req: Request, res: Response) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  if (
    req.user!.role !== "admin" &&
    todo.owner.toString() !== req.user!.id.toString()
  ) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const { title, description, completed } = req.body;

  if (title !== undefined) todo.title = title;
  if (description !== undefined) todo.description = description;
  if (completed !== undefined) todo.completed = completed;

  await todo.save();

  res.json(todo);
};

export const deleteTodo = async (req: Request, res: Response) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  if (
    req.user!.role !== "admin" &&
    todo.owner.toString() !== req.user!.id.toString()
  ) {
    return res.status(403).json({ message: "Forbidden" });
  }

  await todo.deleteOne();

  res.json({ message: "Todo deleted" });
};
