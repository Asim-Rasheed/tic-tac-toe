import { useState } from "react"

export default function Player({name,symbol,isActive,onChangeName}){
  const[isEditing, SetisEditing]=useState(false);
  const[currentName,setName]=useState(name);
  function handleEdit() {
    SetisEditing(!isEditing)
    if(isEditing)
    onChangeName(symbol,currentName)
  }
  function handleChange(event){
    setName(event.target.value)
  }
  let playername= <span className="player-name">{currentName}</span>
  if(isEditing){
    playername=<input className="input" type="text" required value={currentName} 
    onChange={handleChange} />
  }
    return(
         <li className={isActive? 'active':undefined}>
        <span className="player">
      {playername}
      <span className="player-symbol">{symbol}</span></span>
      <button onClick={handleEdit}>{isEditing? 'Save':'Edit'}</button></li>
    )
}