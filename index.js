let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll('.choise');
let msg=document.querySelector('.msg')
const userScorepara=document.querySelector('.user-score')
const compScorepara=document.querySelector('.comp-score')
choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice = choice.querySelector('img').id;
     
        playGame(userChoice);
    });
});

const playGame = (userChoice) => {
    console.log('User choice:', userChoice);
    const compChoice = genCompChoice();
    console.log('Computer choice:', compChoice);
   if(userChoice==compChoice){
       drawgame();
   }else{
    let userwin=true;
    if(userChoice==='rock'){
        userwin=compChoice==='paper'? false : true;

    }else if(userChoice==='paper'){
        userwin= compChoice==='scisors'? false:true;
    }else{
        userwin=compChoice==='rock'?false:true;
    }
    showwinner(userwin,userChoice,compChoice);
   }
 
};

const genCompChoice = () => {
    const options = ['rock', 'paper', 'scisors'];
    const i = Math.floor(Math.random() * 3);
    
    return options[i];

};
const drawgame= ()=>{
  console.log('game was draw');
  
        msg.innerText='Game was draw, play again!'
        msg.style.backgroundColor = '#081b31';
    
}
const showwinner = (userwin , userChoice,compChoice) => {
    if (userwin) {
        userScore++;
userScorepara.innerText=userScore;
     
        msg.innerText = `You win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = 'green';
    } else {
         compScore++;
compScorepara.innerText=compScore;
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice} `;
        msg.style.backgroundColor = 'red';
    }
};
