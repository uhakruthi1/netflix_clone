import React, { useEffect, useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import styles from "./Profile.module.css";
import { useNavigate } from "react-router-dom";

export const Profilepage = () => {
  const [showmodal, setshowmodal] = useState(false);
  const [profiles, setprofile] = useState([]);
  const [name, setnewprofile] = useState("");
  const location = useLocation();
  const email = location.state?.email || "";
  const navigate=useNavigate();
 
  useEffect(() => {
    const fecthProfiles = async () => {
      const response = await fetch(`/profile/profilepage?email=${email}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("authtoken"),
        },
      });
      const result = await response.json();
      if (result?.profiles) setprofile(result.profiles);
    };
    fecthProfiles();
  }, [email]);

  const handlesave = async () => {
    if (profiles.length < 4) {
      try {
        const res = await fetch("/profile/profilepage", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("authtoken"),
          },
          body: JSON.stringify({ profilename: name, email }),
        });
        if (!res.ok) throw new Error("Error saving profile");
        setprofile([...profiles, name]);
        setshowmodal(false);
      } catch (err) {
        console.log(err.message);
      }
    }
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Who's watching?</h1>

      <div className={styles.grid}>
        {profiles.map((profile, idx) => (
          <div key={idx} className={styles.profileContainer}>
            <button className={styles.profileCard} onClick={()=>navigate("/homeScreen")}>
              <span className={styles.profileLetter}>
                {profile[0].toUpperCase()}
              </span>
            </button>
            <p className={styles.profileName}>{profile}</p>
          </div>
        ))}

        {profiles.length < 4 && (
          <div onClick={() => setshowmodal(true)}>
            <div className={`${styles.profileCard} ${styles.addCard}`}>
              <FaPlusCircle className={styles.addIcon} />
            </div>
            <p className={styles.addText}>Add Profile</p>
          </div>
        )}
      </div>

      {showmodal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Add Profile</h2>
            <input
              type="text"
              value={name}
              onChange={(e) => setnewprofile(e.target.value)}
              placeholder="Enter profile name"
            />
            <div className={styles.modalButtons}>
              <button onClick={handlesave} className={styles.saveBtn}>
                Done
              </button>
              <button
                onClick={() => setshowmodal(false)}
                className={styles.cancelBtn}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};