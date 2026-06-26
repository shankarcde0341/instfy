// React Router ka Link component page reload kiye bina navigation ke liye use hota hai
import { Link, useNavigate } from "react-router-dom";

// useState React Hook hai jo component ke andar data/state manage karta hai
import { useEffect, useRef, useState } from "react";

function Dashboard() {
  const navigate = useNavigate();
  const profileMenuRef = useRef(null);

  // activeTab me current selected sidebar tab store hoga
  // Default value "overview" hai
  const [activeTab, setActiveTab] = useState("overview");
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const openTabFromProfile = (tab) => {
    setActiveTab(tab);
    setIsProfileOpen(false);
  };

  const handleLogout = () => {
    setIsProfileOpen(false);
    navigate("/login");
  };

  useEffect(() => {
    const closeProfileOnOutsideClick = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", closeProfileOnOutsideClick);

    return () => {
      document.removeEventListener("mousedown", closeProfileOnOutsideClick);
    };
  }, []);

  return (
    <div id="dashboard">

      {/* ================= SIDEBAR START ================= */}
      <div className="db-sidebar" id="dbSidebar">

        {/* Logo Section */}
        <div className="db-logo">
          <div className="logo-i">
            <i className="fa-solid fa-layer-group"></i>
          </div>
          <span>Instfy</span>
        </div>

        {/* Navigation Menu */}
        <div className="db-nav">

          <div className="db-nav-section">Getting Started</div>

          {/* Overview Button */}
          {/* Agar activeTab overview hai to active class add hogi */}
          <button
            className={`db-nl ${activeTab === "store" ? "active" : ""}`}
            onClick={() => setActiveTab("store")}
          >
          <i class="fa-solid fa-store"></i>Store
          </button>

          {/* Analytics Button */}
          <button
            className={`db-nl ${activeTab === "payments" ? "active" : ""}`}
            onClick={() => setActiveTab("payments")}>
            <i class="fa-solid fa-dollar-sign"></i>Payments
          </button>

          {/* Automations Button */}
          <button
            className={`db-nl ${activeTab === "learn" ? "active" : ""}`}
            onClick={() => setActiveTab("learn")}>
            <i class="fa-solid fa-chalkboard"></i> Learn
          </button>

          <button
            className={`db-nl ${activeTab === "audience" ? "active" : ""}`}
            onClick={() => setActiveTab("audience")}>
            <i class="fa-solid fa-arrows-down-to-people"></i> Audience
          </button>

          <button
            className={`db-nl ${activeTab === "refer&earn" ? "active" : ""}`}
            onClick={() => setActiveTab("refer&earn")}>
            <i className="fa-solid fa-bolt"></i> Refer & Earn
          </button>

          <div className="db-nav-section">Your Apps</div>


          {/* Settings Button */}
          <button
            className={`db-nl ${activeTab === "autodm" ? "active" : ""}`}
            onClick={() => setActiveTab("autodm")}
          >
            <i className="fa-solid fa-gear"></i> AutoDM
          </button>
        </div>

        {/* Logout Section */}
        <div className="db-bottom">

          {/* Link click karne par user login page par chala jayega */}
          <Link
            to="/login"
            className="db-nl"
            style={{ color: "#f87171" }}
          >
            <i className="fa-solid fa-right-from-bracket"></i> Log Out
          </Link>
        </div>
      </div>
      {/* ================= SIDEBAR END ================= */}


      {/* ================= TOP BAR START ================= */}
      <div className="db-top">

        {/* Search Box */}
        <div className="db-top-search">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="search" placeholder="Search dashboard" />
        </div>

        {/* User Profile Info */}
        <div className="db-profile-menu ms-auto" ref={profileMenuRef}>
          <button
            type="button"
            className="db-user-pill"
            onClick={() => setIsProfileOpen((isOpen) => !isOpen)}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
          >
            <div className="db-avatar">IN</div>
            <span>Instfy Admin</span>
            <i className="fa-solid fa-chevron-down fa-xs"></i>
          </button>

          {/* Profile Dropdown*/}

          <div
            className={`db-dropdown profile-dd ${isProfileOpen ? "open" : ""}`}
            id="profileDropdown"
          >
          <div className="profile-dd-top">
            <div
              className="db-avatar"
              id="pdAvatar"
              style={{
                width: 46,
                height: 46,
                borderRadius: 14,
                fontSize: "1rem",
                flexShrink: 0
              }}>
              U
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: ".95rem" }} id="pdName">
                User
              </div>
              <div style={{ fontSize: ".78rem", color: "var(--tx3)" }} id="pdEmail">
                user@email.com
              </div>
              <div style={{ marginTop: 5 }}>
                <span className="bst son" style={{ fontSize: ".68rem" }} id="pdPlan">
                  Pro Plan
                </span>
              </div>
            </div>
          </div>
          <div style={{ padding: "8px 0" }}>
            <button
              type="button"
              className="profile-menu-item"
              onClick={() => openTabFromProfile("settings")}
            >
              <i className="fa-regular fa-user" style={{ color: "var(--pur)" }} />
              My Profile
            </button>
            <button
              type="button"
              className="profile-menu-item"
              onClick={() => openTabFromProfile("settings")}
            >
              <i className="fa-solid fa-gear" style={{ color: "var(--tx3)" }} />
              Account Settings
            </button>

            <div style={{ height: 1, background: "var(--bd)", margin: "8px 16px" }} />
            <div style={{ padding: "8px 16px 4px" }}>
              <div
                style={{
                  fontSize: ".72rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: ".08em",
                  color: "var(--tx3)",
                  marginBottom: 8
                }}
              >
                Current Plan
              </div>
              <div
                style={{
                  background:
                    "linear-gradient(135deg,rgba(139,92,246,.12),rgba(59,130,246,.08))",
                  border: "1px solid rgba(139,92,246,.25)",
                  borderRadius: 12,
                  padding: 12
                }}>
                <div
                  style={{ fontWeight: 700, fontSize: ".88rem", marginBottom: 3 }}
                  id="pdPlanDetail">
                  Pro Plan
                </div>
                <div
                  style={{ fontSize: ".76rem", color: "var(--tx2)", marginBottom: 8 }}>
                  Next billing: June 1, 2025
                </div>
                <button
                  type="button"
                  className="bgrd btn w-100 py-1"
                  style={{ fontSize: ".75rem", borderRadius: 8 }}
                  onClick={() => openTabFromProfile("settings")}
                >
                  Upgrade to Enterprise
                </button>
              </div>
            </div>
            <div style={{ height: 1, background: "var(--bd)", margin: "8px 16px" }} />
            <button
              type="button"
              className="profile-menu-item danger"
              onClick={handleLogout}
            >
              <i
                className="fa-solid fa-right-from-bracket"
                style={{ color: "#f87171" }}
              />
              Log Out
            </button>
          </div>
          </div>
        </div>


        {/* End of Profile Dropdown*/}
                
      </div>
      {/* ================= TOP BAR END ================= */}


      {/* ================= MAIN CONTENT START ================= */}
      <main className="db-main">
        <div className="db-content">

          {/* Overview Section */}
          {/* Sirf tab show hogi jab activeTab = overview ho */}
          <section
            className={`db-section ${
              activeTab === "overview" ? "active" : ""
            }`}
          >

            {/* Page Heading */}
            <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 mb-4">
              <div>
                <div className="slbl">Dashboard</div>
                <h1 className="stitle mb-2">Overview</h1>

                <p className="ssub">
                  Track agents, conversations, automations, and activity from one place.
                </p>
              </div>
            </div>

            {/* Dashboard Statistics Cards */}
            {/* Ye cards important metrics show karte hain jaise {/* Active Agents */}

            {/* <div className="row g-3 mb-4">
              <div className="col-12 col-md-6 col-xl-3">
                <div className="db-stat-card">
                  <div className="db-stat-lbl">Active Agents</div>
                  <div className="db-stat-val">4</div>
                  <div className="db-stat-delta delta-up">
                    +2 this week
                  </div>
                </div>
              </div>
            </div> */}

            {/* Recent Activity Table */}
            <div className="agent-card">

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="mb-0">Recent Activity</h2>
                <span className="db-badge">Live</span>
              </div>

              {/* Table me recent agent activity dikh rahi hai */}
              <div className="table-responsive">
                <table className="db-table">
                  {/* Table Header */}
                  <thead>
                    <tr>
                      <th>Agent</th>
                      <th>Status</th>
                      <th>Task</th>
                      <th>Updated</th>
                    </tr>
                  </thead>

                  {/* Table Data */}
                  <tbody>
                    {/* Agent Records */}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Dynamic Section */}
          {/* Overview ke alawa koi bhi tab select ho to ye section show hoga */}
          <section
            className={`db-section ${
              activeTab !== "overview" ? "active" : ""
            }`}
          >
            <div className="agent-card">

              {/* Current active tab ka naam show hoga */}
              <div className="slbl">Workspace</div>

              <h1 className="stitle mb-2">
                {activeTab}
              </h1>

              <p className="ssub">
                This section is connected to the sidebar and ready for your detailed content.
              </p>

            </div>
          </section>

        </div>
      </main>
      {/* ================= MAIN CONTENT END ================= */}

    </div>
  );
}

export default Dashboard;
