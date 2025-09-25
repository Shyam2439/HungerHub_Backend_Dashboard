import React, {useState} from 'react'
import { API_URL} from '../../data/apipath';

function Login({showWelcomeHandler}) {

  const[email,setEmail] = useState("");
  const[password,setPassword] = useState("");

  const loginHandler  = async(e)=>{
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/vendor/login`,{
        method:'POST',
        headers:{
          'Content-Type':'application/json' 
        },
        body:JSON.stringify({email,password})
      })
      const data = await response.json();
      if(response.ok){
        alert('login sucess');
        setEmail("");
        setPassword("");
        localStorage.setItem('loginToken',data.token);
        showWelcomeHandler()
      }
      const vendorId = data.vendorId;
      console.log("Vendor Id",vendorId);
      const vendorResponce  = await fetch(`${API_URL}/vendor/single-vendor/${vendorId}`)
      const vendorData = await vendorResponce.json();
      if(vendorResponce.ok){
        const vendorFirmId = vendorData.vendorFirmId; 
        localStorage.setItem('firmId',vendorFirmId);
        const firmName = vendorData.firmName;
        console.log("Firm Name:", firmName);
        localStorage.setItem('firmName', firmName);
        window.location.reload();
      }
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div className="loginSection">
        
        <form className='authForm' onSubmit={loginHandler}>
           <center><h3>Vendor Login</h3></center> 
            <label >Email</label>
            <input type="text" name = 'email' value = {email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your email'></input><br />
            <label >Password</label>
            <input type="Password" name='password'  value = {password} onChange={(e)=>setPassword(e.target.value)}  placeholder='enter your Password'></input><br />
            <div className="btnSubmit">
                <button type='submit'>Submit</button>
            </div>
        </form>
    </div>
  )
} 

export default Login
