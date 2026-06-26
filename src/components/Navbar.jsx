import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate(); 

  const swTab = (tab) => {
    console.log(tab);
  };

  return (
    <>
      <nav id="nbar">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between w-100">

            <a href="#" className="d-flex align-items-center gap-2 text-decoration-none">
              <div className="logo-i">
                <i className="fa-solid fa-layer-group" />
              </div>
              <span className="nav-brand-text">Instfy</span>
            </a>

            <div className="d-flex align-items-center gap-2">

              {/* LOGIN BUTTON */}
              <button
                className="boc px-3 py-2 d-none d-sm-flex align-items-center gap-1"
                onClick={() => {
                  swTab("Userlogin");
                  navigate("/Userlogin"); 
                }}
              >
                <i className="fa-regular fa-user fa-sm" /> Log in
              </button>

              {/* SIGNUP BUTTON */}
              <button
                className="bgrd btn px-3 py-2 d-none d-sm-flex align-items-center gap-1"
                onClick={() => {
                  swTab("login");
                  navigate("/login"); 
                }}
              >
                Get Started <i className="fa-solid fa-arrow-right fa-sm" />
              </button>

            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
