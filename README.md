# Tic Tac Toe Game

A modern, interactive Tic Tac Toe game built with React and Vite. Features a beautiful UI with smooth animations and responsive design.

## Features

- 🎮 Classic Tic Tac Toe gameplay
- 🎨 Modern, attractive UI with gradient backgrounds
- 📱 Fully responsive design for mobile and desktop
- ⚡ Smooth animations and hover effects
- 🏆 Automatic win detection for rows, columns, and diagonals
- 🤝 Draw detection when no winner is possible
- 🔄 Easy game restart functionality
- ♿ Accessible design with proper button states

## How to Play

1. The game starts with Player X
2. Click on any empty cell to place your mark (X or O)
3. Players take turns until someone wins or the game ends in a draw
4. A player wins by getting three of their marks in a row (horizontally, vertically, or diagonally)
5. Click "Restart Game" to start a new game

## Technologies Used

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **CSS3** - Modern styling with gradients, animations, and responsive design

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TicTacToe
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Game Logic

The game includes comprehensive win detection that checks:
- All three rows for three matching marks
- All three columns for three matching marks  
- Both diagonals for three matching marks
- Draw condition when all cells are filled

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).
