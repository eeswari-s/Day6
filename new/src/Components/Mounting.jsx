import  { useEffect } from 'react'

function Mounting() {
    useEffect(()=>{
        console.log("Component mounted");
    },[]);
  return (
    <div>
      <h2>Check console</h2>
    </div>
  )
}

export default Mounting
