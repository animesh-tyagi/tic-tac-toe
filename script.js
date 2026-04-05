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

    const move = (Player, Cell) => {
        if(Cell.value !== 0) {
            return;
        }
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

const playGame = (() => {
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

    const playRound = (cell) => {
        gameBoard.move(getActivePlayer(), cell);
        switchTurn();
        printNewRound();
    }

    printNewRound();

    return {
        playRound,
        getActivePlayer
    }
})();





