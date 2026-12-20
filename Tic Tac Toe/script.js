let boxes = document.querySelectorAll("#box");

let gameActive = true;
let currentPlayer = "X";

let turn = document.querySelector("#player");
let winner = document.querySelector("#winner");

let winningPatterns = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row

    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column

    [0, 4, 8], // Diagonal
    [2, 4, 6]  // Diagonal
];


boxes.forEach(function (box) {

    box.addEventListener("click", function () {

        // If game is over, stop
        if (!gameActive) {
            return;
        }

        // If box is already filled, stop
        if (box.innerText !== "") {
            return;
        }

        // Put X or O
        box.innerText = currentPlayer;

        // Check winner
        if (checkWinner()) {
            return;
        }

        // Check draw
        if (checkDraw()) {
            return;
        }

        // Switch player
        if (currentPlayer === "X") {
            currentPlayer = "O";
            turn.innerText = "Player O's Turn";
            box.style.color =" #00E6F8";
        } else {
            currentPlayer = "X";
            turn.innerText = "Player X's Turn";
            box.style.color = "#A86CF2";
        }

    });

});


function checkWinner() {

    for (let pattern of winningPatterns) {

        let position1 = boxes[pattern[0]].innerText;
        let position2 = boxes[pattern[1]].innerText;
        let position3 = boxes[pattern[2]].innerText;

        if (
            position1 !== "" &&
            position1 === position2 &&
            position2 === position3
        ) {

            console.log("Winner:", position1);

            winner.innerText = "Winner: " + position1;

            gameActive = false;

            return true;
        }
    }

    return false;
}


function checkDraw() {

    for (let box of boxes) {

        if (box.innerText === "") {
            return false;
        }

    }

    winner.innerText = "Game Draw!";

    console.log("Game Draw!");

    gameActive = false;

    return true;
}

let reset = document.querySelector("#reset");

reset.addEventListener('click', function () {
    boxes.forEach(function (box) {
        box.innerText = "";
        gameActive = true;
        currentPlayer = "X";
        turn.innerText = "Player X's Turn";
        winner.innerText = "";
    })
})
