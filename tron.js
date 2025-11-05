#!/usr/bin/env node

const readline = require('readline');

// Game configuration
const WIDTH = 60;
const HEIGHT = 30;
const FPS = 10;

// Game state
let board = [];
let players = [];
let gameRunning = false;

// Direction constants
const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 }
};

// Player class
class Player {
  constructor(id, x, y, direction, color, controls) {
    this.id = id;
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.color = color;
    this.controls = controls;
    this.alive = true;
  }

  move() {
    this.x += this.direction.x;
    this.y += this.direction.y;
  }

  changeDirection(newDirection) {
    // Prevent reversing direction
    if (this.direction.x + newDirection.x === 0 &&
        this.direction.y + newDirection.y === 0) {
      return;
    }
    this.direction = newDirection;
  }
}

// Initialize the game board
function initBoard() {
  board = [];
  for (let y = 0; y < HEIGHT; y++) {
    board[y] = [];
    for (let x = 0; x < WIDTH; x++) {
      board[y][x] = 0; // 0 = empty, 1 = player1 trail, 2 = player2 trail
    }
  }
}

// Initialize players
function initPlayers() {
  players = [
    new Player(
      1,
      Math.floor(WIDTH * 0.25),
      Math.floor(HEIGHT / 2),
      DIRECTIONS.RIGHT,
      '\x1b[36m', // Cyan
      { up: 'w', down: 's', left: 'a', right: 'd' }
    ),
    new Player(
      2,
      Math.floor(WIDTH * 0.75),
      Math.floor(HEIGHT / 2),
      DIRECTIONS.LEFT,
      '\x1b[33m', // Yellow
      { up: '\x1b[A', down: '\x1b[B', left: '\x1b[D', right: '\x1b[C' }
    )
  ];
}

// Check collision
function checkCollision(player) {
  // Check walls
  if (player.x < 0 || player.x >= WIDTH || player.y < 0 || player.y >= HEIGHT) {
    return true;
  }

  // Check trail collision
  if (board[player.y][player.x] !== 0) {
    return true;
  }

  return false;
}

// Update game state
function update() {
  if (!gameRunning) return;

  let alivePlayers = players.filter(p => p.alive);

  if (alivePlayers.length <= 1) {
    gameRunning = false;
    return;
  }

  // Move all players
  for (let player of players) {
    if (!player.alive) continue;

    player.move();

    if (checkCollision(player)) {
      player.alive = false;
    } else {
      board[player.y][player.x] = player.id;
    }
  }
}

// Render the game
function render() {
  console.clear();

  // Top border
  let output = '┌' + '─'.repeat(WIDTH) + '┐\n';

  // Game board
  for (let y = 0; y < HEIGHT; y++) {
    output += '│';
    for (let x = 0; x < WIDTH; x++) {
      let cell = board[y][x];

      // Check if any player is at this position
      let playerHere = players.find(p => p.alive && p.x === x && p.y === y);

      if (playerHere) {
        output += playerHere.color + '●' + '\x1b[0m';
      } else if (cell === 1) {
        output += '\x1b[36m█\x1b[0m'; // Cyan trail
      } else if (cell === 2) {
        output += '\x1b[33m█\x1b[0m'; // Yellow trail
      } else {
        output += ' ';
      }
    }
    output += '│\n';
  }

  // Bottom border
  output += '└' + '─'.repeat(WIDTH) + '┘\n';

  // Player status
  for (let player of players) {
    let status = player.alive ? 'ALIVE' : 'CRASHED';
    output += player.color + `Player ${player.id}: ${status}\x1b[0m  `;
  }
  output += '\n';

  // Game status
  if (!gameRunning) {
    let alivePlayers = players.filter(p => p.alive);
    if (alivePlayers.length === 1) {
      output += `\n${alivePlayers[0].color}Player ${alivePlayers[0].id} WINS!\x1b[0m\n`;
    } else if (alivePlayers.length === 0) {
      output += '\n\x1b[31mDRAW! Both players crashed!\x1b[0m\n';
    }
    output += 'Press Q to quit\n';
  } else {
    output += '\nPlayer 1: WASD | Player 2: Arrow Keys | Q: Quit\n';
  }

  console.log(output);
}

// Handle keyboard input
function setupInput() {
  readline.emitKeypressEvents(process.stdin);

  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
  }

  process.stdin.on('keypress', (str, key) => {
    if (key.ctrl && key.name === 'c') {
      process.exit();
    }

    if (key.name === 'q') {
      process.exit();
    }

    if (!gameRunning) return;

    // Player 1 controls (WASD)
    if (players[0].alive) {
      if (key.name === 'w') players[0].changeDirection(DIRECTIONS.UP);
      if (key.name === 's') players[0].changeDirection(DIRECTIONS.DOWN);
      if (key.name === 'a') players[0].changeDirection(DIRECTIONS.LEFT);
      if (key.name === 'd') players[0].changeDirection(DIRECTIONS.RIGHT);
    }

    // Player 2 controls (Arrow keys)
    if (players[1].alive) {
      if (key.name === 'up') players[1].changeDirection(DIRECTIONS.UP);
      if (key.name === 'down') players[1].changeDirection(DIRECTIONS.DOWN);
      if (key.name === 'left') players[1].changeDirection(DIRECTIONS.LEFT);
      if (key.name === 'right') players[1].changeDirection(DIRECTIONS.RIGHT);
    }
  });
}

// Game loop
function gameLoop() {
  update();
  render();

  if (gameRunning) {
    setTimeout(gameLoop, 1000 / FPS);
  } else {
    // Game over, but keep rendering
    render();
  }
}

// Start the game
function startGame() {
  console.clear();
  console.log('\x1b[1mTRON - Light Cycle Battle\x1b[0m\n');
  console.log('Get ready...\n');
  console.log('\x1b[36mPlayer 1 (Cyan)\x1b[0m - Controls: W/A/S/D');
  console.log('\x1b[33mPlayer 2 (Yellow)\x1b[0m - Controls: Arrow Keys\n');
  console.log('Avoid hitting walls and trails!');
  console.log('Press Q to quit anytime.\n');
  console.log('Starting in 3 seconds...');

  setTimeout(() => {
    initBoard();
    initPlayers();
    gameRunning = true;
    gameLoop();
  }, 3000);
}

// Main
setupInput();
startGame();

// Handle exit
process.on('exit', () => {
  if (process.stdin.isTTY) {
    process.stdin.setRawMode(false);
  }
  console.clear();
  console.log('Thanks for playing TRON!\n');
});
