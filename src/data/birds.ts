import type { Question } from "../types/question"

export const birdQuestions:Question[] = [

    {
        id: 1,
        question: "Welcher Vogel ist das?",
       img: "/imgBirds/Amsel.jpg",
        answers: ["Amsel", "Buchfink", "Kleiber", "Krähe"],
        correctAnswer: "Amsel",
        difficulty: "Leicht"
    },
    {
        id: 2,
        question: "Welcher Vogel ist dass?",
        answers: ["Amsel", "Drossel", "Fink", "Star"],
        img: "./muster.jpg",
        correctAnswer: "Drossel",
        difficulty: "Leicht"
    },
      {
        id: 3,
        question: "Welcher Vogel ist dasss?",
        answers: ["Amsel", "Drossel", "Fink", "Star"],
        img: "./muster.jpg",
        correctAnswer: "Star",
        difficulty: "Leicht"
    },
      {
        id: 4,
        question: "Welcher Vogel ist dassss?",
        answers: ["Amsel", "Drossel", "Fink", "Star"],
        img: "./muster.jpg",
        correctAnswer: "Fink",
        difficulty: "Leicht"
    },
]