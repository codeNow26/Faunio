export interface Question {
           id: number;
        question: string;
        img: string;
        answers: string[];
        correctAnswer: string;
        difficulty: "Leicht" | "Mittel" | "Schwer"
}