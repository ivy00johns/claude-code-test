# TRON - Light Cycle Battle

A classic Tron light cycle game implemented in Node.js for the terminal.

## Description

In this two-player game, each player controls a light cycle that continuously moves forward, leaving a trail behind. The objective is to make your opponent crash into a trail or wall while avoiding crashes yourself.

## Features

- Two-player local multiplayer
- Terminal-based graphics with colors
- Smooth keyboard controls
- Collision detection (walls and trails)
- Real-time gameplay

## Requirements

- Node.js (v12 or higher)

## Installation

```bash
npm install
```

## How to Play

Run the game with:

```bash
npm start
```

Or directly with:

```bash
node tron.js
```

### Controls

- **Player 1 (Cyan)**: W/A/S/D keys
  - W: Move Up
  - S: Move Down
  - A: Move Left
  - D: Move Right

- **Player 2 (Yellow)**: Arrow Keys
  - ↑: Move Up
  - ↓: Move Down
  - ←: Move Left
  - →: Move Right

- **Q**: Quit the game
- **Ctrl+C**: Force quit

### Rules

1. Each player controls a light cycle that moves continuously
2. Light cycles leave a trail behind them
3. You cannot reverse direction (turn 180 degrees)
4. Crashing into a wall, your trail, or opponent's trail eliminates you
5. Last player surviving wins!

## Gameplay Tips

- Plan your moves ahead - you can't stop!
- Try to trap your opponent in tight spaces
- Watch out for your own trail
- Use the edges strategically, but don't get cornered

## Game Features

- **Board Size**: 60x30 characters
- **Speed**: 10 FPS (adjustable in code)
- **Instant direction changes**: No delay in controls
- **Visual feedback**: Colored players and trails

## Customization

You can modify the game settings in `tron.js`:

- `WIDTH` and `HEIGHT`: Change board dimensions
- `FPS`: Adjust game speed
- Player starting positions and colors

## Enjoy!

Experience the classic light cycle battle right in your terminal!
