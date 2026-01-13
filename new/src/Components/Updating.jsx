import React, { useEffect, useState } from 'react'

function Updating() {
    const[count,setCount]=useState(0);

    useEffect(()=>{
        console.log("count changed: ",count);
    },[count]);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}

export default Updating
