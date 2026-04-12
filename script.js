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

    const printNewRound = () => {
        gameBoard.printBoard();
        console.log(`${getActivePlayer().name}'s turn`);
    };

    const playRound = (row, column) => {
        //console.log(getActivePlayer());
        gameBoard.move(getActivePlayer(), row, column);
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

    function updateScreen() {
        boardElement.innerHTML = "";
        const board = gameBoard.getBoard();
        const activePlayer = gameController.getActivePlayer();
        
        const turn = document.querySelector(".turn");
        turn.innerHTML = `${activePlayer.name}'s turn...`;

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
        
        gameController.playRound(r, c);
        updateScreen();
    });

    updateScreen();
})();







