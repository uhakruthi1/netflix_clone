
import styles from './Login.module.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const [learnmore, setLearnmore]=useState(false);
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const navigate=useNavigate();

  const handleSubmit = async (e)=>{
    e.preventDefault()
    try{
    const res = await fetch('/login',{
        method:"POST",
        headers : {'Content-Type':'application/json'},
        body : JSON.stringify({email,password})
    });
    if(!res.ok) throw new Error("incorrect credentials");
    const data= await res.json();
    if(data.token){
      localStorage.setItem("authtoken",data.token);
      alert("successfull")
      console.log(email)
      navigate("/profilepage",{state:{email}});
    }
    }catch(err){
      console.log(err.message)
     }


  };
    
  

  return (
    <div className={styles.parent}>
      <img src="/bg.jpg" alt="background" className={styles.background} />
      <div className={styles.overlay} />
      <div className={styles.loginContainer}>
        <form onSubmit={handleSubmit}>
        <p className="font-bold text-3xl pb-4">Sign In</p>
        <input className={styles.inputField} type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input className={styles.inputField} type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className={`${styles.buttonBase} ${styles.primaryButton}`} type="submit">
          Sign In
        </button>
        </form>
        <p className="text-lg font-bold pl-[40%]"> OR </p>
      <button className={`${styles.buttonBase} ${styles.secondaryButton}`}>
        Use Sign In Code
      </button>
        <a
          href="https://www.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="pl-[30%] underline"
        >
          Forgot password?
        </a>
        <label className="flex gap-3">
          <input type="checkbox" className="accent-white scale-150" />
          Remember me
        </label>
        <p>
          New to Netflix?{' '}
          <Link to="/" className="underline text-blue-400 hover:text-blue-300">
            Sign up now
          </Link>
        </p>
        <p className='text-sm text-gray-500'>This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>

   {!learnmore &&    (<button
  type="button"
  onClick={() => setLearnmore(prev => !prev)}
  className="text-blue-500 underline bg-transparent border-none p-0 text-left w-fit cursor-pointer"
>
  Learn more.
</button>)}

{learnmore && (
  <p className="text-sm text-gray-500 mt-2 mr-10">
    The information collected by Google reCAPTCHA is subject to the
    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline text-blue-400 mr-1 ml-1">
      Google Privacy Policy
    </a>
     and
    <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline text-blue-400 ml-1 ">
      Terms of Service
    </a>
    , and is used for providing, maintaining, and improving the reCAPTCHA service and for general security purposes (it is not used for personalized advertising by Google).
  </p>
)}

      </div>
      
<section className={styles.secondarySection}>
  <h2>Why you’ll love Netflix</h2>
  <p>Some supporting text here…</p>
</section>

  
    </div>
  );
};
