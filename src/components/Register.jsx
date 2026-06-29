function register(){
    const swTab = (tab) =>{
        console.log('tab')
    };

    return(
        <>
        
          <div id="fSignup" style={{ display: "none" }}>
            <div id="signupErr" className="err-msg">
              <i className="fa-solid fa-circle-exclamation me-1" />
              <span id="signupErrMsg">Please fill all fields.</span>
            </div>
            <label className="olbl">
              <i className="fa-regular fa-user me-1" />
              Full name
            </label>
            <input
              className="oinp"
              type="text"
              id="signupName"
              placeholder="Jane Smith"
            />
            <label className="olbl">
              <i className="fa-regular fa-envelope me-1" />
              Work email
            </label>
            <input
              className="oinp"
              type="email"
              id="signupEmail"
              placeholder="you@company.com"
            />
            <label className="olbl">
              <i className="fa-solid fa-lock me-1" />
              Password
            </label>
            <input
              className="oinp"
              type="password"
              id="signupPass"
              placeholder="Min. 8 characters"
            />
            <button
              className="bgrd btn w-100 py-3 fw-semibold fs-6"
              id="signupBtn"
              onclick="doSignup()"
            >
              Create Free Account <i className="fa-solid fa-arrow-right ms-1 fa-sm" />
            </button>
            <div className="odiv">or sign up with</div>
            <button className="oauth" onclick="quickLogin('google')">
              <i className="fa-brands fa-google me-2" />
              Continue with Google
            </button>
            <button className="oauth" onclick="quickLogin('github')">
              <i className="fa-brands fa-github me-2" />
              Continue with GitHub
            </button>
            <p
              className="text-center mt-3"
              style={{ fontSize: ".76rem", color: "var(--tx3)" }}
            >
              By signing up, you agree to our{" "}
              <a href="#" style={{ color: "var(--pur)" }}>
                Terms
              </a>{" "}
              &amp;{" "}
              <a href="#" style={{ color: "var(--pur)" }}>
                Privacy Policy
              </a>
            </p>
          </div>

        </>
    )
}

export default register;