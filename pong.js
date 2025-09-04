const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');

const width = canvas.width;
const height = canvas.height;

const paddleWidth = 12;
const paddleHeight = 80;
const paddleMargin = 20;

let playerY = (height - paddleHeight) / 2;
let computerY = (height - paddleHeight) / 2;

let ballX = width / 2;
let ballY = height / 2;
let ballRadius = 10;
let ballSpeed = 5;
let ballDX = ballSpeed * (Math.random() > 0.5 ? 1 : -1);
let ballDY = ballSpeed * (Math.random() * 2 - 1);

let playerScore = 0;
let computerScore = 0;

const playerSpeed = 6;
let upPressed = false;
let downPressed = false;

// Mouse control for left paddle
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  let mouseY = e.clientY - rect.top;
  playerY = mouseY - paddleHeight / 2;
  playerY = Math.max(0, Math.min(height - paddleHeight, playerY));
});

// Keyboard control for left paddle
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') upPressed = true;
  if (e.key === 'ArrowDown') downPressed = true;
});
document.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowUp') upPressed = false;
  if (e.key === 'ArrowDown') downPressed = false;
});

function drawPaddle(x, y) {
  ctx.fillStyle = '#fff';
  ctx.fillRect(x, y, paddleWidth, paddleHeight);
}

function drawBall(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
}

function resetBall() {
  ballX = width / 2;
  ballY = height / 2;
  ballDX = ballSpeed * (Math.random() > 0.5 ? 1 : -1);
  ballDY = ballSpeed * (Math.random() * 2 - 1);
}

function updateScoreboard() {
  document.getElementById('playerScore').textContent = playerScore;
  document.getElementById('computerScore').textContent = computerScore;
}

function gameLoop() {
  // Move player paddle with keys
  if (upPressed) playerY -= playerSpeed;
  if (downPressed) playerY += playerSpeed;
  playerY = Math.max(0, Math.min(height - paddleHeight, playerY));

  // Simple AI for computer paddle
  if (computerY + paddleHeight / 2 < ballY - 10) computerY += playerSpeed * 0.7;
  if (computerY + paddleHeight / 2 > ballY + 10) computerY -= playerSpeed * 0.7;
  computerY = Math.max(0, Math.min(height - paddleHeight, computerY));

  // Move ball
  ballX += ballDX;
  ballY += ballDY;

  // Wall collision
  if (ballY - ballRadius < 0 || ballY + ballRadius > height) {
    ballDY = -ballDY;
  }

  // Paddle collision (player)
  if (
    ballX - ballRadius < paddleMargin + paddleWidth &&
    ballY > playerY &&
    ballY < playerY + paddleHeight
  ) {
    ballDX = -ballDX;
    let hitPos = (ballY - (playerY + paddleHeight / 2)) / (paddleHeight / 2);
    ballDY = ballSpeed * hitPos;
    ballX = paddleMargin + paddleWidth + ballRadius; // Prevent sticking
  }

  // Paddle collision (computer)
  if (
    ballX + ballRadius > width - paddleMargin - paddleWidth &&
    ballY > computerY &&
    ballY < computerY + paddleHeight
  ) {
    ballDX = -ballDX;
    let hitPos = (ballY - (computerY + paddleHeight / 2)) / (paddleHeight / 2);
    ballDY = ballSpeed * hitPos;
    ballX = width - paddleMargin - paddleWidth - ballRadius; // Prevent sticking
  }

  // Score
  if (ballX < 0) {
    computerScore++;
    updateScoreboard();
    resetBall();
  }
  if (ballX > width) {
    playerScore++;
    updateScoreboard();
    resetBall();
  }

  // Draw
  ctx.clearRect(0, 0, width, height);

  // Draw center line
  ctx.setLineDash([6, 12]);
  ctx.beginPath();
  ctx.moveTo(width / 2, 0);
  ctx.lineTo(width / 2, height);
  ctx.strokeStyle = '#fff';
  ctx.stroke();
  ctx.setLineDash([]);

  drawPaddle(paddleMargin, playerY); // Player paddle
  drawPaddle(width - paddleMargin - paddleWidth, computerY); // Computer paddle
  drawBall(ballX, ballY);

  requestAnimationFrame(gameLoop);
}

updateScoreboard();
resetBall();
gameLoop();