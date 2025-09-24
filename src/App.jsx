import { useState } from "react"
import { nanoid } from "nanoid"
import Die from "./Die"
import Confetti from "react-confetti"

export default function App(){
    const[dice, setDice] = useState(()=>generateAllNewDice())
    const isGameWon = dice.every(die => dice[0].value === die.value) && dice.every(die => die.isHeld)

    function generateAllNewDice(){
        let randomNumbersArray = []
        for(let i = 0; i < 10; i++){    
         const randomNumber = {
            value:Math.ceil(Math.random() * 6),
            id:nanoid(),
            isHeld:false
        }
            randomNumbersArray.push(randomNumber)
        }
        return(randomNumbersArray)
    }

    const diceElements = dice.map(die => <Die 
        key={die.id}
        value={die.value}
        isHeld={die.isHeld}
        hold={()=>hold(die.id)}
        />)
    function rollDice(){
        if (!isGameWon){
            setDice(prevDice => prevDice.map(die => die.isHeld ? die : {...die, value:Math.ceil(Math.random() * 6)} ))
        }else{
            setDice(generateAllNewDice())
        }
        
    }

    function hold(id){
        setDice(prevDice => prevDice.map(die => die.id === id ? {...die, isHeld:!die.isHeld}: die) )
    }

    return (
    <main>
        {isGameWon && <Confetti />}
        <header>
            <h1>Tenzies</h1>
            <p>Roll untill all dice are the same. Click each die to freeze it at its current value between Rolls</p>
        </header>
        <div className="dice-container">
        {diceElements}
        </div>
        <button onClick={rollDice} className="roll-dice">{isGameWon ? "New Game" :"Roll Dice"}</button>
        
    </main>
    )
}