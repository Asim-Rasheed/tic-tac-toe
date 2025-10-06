
const initialGameboard = [
  [null, null, null,],
  [null, null, null],
  [null, null, null]
];

export default function GameBoard({onSelectSquare,turns}) {
 let gameBoard = initialGameboard;
  for(const turn of turns){
    const{square, player}=turn
    const{row,col}=square;
    gameBoard[row][col]=player;
  

  }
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
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol id="ol1">
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button className="game-cell" 
                onClick={()=>onSelectSquare(rowIndex,colIndex)}>{playerSymbol}</button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
