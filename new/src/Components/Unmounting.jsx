import React, { useEffect } from 'react'

function Unmounting() {
    useEffect(()=>{
        const timer=setInterval(()=>{
            console.log("Running...");
        },1000);
        
        return()=>{
            clearInterval(timer);
            console.log("Unmounted");
        };
    },[]);
  return (
    <div>
      <h2>Timer Running</h2>
    </div>
  )
}

export default Unmounting
