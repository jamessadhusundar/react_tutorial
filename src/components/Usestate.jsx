import { useState } from "react"

export default function Usestate() {
    const [count, setCount] = useState(0)
    const [name, setName] = useState("")

    return(
        <div style={{backgroundColor:"rgb(25, 25, 25)", margin:"50px", padding:"50px", borderRadius:"25px"}}>
            <h1>Use state hook</h1>

            <br />
            <br />

            <h2>Example 1</h2>

            <p>{count}</p>

            <button onClick={() => setCount(prev => prev-1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <button onClick={() => setCount(prev => prev+1)}>Increment</button>

            <br />
            <br />

            <h2>Example 2</h2>

            <h3>Hello {name || "Guest!"}</h3>
            <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)}/>
        </div>
    )
}