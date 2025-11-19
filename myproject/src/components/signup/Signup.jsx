import React from 'react';
import styles from './Signup.module.css'
import { useState } from 'react';
import { useLocation } from 'react-router-dom';




export const Signup = () => {
    const location=useLocation()
    const[password1,setpassword1]=useState("")
    const[password2,setpassword2]=useState("")
    const[name,setname]=useState("")
    const email=location.state?.email||""
    const handleSubmit = async(e)=>{
        console.log("submitting")
        console.log(email)
        e.preventDefault();
        if (password1!=password2){
            
            alert("password doesnot match")
            return ;
        }
        try{
           const res = await fetch("/signup", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email: email, password: password1 })
});
            if(!res.ok) throw new Error('request failed');
            
        }
        catch(err){
            alert(err);
        }

    }
  return (
    <div >
         <form  className="w-[100%] h-[100%]"onSubmit={handleSubmit}>
        <div className={styles.signupcontainer}>
        <input className="max-w-[30%] bg-grey-500 ml-[30%] h-[10%] mb-[2%] rounded-sm" type="text" value={name} onChange={(e)=>setname(e.target.value)} placeholder='enter name' />
        <input  className="max-w-[30%] bg-grey-500 ml-[30%] h-[10%] mb-[2%] rounded-sm" type="password" value={password1} onChange={(e)=>setpassword1(e.target.value)} placeholder='enter password' />
        <input  className="max-w-[30%] bg-grey-500 ml-[30%] h-[10%] mb-[2%] rounded-sm" type="password" value={password2} onChange={(e)=>setpassword2(e.target.value)} placeholder='confirm password' />
        <button className='max-w-[30%] bg-red-500 ml-[30%] h-[10%] mb-[2%] rounded-sm' type ="submit" >Signup</button>
        </div>
        </form>
    </div>
  )
}
