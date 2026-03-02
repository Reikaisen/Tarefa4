const smallestNumberGuess = 1;
const highestNumberGuess = 100;
const numberAttempt = 10;

const getElementById = (id) => document.getElementById(id);
const getElementValue = (id) => getElementById(id).value;
const setElementText = (id, value) => getElementById(id).textContent = value;
const setElementHTML = (id, value) => getElementById(id).innerHTML = value;

let computerNumber = 0;
const setRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const setRandomNumberDefault = () => setRandomNumber(smallestNumberGuess, highestNumberGuess);
function setComputerNumber() { 
    computerNumber = setRandomNumberDefault(); 
}

let hitMeter = [];
let userAttempt = numberAttempt;
const getUserName = () => getElementValue("name");
const getUserGuess = () => Number.parseInt(getElementValue("userGuess")); 

const setUserAttempt = () => {
    userAttempt--;
    const textRemaining = (userAttempt > 1) ? `Faltam ${userAttempt} tentativas` : 
                         (userAttempt === 1) ? `Falta ${userAttempt} tentativa` : 
                         "Sem tentativas restantes";
    setElementText("guessRemaining", textRemaining);
}

const resetUserAttempt = () => {
    userAttempt = numberAttempt;
    setElementText("guessRemaining", `Faltam ${userAttempt} tentativas`);
}

let hintGuessMin = smallestNumberGuess;
let hintGuessMax = highestNumberGuess;

function updateHintGuess() {
    const userGuess = getUserGuess();
    if (userGuess < computerNumber) {
        hintGuessMin = Math.max(hintGuessMin, userGuess + 1);
    } else {
        hintGuessMax = Math.min(hintGuessMax, userGuess - 1);
    }
    updateHintDisplay();
}

function updateHintDisplay() {
    setElementHTML("hintGuess", `
        <li class="hint-min">${hintGuessMin}</li>
        <li class="hint-separator">|||</li>
        <li class="hint-max">${hintGuessMax}</li>
    `);
}

function resetHintGuess() {
    hintGuessMin = smallestNumberGuess;
    hintGuessMax = highestNumberGuess;
    updateHintDisplay();
}

function validateInput() {
    const userName = getUserName().trim();
    const userGuess = getUserGuess();
    
    if (!userName) {
        alert("Digite seu nome!");
        return false;
    }
    
    if (isNaN(userGuess) || userGuess < smallestNumberGuess || userGuess > highestNumberGuess) {
        alert(`Digite um número entre ${smallestNumberGuess} e ${highestNumberGuess}!`);
        return false;
    }
    
    return true;
}


function setNewGame() {
    setComputerNumber();
    getElementById("userGuess").value = "";
    setElementText("resultGame", "");
    resetHintGuess();
    resetUserAttempt();
}


function guessButton() {
    if (!validateInput()) return;
    
    const userGuess = getUserGuess();
    
    if (userGuess === computerNumber) {
        setVictory(true);
    } else if (userAttempt <= 1) {
        setUserAttempt();
        setVictory(false);
    } else {
        setUserAttempt();
        updateHintGuess();
        
      
        if (userGuess < computerNumber) {
            setElementText("resultGame", "Tente um número maior.");
        } else {
            setElementText("resultGame", "Tente um número menor.");
        }
    }
}

const setVictory = (victory) => {
    if (victory) {
        setElementText("resultGame", "Parabéns! Você acertou o número!");
    } else {
        setElementText("resultGame", `Que pena! O número era ${computerNumber}`);
    }
    setRankingVictory(victory);
}

document.addEventListener("DOMContentLoaded", function() {
    setNewGame();
    constructRankingPanel();
});

document.getElementById("userGuess").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        guessButton();
    }
});