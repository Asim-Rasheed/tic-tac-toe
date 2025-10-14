import React, { useState } from "react";
import './App.css'
import Player from "./Components/Player";
import GameBoard from "./Components/GameBoard";
import Log from "./Components/Log";
import { Winning_Combinations } from "./Components/Winning_combinations";
import GameOver from "./Components/GameOver";

function App(){
  let winner;
  //const[ActivePlayer, SetActivePlayer]=useState('X')
  const[Winner,setWinner]=useState({X:'Player 1',O:'Player 2'})
  const[gameTurns,setGameTurns]=useState([])
   let currentPlayer='X';
      if(gameTurns.length>0 && gameTurns[0].player==='X'){
currentPlayer='O';
      }
  const initialGameboard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

       let gameBoard = initialGameboard.map(innerArray=>[...innerArray]);
  for(const turn of gameTurns){
    const{square, player}=turn
    const{row,col}=square;
    gameBoard[row][col]=player;
  }
      for(const combination of Winning_Combinations){
        const firstsquare=gameBoard[combination[0].row][combination[0].column]
        const secondsquare=gameBoard[combination[1].row][combination[1].column]
        const thirdsquare=gameBoard[combination[2].row][combination[2].column]
       if(firstsquare && firstsquare===secondsquare
          && firstsquare===thirdsquare
        ){
          winner=Winner[firstsquare];
        }}
      const hasDraw=gameTurns.length===9 && !winner;
  function handleSelectSquare(rowIndex,colIndex){
  //  SetActivePlayer(currentactivePlayer=> currentactivePlayer==='X'? 'O': 'X')
    setGameTurns(prevTurns=>{
      
      const updatedTurns=[
      {square: {row: rowIndex,col:colIndex}, player:currentPlayer}
      ,...prevTurns];
      return updatedTurns;
  });}
function Rematch(){
  setGameTurns([]);
}
  function handleWinnername(symbol,newname){
    setWinner(prevWinner=>{
      return{...prevWinner, [symbol]:newname}
    })
  }
  return(
  <main>
    <div id="game-container" >
    <ol id="players">
     <Player name='Player 1' symbol='X' isActive={currentPlayer==='X'} onChangeName={handleWinnername}/>
     <Player name='Player 2' symbol='O' isActive={currentPlayer==='O'} onChangeName={handleWinnername}/>
    </ol>
   {(winner || hasDraw) && <GameOver winner={winner} rematch={Rematch}/>}
    <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}/>
 
    </div>
       <Log turns={gameTurns} />
  </main>);
}
export default App;