import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Controlled from './Controlled'

import HandlingForm from './HandlingForm'


function App() {
  const [count, setCount] = useState(0)

  // const handleForm=()=>{
  //   event.preventDefault();
  //   const user=document.querySelector("#uname").value;
  //   const password=document.querySelector("#password").value;
  //   console.log(user, password)
  // }

  const userRef=useRef();
  const passwordRef=useRef();
  const handleFormRef=(event)=>{
    event.peventDefalut()
    
    const user=userRef.current.value;
    const password=passwordRef.current.value;
    console.log(user,password)
  }
  
  return (
    <>
      {/* <h1>Form handling Uncontrolled component</h1> */}
      {/* <form action="" method="post" onSubmit={handleForm}>
        <label htmlFor="username">UserName</label>
        <input type="text" id='uname' placeholder="Enter your user name" />
        <br/><br/>
        <label htmlFor="password">Password</label>
        <input type="password" id='password' placeholder="Enter your password" />
        <br/><br/>
        <button>Submit</button>
      </form> */}

      {/* <form action="" method="get"
       onSubmit={handleFormRef}>
        <label htmlFor="unameref">UserName</label>
        <input type="text" ref={userRef} id="unameref" placeholder="Enter your user name" />
        <br/><br/>
        <label htmlFor="passwordref">Password</label>
        <input type="password" ref={passwordRef} id="passwordref" placeholder="Enter your password" />
        <br/><br/>
        <button>Submit</button>
      </form>
      <hr />

      <Controlled /> */}

      <HandlingForm />

    </>
  )
}

export default App
