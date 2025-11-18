import React, { useState } from 'react'

function A() {
    const [count,setcount] = useState(0)
  return (
    <div>
        <button onClick={()=>setcount(count+1)}></button>
    </div>
  )
}

export default A