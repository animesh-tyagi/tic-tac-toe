const gameBoard = (() => {
    //create 2d array of Cell objects
    const board = [];
    let rows = 3;
    let cols = 3;
    for(let i=0; i<rows; i++) {
        board[i] = [];
        for(let j=0; j<cols; j++) {
            board[i].push(Cell());
        }
    }

    //retrive board;
    const getBoard = () => board;

    const move = (Player, row, column) => {
        const b = getBoard();
        const Cell = b[row][column];
        Cell.setValue(Player.token);
    };

    const printBoard = () => {
        const valuesBoard = board.map((row) => 
            row.map((cell) => cell.getValue())
        );
        console.log(valuesBoard);
    };

    return {getBoard, move, printBoard };
})();

function Cell() {
    let value = 0;
    const getValue = () => value;
    const setValue = (v) => value = v;

    return { getValue, setValue };
}

function Player(name, token) {
    return {name, token};
}

const gameController = (() => {
    const p1 = Player("p1", 1);
    const p2 = Player("p2", 2);

    const players = [p1, p2];
    let activePlayer = players[0];

    const switchTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const getActivePlayer = () => activePlayer;

    function checkRows() {
        const currentPlayer = getActivePlayer();
        const board = gameBoard.getBoard();
        for(let i=0; i<3; i++) {
            let flag = true;
            for(let j=0; j<3; j++) {
                if(board[i][j].getValue()!==currentPlayer.token) {
                    flag = false;
                }
            }
            if(flag){
                return flag;
            }
        }
        return false;
    }

    function checkColumns() {
        const currentPlayer = getActivePlayer();
        const board = gameBoard.getBoard();
        for(let i=0; i<3; i++) {
            let flag = true;
            for(let j=0; j<3; j++) {
                if(board[j][i].getValue()!==currentPlayer.token) {
                    flag = false;
                }
            }
            if(flag){
                return flag;
            }
        }
        return false;
    }

    function checkDiagonals() {
        const currentPlayer = getActivePlayer();
        const board = gameBoard.getBoard();

        let flag = true;
        for(let i=0; i<3; i++) {
            if(board[i][i].getValue()!==currentPlayer.token) {
                flag = false;
            }
        }
        if(flag) {
            return flag;
        }

        let flag2 = true;
        for(let i=0; i<3; i++) {
            if(board[i][2-i].getValue()!==currentPlayer.token) {
                flag2 = false;
            }
        }
        return flag2;

    }

    function checkWin() {
        return checkRows() || checkColumns() || checkDiagonals();  
    }

    const printNewRound = () => {
        gameBoard.printBoard();
        console.log(`${getActivePlayer().name}'s turn`);
    };

    const playRound = (row, column) => {
        gameBoard.move(getActivePlayer(), row, column);
        if(checkWin()) {
            const turn = document.querySelector(".turn");
            console.log(turn);
            turn.innerHTML = `${getActivePlayer().name} won the game!`;
            console.log(turn);
            const container = document.querySelector(".container");
            const resetButton = document.createElement("button");
            resetButton.classList.add("reset");
            resetButton.textContent = "Play Again";
            console.log(container, resetButton);
            container.appendChild(resetButton);
            return "win";
        }
        switchTurn();
        printNewRound();
    }

    printNewRound();

    return {
        playRound,
        getActivePlayer
    }
})();

const ScreenController = (() => {
    const boardElement = document.querySelector(".board");

    function updateScreen(result) {
        boardElement.innerHTML = "";
        const board = gameBoard.getBoard();
        const activePlayer = gameController.getActivePlayer();
        
        const turn = document.querySelector(".turn");
        turn.innerHTML = `${activePlayer.name}'s turn...`;

        //so I wanna update the screen even afterh the game is won but the line right above will overwrite the win message so I'm just rewriting it again cause this is the best and cleanest way I could think of.
        if(result==="win") {
            turn.innerHTML = `${gameController.getActivePlayer().name} won the game!`;
        }

        board.forEach((row, index) => {
            const r = index;
            row.forEach((cell, index)=> {
                const c = index;
                const cellButton = document.createElement("button");
                cellButton.classList.add("cell");
                cellButton.dataset.row = r;
                cellButton.dataset.column = c;

                cellButton.textContent = cell.getValue();
                boardElement.appendChild(cellButton);
            });
        });
    };

    boardElement.addEventListener("click", (e) => {
        const r = e.target.dataset.row;
        const c = e.target.dataset.column;
        const board = gameBoard.getBoard();
        const cell = board[r][c];

        if(cell.getValue()!==0) {
            return;
        }
        
        const result = gameController.playRound(r, c);
        updateScreen(result);
    });

    //reset button event listener
    //const resetButton = document.querySelector("reset");
    //resetButton.addEventListener("click", (e) => {

    //});

    updateScreen();
})();







