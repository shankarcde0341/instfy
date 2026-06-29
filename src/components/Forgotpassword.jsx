<<<<<<< HEAD
import React from "react";
import "../assets/css/Forgotpassword.css";

function Forgotpassword() {

    const swTab = (tab) => {
        console.log(tab);
    };

    return (
        <div className="forgot-page">

            <div className="forgot-card">

                <h2>Forgot Password</h2>

                <p className="subtitle">
                    Enter your email to reset your password
                </p>

                <form>

                    <div className="input-box">
                        <input 
                            type="email" 
                            placeholder="Enter Email"
                        />
                    </div>


                    <button 
                        className="reset-btn"
                        onClick={() => swTab("reset")}
                    >
                        Reset Password
                    </button>


                    <a href="#" className="back-login">
                        Back to Login
                    </a>

                </form>

            </div>

        </div>
    );
}

export default Forgotpassword;
=======
function forgotpassword(){
    const swTab = (tab) =>{

        console.log(tab);
    
    };

    return(
        <>
        
        </>
    )
}



export default forgotpassword;
>>>>>>> bd2c4970ea40a370b1ad4704a60486d67a9cedc7
