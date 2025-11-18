import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
    const navigate=useNavigate();
    const submitHandler=(e)=>{
        e.preventDefault()

        const username=e.target.username.value
        const password=e.target.password.value

        
        console.log(username,password);
        if(username=="admin"&&password=="1234")
            navigate("/product")
        

    }
  return (
    <div>
        <form action="" onSubmit={submitHandler}>
            <label htmlFor="">Username</label>
            <input type="text" name='username'/>

            <label htmlFor="">Enter Password</label>
            <input type="password" name='password'/>

                    <button type="submit">Submit</button>

        </form>



    </div>
  )
}

export default Login