import { useState } from "react"

export default function Counter(){
    const [count, stateCount] = useState(0)
    const handleCount = () => {
         stateCount(count + 1)
    }
    
     const handleCount2 =()=>{
        const newCount = count - 1
        stateCount(newCount)
     }
    return(
        <>
          <h2>Couter:{count}</h2>
         <button onClick={handleCount}>Add</button>
         <button onClick={handleCount2}>Reduce</button>
        </>
    )
}