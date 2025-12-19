import express from "express";
import Poll from "../models/Poll.js";

const router = express.Router();

// GET all polls
router.get("/", async (req, res) => {
  try {
    const polls = await Poll.find();
    res.json(polls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create a poll
router.post("/", async (req, res) => {
  const { question, options } = req.body;
  try {
    const poll = new Poll({
      question,
      options: options.map((text) => ({ text })),
    });
    const savedPoll = await poll.save();
    res.status(201).json(savedPoll);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST vote
router.post("/:id/vote", async (req, res) => {
  const { optionIndex } = req.body;
  try {
    const poll = await Poll.findById(req.params._id);
    if (!poll) return res.status(404).json({ message: "Poll not found" });

    poll.options[optionIndex].votes += 1;
    const updatedPoll = await poll.save();
    res.json(updatedPoll);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
