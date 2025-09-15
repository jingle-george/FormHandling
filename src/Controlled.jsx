
import{useState} from 'react'
export default function Controlled(){


    const[name,setName]=useState('jingle')
     const[password,setPassword]=useState('123456')
      const[email,setEmail]=useState('example@gamil.com')
    return(
        <>
        <h1>Form handling controlled component

    
        </h1>
        <form action="" method="post">
        <label htmlFor="uname">UserName</label>
        <input type="text" onChange={(event)=>setName(event.target.value)} id='uname' placeholder="Enter your user name" />
        <br/><br/>
        <label htmlFor="password">Password</label>
        <input type="password" onChange={(event)=>setPassword(event.target.value)} id='password' placeholder="Enter your password" />
        <br/><br/>

        <label htmlFor="email">Email</label>
        <input type="email"onChange={(event)=>setEmail(event.target.value)} id='email' placeholder="Enter your Email" />
        <button>Submit</button>

        <h2>{name}</h2>
         <h2>{password}</h2>
          <h2>{email}</h2>
      </form>
        </>
    )
}

