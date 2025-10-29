import React, { useState } from 'react'

const Counter = () => {
    
    const [count, setCount] = useState(0);

    const increment=()=> setCount(count+1)
    const decrement=()=> setCount(count-1)



  return (
    <div>
      <p> Current Count:{count}</p>
      <button onClick={increment} style={{ backgroundColor: 'black', color: 'white' }}>Increment</button>
      <button onClick={decrement} style={{ backgroundColor: 'red', color: 'white' }}>Decrement</button>
    </div>
  )
}

export default Counter
