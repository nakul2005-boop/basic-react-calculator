import { useState } from 'react'
import './App.css'

function App() {
    const[input,setInput]=useState("")
    const numbers = ["7", "8", "9", "/","4", "5", "6", "*",
        "1", "2", "3", "-","0", ".", "=", "+","C"];
    function handleClick(value){
        if(value==="C"){
            setInput("")
        }
        else if(value==="="){
            setInput(eval(input).toString())
        }else{
            setInput(input+value)
        }
        
    }

    return(
    <div className="calculator">
        <h2>Calculator</h2>
        <input 
        readOnly
        className="display"
        type='text'
        value={input}/>

        <div className="buttons">
            {numbers.map((btn)=>(
                <button 
                    key={btn}
                    onClick={()=>handleClick(btn)}>
                    {btn}
                </button>
            ))}
        </div>
    </div>
    )
}
export default App
