
import { birdQuestions } from "../data/birds"
let currentQuestionIndex = 0;

export function renderQuestionScreen() {
    let currentQuestion = birdQuestions[currentQuestionIndex];
    document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <div class="question-container" id="question-container">
    <h1>${currentQuestion.question}</h1>
    <img src= "${currentQuestion.img}">

    <div class="answer-button-container" id="answer-button-container">
    </div>
        <button id="next-question-btn" class="next-question-btn">Next Question</button>
    </div>

    `

    for (let i = 0; i < currentQuestion.answers.length; i++) {

        document.querySelector<HTMLDivElement>('#answer-button-container')!.innerHTML +=
            `
            <button class="answer-button">${currentQuestion.answers[i]}</button>
            `
    }
    document.getElementById('next-question-btn')?.addEventListener('click', () => {
        if (currentQuestionIndex >= birdQuestions.length - 1) {
            document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
                    <h1>Quiz beendet!</h1>
                    `
        } else {
            currentQuestionIndex++;
            renderQuestionScreen();
        }
    });
}