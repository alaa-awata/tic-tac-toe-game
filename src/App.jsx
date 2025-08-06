import React, { useState } from 'react'
import './App.css'

function App() {
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [board, setBoard] = useState([
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
  ])
  const [gameStatus, setGameStatus] = useState('playing') // 'playing', 'won', 'draw'

  const checkWinner = (board) => {
    // Check rows
    for (let i = 0; i < 3; i++) {
      if (board[i][0] && board[i][0] === board[i][1] && board[i][0] === board[i][2]) {
        return board[i][0]
      }
    }

    // Check columns
    for (let j = 0; j < 3; j++) {
      if (board[0][j] && board[0][j] === board[1][j] && board[0][j] === board[2][j]) {
        return board[0][j]
      }
    }

    // Check diagonals
    if (board[0][0] && board[0][0] === board[1][1] && board[0][0] === board[2][2]) {
      return board[0][0]
    }
    if (board[0][2] && board[0][2] === board[1][1] && board[0][2] === board[2][0]) {
      return board[0][2]
    }

    // Check for draw
    const isDraw = board.every(row => row.every(cell => cell !== ''))
    if (isDraw) {
      return 'draw'
    }

    return null
  }

  const handleCellClick = (row, col) => {
    // Don't allow clicks if game is over or cell is already filled
    if (gameStatus !== 'playing' || board[row][col] !== '') {
      return
    }

    const newBoard = board.map(row => [...row])
    newBoard[row][col] = currentPlayer
    setBoard(newBoard)

    // Check for winner
    const winner = checkWinner(newBoard)
    if (winner) {
      if (winner === 'draw') {
        setGameStatus('draw')
      } else {
        setGameStatus('won')
      }
    } else {
      // Switch player
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  const restartGame = () => {
    setBoard([
      ['', '', ''],
      ['', '', ''],
      ['', '', '']
    ])
    setCurrentPlayer('X')
    setGameStatus('playing')
  }

  const getStatusMessage = () => {
    if (gameStatus === 'won') {
      return `Player ${currentPlayer === 'X' ? 'O' : 'X'} wins!`
    } else if (gameStatus === 'draw') {
      return "It's a draw!"
    } else {
      return `Player ${currentPlayer}'s turn`
    }
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      <div className="status">{getStatusMessage()}</div>
      
      <div className="board">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((cell, colIndex) => (
              <button
                key={`${rowIndex}-${colIndex}`}
                className={`cell ${cell ? 'filled' : ''}`}
                onClick={() => handleCellClick(rowIndex, colIndex)}
                disabled={gameStatus !== 'playing' || cell !== ''}
              >
                {cell}
              </button>
            ))}
          </div>
        ))}
      </div>

      <button className="restart-btn" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  )
}

export default App
