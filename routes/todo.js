const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// 전체 할일 조회
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: "서버 오류", error: err.message });
  }
});

// 할일 추가
router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    const todo = new Todo({ title });
    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(400).json({ message: "할일 추가 실패", error: err.message });
  }
});

// 할일 완료 여부 수정
router.patch("/:id", async (req, res) => {
  try {
    const { isCompleted } = req.body;
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { isCompleted },
      { new: true }
    );
    if (!updatedTodo) {
      return res.status(404).json({ message: "해당 할일을 찾을 수 없습니다." });
    }
    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ message: "할일 수정 실패", error: err.message });
  }
});

// 할일 삭제
router.delete("/:id", async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
    if (!deletedTodo) {
      return res.status(404).json({ message: "해당 할일을 찾을 수 없습니다." });
    }
    res.json({ message: "할일이 삭제되었습니다." });
  } catch (err) {
    res.status(500).json({ message: "할일 삭제 실패", error: err.message });
  }
});

module.exports = router;
