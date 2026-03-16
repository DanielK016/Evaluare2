const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const COLS = 10;
const ROWS = 20;
const SIZE = 30;

let board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));

const pieces = [
    [[1, 1, 1, 1]],
    [[1, 1], [1, 1]],
    [[0, 1, 0], [1, 1, 1]],
    [[1, 1, 0], [0, 1, 1]],
    [[0, 1, 1], [1, 1, 0]]
];

let piece = {
    shape: pieces[Math.floor(Math.random() * pieces.length)],
    x: 3,
    y: 0
};

function drawCell(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x * SIZE, y * SIZE, SIZE, SIZE);
    ctx.strokeStyle = "#111";
    ctx.strokeRect(x * SIZE, y * SIZE, SIZE, SIZE);
}

function drawBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (board[y][x]) {
                drawCell(x, y, "cyan");
            }
        }
    }
}

function drawPiece() {
    piece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) {
                drawCell(piece.x + x, piece.y + y, "yellow");
            }
        });
    });
}

function moveDown() {
    piece.y++;

    if (collision()) {
        piece.y--;
        merge();
        newPiece();
    }
}

function collision() {
    for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {

            if (piece.shape[y][x]) {

                let newX = piece.x + x;
                let newY = piece.y + y;

                if (newX < 0 || newX >= COLS || newY >= ROWS ||
                    board[newY] && board[newY][newX]) {
                    return true;
                }
            }
        }
    }

    return false;
}

function merge(){
    piece.shape.forEach((row,y)=>{
    row.forEach((value,x)=>{
    if(value){
    board[piece.y+y][piece.x+x]=1;
    }
    });
    });
    
    clearLines();
    }
    
function newPiece() {
    piece = {
        shape: pieces[Math.floor(Math.random() * pieces.length)],
        x: 3,
        y: 0
    };
}

function gameLoop() {
    drawBoard();
    drawPiece();
}

function rotate() {

    let newShape = [];

    for (let x = 0; x < piece.shape[0].length; x++) {
        newShape[x] = [];
        for (let y = piece.shape.length - 1; y >= 0; y--) {
            newShape[x].push(piece.shape[y][x]);
        }
    }

    let oldShape = piece.shape;
    piece.shape = newShape;

    if (collision()) {
        piece.shape = oldShape;
    }

}

function clearLines() {

    for (let y = ROWS - 1; y >= 0; y--) {

        let full = true;

        for (let x = 0; x < COLS; x++) {
            if (board[y][x] === 0) {
                full = false;
                break;
            }
        }

        if (full) {

            board.splice(y, 1);

            board.unshift(new Array(COLS).fill(0));

            y++;
        }
    }

}

document.addEventListener("keydown", e => {

    if (e.key === "ArrowLeft") {
        piece.x--;
        if (collision()) piece.x++;
    }

    if (e.key === "ArrowRight") {
        piece.x++;
        if (collision()) piece.x--;
    }

    if (e.key === "ArrowDown") {
        moveDown();
    }

    if (e.key === "ArrowUp") {
        rotate();
    }

});

setInterval(moveDown, 500); // interval timp
setInterval(gameLoop, 1000 / 60); // rata cadrelor 60fps