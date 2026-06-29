import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate(); 

  const swTab = (tab) => {
    console.log(tab);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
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

              {user ? (
                <>
                  <button
                    className="boc px-3 py-2 d-none d-sm-flex align-items-center gap-2"
                    onClick={() => navigate("/Dashboard")}
                  >
                    <i className="fa-regular fa-user fa-sm" />
                    <span className="d-flex flex-column align-items-start lh-sm">
                      <strong>{user.name}</strong>
                      <small>{user.email}</small>
                    </span>
                  </button>

                  <button
                    className="bgrd btn px-3 py-2 d-none d-sm-flex align-items-center gap-1"
                    onClick={handleLogout}
                  >
                    Log out <i className="fa-solid fa-right-from-bracket fa-sm" />
                  </button>
                </>
              ) : (
                <>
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
                      swTab("Userlogin");
                      navigate("/Userlogin"); 
                    }}
                  >
                    Get Started <i className="fa-solid fa-arrow-right fa-sm" />
                  </button>
                </>
              )}

            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
