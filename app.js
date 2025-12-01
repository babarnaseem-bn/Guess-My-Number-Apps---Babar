console.log("=========>>>>>>> javascript is working")


let myGuessNumber = Math.ceil(Math.random()*20);

console.log(myGuessNumber);

const checkBtn = document.querySelector("#leftAreaBtn");
// const rightArea = document.querySelector("#right");

let firstChild = document.querySelector("#firstChild")
let scoreChild = document.querySelector("#score")
let highScoreChild = document.querySelector("#highScore")

let score = 20;
let highScore = 0;

scoreChild.textContent = score;
highScoreChild.textContent = highScore;


checkBtn.addEventListener ("click", function(e) {
    let userAnser = document.querySelector ("input").value

    if(userAnser == myGuessNumber) {
        console.log("You Won")
        score++;
        firstChild.textContent = "You won"
        if(score > highScore) {
            highScore = score;
            highScoreChild.textContent = score;
        }
        
    } else { 

        const difference = myGuessNumber - userAnser
        let message;
        if (difference < 0){
            if (difference == -1 || difference == -2) {
                message = "you are high but very close"
            } else {
                message = "Your are high"
            }
        } else {
            if (difference == 1 || difference == 2) {
                message = "you are low but very close"
            } else {
                message = "Your are low"
            }
        }

        score--;
        firstChild.textContent = message;
    }

    scoreChild.textContent = score;
})

    let againBtn = document.querySelector("#againBtn");

    againBtn.addEventListener("click", function(){
        score=20;
        firstChild.textContent = "Start Guessing .... "
        myGuessNumber = Math.ceil(Math.random()*20);
        scoreChild.textContent = score;
    })
