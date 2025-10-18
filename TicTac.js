
const text = document.querySelector('.turn');
const Gameboard = (function (){
    let board = ["", "", "", "", "", "", "", "", ""];
    const getBoard = () => board;
    const setCell = (index, mark) => {

        if (index < 0 || index > 8) return console.log("Invalid index!");
        if (board[index] !== "") return console.log("Cell already taken!");
        if (mark !== "X" && mark !== "O") return console.log("Invalid mark!");
        board[index] = mark;
    }
    const reset = () => board = ["", "", "", "", "", "", "", "", ""];
    return {getBoard, reset, setCell};
})();
const Player = (name, mark)=>{
    return {name, mark};
}

const GameController = (function(){
    let player1 = Player('Player 1', 'X');
    let player2 = Player('Player 2', 'O');
    let currentPlayer = player1;
    let gameOver =  false;
    const switchPlayer = () => {
        if (currentPlayer === player1) {
            currentPlayer = player2;
            text.innerText = "Player O turn";
        } else if(currentPlayer === player2){
            currentPlayer = player1;
            text.innerText = "Player X turn";
        }
    }

    const checkWinner = () =>{
        let board = Gameboard.getBoard();
        let winComb = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
        let winnerFound = false;
        for(let i = 0; i < winComb.length; i++){
            if (
                board[winComb[i][0]] !== "" &&
                board[winComb[i][0]] === board[winComb[i][1]] &&
                board[winComb[i][1]] === board[winComb[i][2]]
            ) {
                text.classList.add('win')
                text.innerText = `${board[winComb[i][0]]} wins! Game over please reset.`;
                gameOver = true;
                winnerFound = true;
                break;

            }
        }


        let full = true;
        for(let i = 0; i < board.length; i++){
            if (board[i] === ""){
                full = false;
                break;
            }
        }
        if(!winnerFound) {
            if (full) {
                text.classList.add('draw')
                text.innerText = "No one wins. Game over please reset.";
                gameOver = true;
            }
        }

    }

    const Game = (index) =>{
        const board = Gameboard.getBoard();
        if (gameOver) {
            console.log("Game over! Please reset.");
            return;
        }
        if (board[index] !== "") return console.log("Cell already taken!")
        else Gameboard.setCell(index, currentPlayer.mark);
        checkWinner();
        if (!gameOver) switchPlayer();

    }

    const resetGame = ()=>{
        gameOver = false;
        currentPlayer = player1;
    }


    return{switchPlayer, Game, checkWinner,resetGame};
})();



const btns = document.querySelectorAll('.btn');

btns.forEach((btn, index ) => {btn.addEventListener('click', function(){
    GameController.Game(index);
    btn.classList.add(Gameboard.getBoard()[index] === "X" ? "x" : "o");
    btn.innerText = Gameboard.getBoard()[index];

});});


const reset_btn = document.querySelector('.reset-btn');
reset_btn.addEventListener('click', function(){
    Gameboard.reset();
    GameController.resetGame();
    btns.forEach((btn, index ) => {
        btn.classList.remove('x', 'o')
    })
    text.classList.remove('win', 'draw')
    btns.forEach(btn => btn.innerText = "");
    text.innerText = "Player X turn";
})



