import React, { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

function Profile() {
  const [searchParams,setSearchParams]=useSearchParams();
  useEffect(()=>{
    console.log(searchParams.get("edit"));
    console.log(searchParams.get("name"));
    
  },[])
  return (
    <div>Profile
      <button onClick={()=>setSearchParams({brand:"xyz"})}>Click</button>

    </div>
  )
}

export default Profile