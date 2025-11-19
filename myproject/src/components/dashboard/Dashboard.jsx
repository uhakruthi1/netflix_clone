import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";
import { FaArrowRight } from "react-icons/fa";


export default function Dashboard() {
  const [language, setLanguage] = useState("en");
  const navigate = useNavigate();
  const [email,setEmail]=useState("")

  return (
    <div className={styles.parent}>
      <img src="/bg.jpg" alt="background" className={styles.background} />
      <div className={styles.overlay} />

      <div className={styles.dashboard}>
        <div className={styles.topBar}>
          <img src="/Netflix_Logo_RGB.png" alt="Netflix" className={styles.logo} />

          <div className={styles.topActions}>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={styles.languageSelect}
            >
              <option value="en">English</option>
              <option value="te">Telugu</option>
            </select>

            <button className={styles.ctaButton} onClick={()=>navigate('/login')}>Sign In</button>
          </div>
        </div>
   
        <div className={styles.content}>
          <p className={`${styles.hero} ${styles.heroPrimary}`}>Unlimited movies, TV</p>
          <p className={`${styles.hero} ${styles.heroSecondary}`}>shows, and more</p>
          <p className={styles.subtitle}>Starts at $7.99. Cancel anytime.</p>
          <p className={styles.note}>
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <div className={styles.row}>
            <input type="email" placeholder="Email address" value={email} onChange={(e)=>setEmail(e.target.value)}className={styles.emailInput} />
            <button className={styles.cta} onClick={()=>navigate("/signup", {state:{email}}) 
            }>
              Get Started <FaArrowRight />
            </button>
          </div>
        </div>

    
      </div>
    </div>
  );
}
