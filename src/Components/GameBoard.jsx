

export default function GameBoard({onSelectSquare,board}) {

  /*const[gameboard,setGameBoard]=useState(initialGameboard);
  function handleSelectblock(rowIndex,colIndex){
    setGameBoard((prevGameboard)=>{
      const updatedBoard=prevGameboard.map(InnerArray=>[...InnerArray]);
      updatedBoard[rowIndex][colIndex]=activePlayerSymbol;
       return updatedBoard;
    });
    onSelectSquare();*/
  //}
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol >
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button className="game-cell" 
                onClick={()=>onSelectSquare(rowIndex,colIndex)} 
                disabled={playerSymbol!==null}>{playerSymbol} </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
