function sidebar(){
    const swTab = (tab) =>{
        console.log(tab);

    };
    return (
        <>
        <div className="db-sidebar" id="dbSidebar">
            <div className="db-logo">
                <div className="logo-i">
                <i className="fa-solid fa-layer-group" />
                </div>
                <span>Instfy</span>
            </div>
            <div className="db-nav">
                <div className="db-nav-section">Main</div>
                <button className="db-nl active" onclick="dbNav('overview',this)">
                <i className="fa-solid fa-gauge-high" /> Overview
                </button>
                <button className="db-nl" onclick="dbNav('agents',this)">
                <i className="fa-solid fa-robot" /> AI Agents{" "}
                <span className="db-badge">4</span>
                </button>
                <button className="db-nl" onclick="dbNav('chat',this)">
                <i className="fa-regular fa-comments" /> AI Chat{" "}
                <span className="db-badge" style={{ background: "#34d399" }}>
                    Live
                </span>
                </button>
                <button className="db-nl" onclick="dbNav('analytics',this)">
                <i className="fa-solid fa-chart-line" /> Analytics
                </button>
                <button className="db-nl" onclick="dbNav('automations',this)">
                <i className="fa-solid fa-bolt" /> Automations
                </button>
                <div className="db-nav-section">Workspace</div>
                <button className="db-nl" onclick="dbNav('integrations',this)">
                <i className="fa-solid fa-plug" /> Integrations
                </button>
                <button className="db-nl" onclick="dbNav('settings',this)">
                <i className="fa-solid fa-gear" /> Settings
                </button>
            </div>
            <div className="db-bottom">
                <button className="db-nl" onclick="doLogout()" style={{ color: "#f87171" }}>
                <i className="fa-solid fa-right-from-bracket" /> Log Out
                </button>
            </div>
        </div>

        </>
    )
}



export default sidebar;