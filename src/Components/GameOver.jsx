export default function GameOver({winner, rematch}){
    return(
    <div id="gameover">
        <h1>GameOver</h1>
  {winner && <p>{winner}! WIN</p>}
   {!winner && <p>Match Drawn! </p>}
   <button onClick={rematch}>Rematch</button>
    </div>)
}