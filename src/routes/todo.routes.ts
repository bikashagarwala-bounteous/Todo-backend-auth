import { Router } from "express";
import { verifyAccessToken } from "../middleware/auth.middleware";
import * as todo from "../controllers/todo.controller";

const router = Router();

router.use(verifyAccessToken);

router.post("/", todo.createTodo);
router.get("/", todo.getTodos);
router.put("/:id", todo.updateTodo);
router.delete("/:id", todo.deleteTodo);

export default router;
