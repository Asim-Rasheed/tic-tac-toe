import React, { useState } from "react";
import './App.css'
import Player from "./Components/Player";
import GameBoard from "./Components/GameBoard";
import Log from "./Components/Log";

function App(){
  const[ActivePlayer, SetActivePlayer]=useState('X')
  const[gameTurns,setGameTurns]=useState([])
  function handleSelectSquare(rowIndex,colIndex){
    SetActivePlayer(currentactivePlayer=> currentactivePlayer==='X'? 'O': 'X')
    setGameTurns(prevTurns=>{
      let currentPlayer='X';
      if(prevTurns.length>0 && prevTurns[0].player==='X'){
currentPlayer='O';
      }
      const updatedTurns=[
      {square: {row: rowIndex,col:colIndex}, player:currentPlayer}
      ,...prevTurns];
      return updatedTurns;
  });}
  return(
  <main>
    <div id="game-container" >
    <ol id="players" className="highlight-player">
     <Player name='Player 1' symbol='X' isActive={ActivePlayer==='X'}/>
     <Player name='Player 2' symbol='O' isActive={ActivePlayer==='O'}/>
    </ol>
    <GameBoard onSelectSquare={handleSelectSquare} turns={gameTurns}/>
    <Log turns={gameTurns} />
    </div>
    
  </main>);
}
export default App;