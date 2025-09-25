import React,{useState} from 'react'
import { API_URL} from '../../data/apipath';
import { GiArchiveRegister } from "react-icons/gi";

const Register = ({showLoginHandler}) => {
  const[username,setUserName] = useState("");
  const[email,setEmail] = useState("");
  const[password,setPassword] = useState("");
  const[error,setError] = useState("");
  const[loading,setLoading] = useState(true);

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try {
      const res=await fetch(`${API_URL}/vendor/register`,{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify({username,email,password})
      });
        const data = await res.json();
        if(res.ok){
          console.log(data);
          setUserName("");
          setPassword("");
          setEmail("");
          alert("vendor registered sucess");
          showLoginHandler()
        }
    } catch (error) {
      console.error("registration failed",error);
      alert("Registration Failed");
    }
  }

  return (
    <div className="registerSection">
       <form className='authForm' onSubmit={handleSubmit}>
           <center><h2>Vendor Register{" "}
            <GiArchiveRegister /></h2></center> 
           <label >User Name</label>
            <input type="text" name='username' value={username} onChange={(e)=>setUserName(e.target.value)} placeholder='enter your name'></input><br />
            <label >Email</label>
            <input type="text" name='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your email'></input><br />
            <label >Password</label>
            <input type="Password" name='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='enter your Password'></input><br />
            <div className="btnSubmit">
                <button type='submit'>Submit</button>
            </div>
        </form>
    </div>
  )
}
export default Register