     import { renderCategoryScreen } from "./categoryScreen";
     import { renderQuestionScreen } from "./questionScreen";
     
     const difficultyLevels: string[] = [
        "Leicht",
        "Mittel",
        "Schwer",
    ]

    export function openDifficultyScreen(selectedCategory: string ) {
   
   document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <h1>Wähle eine Schwierigkeit!</h1>
    <h2>${selectedCategory}</h2>
    <div id= "difficulty-button-container" class="difficulty-button-container">
    </div>

  <button id = "back-button" class="start-button">Zurück</button>
    `

    for (let i = 0; i < difficultyLevels.length; i++) {
        document.querySelector<HTMLDivElement>('#difficulty-button-container')!.innerHTML += `
        <button class="difficulty-button">${difficultyLevels[i]}</button>
        `
    }

  document.querySelectorAll<HTMLButtonElement>('#difficulty-button-container .difficulty-button').forEach((button, index) => {
    button.addEventListener('click', () => {
    const selectedDifficulty = difficultyLevels[index]
       renderQuestionScreen();
    });
  });

  document.getElementById('back-button')?.addEventListener('click', renderCategoryScreen);
}


