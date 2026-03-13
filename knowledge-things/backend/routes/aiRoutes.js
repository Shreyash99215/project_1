const express = require("express");
const router = express.Router();

router.post("/generate", async (req, res) => {
  const { subject, difficulty } = req.body;

  let questions = [];

  if (subject === "math") {
    if (difficulty === "easy") {
      questions = [
        {
          question: "What is 5 + 3?",
          options: ["6", "7", "8", "9"],
          answer: "8",
        },
        {
          question: "What is 2 + 6?",
          options: ["7", "8", "9", "6"],
          answer: "8",
        },
        {
          question: "What is 10 - 4?",
          options: ["5", "6", "7", "8"],
          answer: "6",
        },
        {
          question: "What is 3 + 4?",
          options: ["5", "6", "7", "8"],
          answer: "7",
        },
        {
          question: "What is 9 - 2?",
          options: ["6", "7", "8", "9"],
          answer: "7",
        },
      ];
    }

    if (difficulty === "medium") {
      questions = [
        {
          question: "What is 12 + 15?",
          options: ["26", "27", "28", "29"],
          answer: "27",
        },
        {
          question: "What is 20 - 8?",
          options: ["10", "12", "14", "16"],
          answer: "12",
        },
        {
          question: "What is 6 × 4?",
          options: ["20", "22", "24", "26"],
          answer: "24",
        },
        {
          question: "What is 18 ÷ 3?",
          options: ["5", "6", "7", "8"],
          answer: "6",
        },
        {
          question: "What is 9 × 3?",
          options: ["25", "26", "27", "28"],
          answer: "27",
        },
      ];
    }

    if (difficulty === "hard") {
      questions = [
        {
          question: "What is 36 ÷ 6 + 4?",
          options: ["8", "9", "10", "11"],
          answer: "10",
        },
        {
          question: "What is 25 × 2?",
          options: ["45", "50", "55", "60"],
          answer: "50",
        },
        {
          question: "What is 49 ÷ 7?",
          options: ["6", "7", "8", "9"],
          answer: "7",
        },
        {
          question: "What is 15 × 3?",
          options: ["40", "45", "50", "55"],
          answer: "45",
        },
        {
          question: "What is 100 - 37?",
          options: ["61", "62", "63", "64"],
          answer: "63",
        },
      ];
    }
  }

  if (subject === "english") {
    questions = [
      {
        question: "Which is a noun?",
        options: ["Run", "Dog", "Quick", "Blue"],
        answer: "Dog",
      },
      {
        question: "Which is a verb?",
        options: ["Jump", "Happy", "Green", "Table"],
        answer: "Jump",
      },
      {
        question: "Which is an adjective?",
        options: ["Fast", "Eat", "Walk", "Think"],
        answer: "Fast",
      },
      {
        question: "Choose correct spelling:",
        options: ["Recieve", "Receive", "Receeve", "Receve"],
        answer: "Receive",
      },
      {
        question: "Which word describes action?",
        options: ["Run", "Chair", "Blue", "Tall"],
        answer: "Run",
      },
    ];
  }

  res.json(questions);
});

module.exports = router;
