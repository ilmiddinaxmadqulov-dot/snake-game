
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let snake, food, dx, dy, score, game;

function startGame() {
    clearInterval(game);

    snake = [{x: 200, y: 200}];
    food = {x: 100, y: 100};
    dx = 20;
    dy = 0;
    score = 0;

    document.getElementById("score").textContent = score;

    game = setInterval(draw, 120);
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && dy === 0) {
        dx = 0; dy = -20;
    }
    if (e.key === "ArrowDown" && dy === 0) {
        dx = 0; dy = 20;
    }
    if (e.key === "ArrowLeft" && dx === 0) {
        dx = -20; dy = 0;
    }
    if (e.key === "ArrowRight" && dx === 0) {
        dx = 20; dy = 0;
    }
});

function draw() {
    let head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    if (
        head.x < 0 || head.x >= 400 ||
        head.y < 0 || head.y >= 400 ||
        snake.some(p => p.x === head.x && p.y === head.y)
    ) {
        clearInterval(game);
        alert("GAME OVER! Ball: " + score);
        return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        document.getElementById("score").textContent = score;

        food = {
            x: Math.floor(Math.random() * 20) * 20,
            y: Math.floor(Math.random() * 20) * 20
        };
    } else {
        snake.pop();
    }

    ctx.clearRect(0, 0, 400, 400);

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, 20, 20);

    ctx.fillStyle = "#00ff88";
    snake.forEach(p => {
        ctx.fillRect(p.x, p.y, 18, 18);
    });
}
