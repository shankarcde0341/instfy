function mainsection(){
    const swTab = (tab) =>{
        console.log(tab);
    };

    return(
        <>
        {/* Start of Hero Section */}
        <section id="hero">
        <div className="aur aur-a" style={{ top: "-80px", left: "-120px" }} />
        <div className="aur aur-b" style={{ top: 180, right: "-180px" }} />
        <div
            className="aur aur-a"
            style={{
            bottom: "-80px",
            left: "45%",
            transform: "translateX(-50%)",
            opacity: ".4"
            }}
        />
        <div className="container position-relative" style={{ zIndex: 2 }}>
            <div className="text-center">
            <div className="afu" style={{ animationDelay: ".05s" }}>
                <span className="hbadge">
                <span className="bdot" />
                Now with GPT-4o &amp; Claude 3.5 integration
                </span>
            </div>
            <h1 className="h1 afu" style={{ animationDelay: ".12s" }}>
                Automate Your Business
                <br />
                with <span className="gt">AI Automation</span>
            </h1>
            <p
                className="mx-auto afu"
                style={{
                maxWidth: 580,
                fontSize: "clamp(.95rem,1.8vw,1.2rem)",
                color: "var(--tx2)",
                marginBottom: 36,
                animationDelay: ".2s"
                }}
            >
                {" "}
                The Complete Creator toolkit <br />
                Grow more, earn more, and rest leave it to us.
            </p>
            <div
                className="d-flex align-items-center justify-content-center gap-3 flex-wrap afu"
                style={{ animationDelay: ".28s" }}
            >
                <button
                className="bgrd btn px-4 py-3 fs-6"
                data-bs-toggle="offcanvas"
                data-bs-target="#lofc"
                onClick={() => swTab('signup')}>
                Get Started � No Credit Card
                </button>
                <a
                href="https://www.youtube.com/watch?v=ScMzIvxBSi4"
                className="boc btn px-4 py-3 fs-6 vidpop"
                >
                <i
                    className="fa-solid fa-circle-play me-2"
                    style={{ color: "var(--pur)" }}
                />
                Watch Demo
                </a>
            </div>
            <div className="mt-5 afu" style={{ animationDelay: ".4s" }}>
                <p
                style={{
                    fontSize: ".71rem",
                    color: "var(--tx3)",
                    textTransform: "uppercase",
                    letterSpacing: ".12em",
                    marginBottom: 14
                }}
                >
                Trusted by innovative teams at
                </p>
                <div className="d-flex align-items-center justify-content-center gap-4 flex-wrap">
                <span className="tlog">Stripe</span>
                <span className="tlog">Notion</span>
                <span className="tlog">Vercel</span>
                <span className="tlog">Linear</span>
                <span className="tlog">Figma</span>
                <span className="tlog">Loom</span>
                </div>
            </div>
            </div>
            <div className="row justify-content-center mt-5">
            <div className="col-lg-11 adi">
                <div className="dwrap">
                <div className="dtbar">
                    <span className="dd" style={{ background: "#ff5f57" }} />
                    <span className="dd" style={{ background: "#ffbd2e" }} />
                    <span className="dd" style={{ background: "#28c840" }} />
                    <span
                    className="ms-auto me-auto"
                    style={{ fontSize: ".76rem", color: "var(--tx3)" }}
                    >
                    Instfy Dashboard � instfy/dashboard
                    </span>
                </div>
                <div className="dgrid">
                    <div className="dside">
                    <div
                        style={{
                        fontSize: ".64rem",
                        textTransform: "uppercase",
                        letterSpacing: ".1em",
                        color: "var(--tx3)",
                        padding: "0 10px 10px",
                        fontWeight: 700
                        }}
                    >
                        Overview
                    </div>
                    <button className="dsi on">
                        <i className="fa-solid fa-gauge-high" /> Store
                    </button>
                    <button className="dsi">
                        <i className="fa-solid fa-robot" /> Payments
                    </button>
                    <button className="dsi">
                        <i className="fa-solid fa-chart-line" /> Learn
                    </button>
                    <button className="dsi">
                        <i className="fa-regular fa-comments" /> Refer & Earn
                    </button>
                    
                    </div>
                    <div className="p-3">
                    <div className="row g-2 mb-3">
                        <div className="col-6 col-sm-3">
                        <div className="stpill">
                            <div
                            style={{ fontSize: "1.4rem", fontWeight: 700 }}
                            className="gt"
                            >
                            24.8K
                            </div>
                            <div style={{ fontSize: ".67rem", color: "var(--tx3)" }}>
                            AI Conversations
                            </div>
                            <div
                            style={{
                                fontSize: ".67rem",
                                color: "#34d399",
                                fontWeight: 600
                            }}
                            >
                            <i className="fa-solid fa-caret-up me-1" />
                            18.4%
                            </div>
                        </div>
                        </div>
                        <div className="col-6 col-sm-3">
                        <div className="stpill">
                            <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                            98.2%
                            </div>
                            <div style={{ fontSize: ".67rem", color: "var(--tx3)" }}>
                            Resolution Rate
                            </div>
                            <div
                            style={{
                                fontSize: ".67rem",
                                color: "#34d399",
                                fontWeight: 600
                            }}
                            >
                            <i className="fa-solid fa-caret-up me-1" />
                            3.1%
                            </div>
                        </div>
                        </div>
                        <div className="col-6 col-sm-3">
                        <div className="stpill">
                            <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                            1.4s
                            </div>
                            <div style={{ fontSize: ".67rem", color: "var(--tx3)" }}>
                            Avg Response
                            </div>
                            <div
                            style={{
                                fontSize: ".67rem",
                                color: "#60a5fa",
                                fontWeight: 600
                            }}
                            >
                            <i className="fa-solid fa-caret-down me-1" />
                            0.3s
                            </div>
                        </div>
                        </div>
                        <div className="col-6 col-sm-3">
                        <div className="stpill">
                            <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                            $18.2K
                            </div>
                            <div style={{ fontSize: ".67rem", color: "var(--tx3)" }}>
                            Cost Saved
                            </div>
                            <div
                            style={{
                                fontSize: ".67rem",
                                color: "#34d399",
                                fontWeight: 600
                            }}
                            >
                            <i className="fa-solid fa-caret-up me-1" />
                            31%
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="row g-2">
                        <div className="col-sm-7">
                        <div
                            style={{
                            background: "var(--bg3)",
                            border: "1px solid var(--bd)",
                            borderRadius: 12,
                            padding: 14
                            }}
                        >
                            <div
                            style={{
                                fontSize: ".73rem",
                                color: "var(--tx3)",
                                marginBottom: 10,
                                fontWeight: 600
                            }}
                            >
                            <i className="fa-solid fa-chart-bar me-1" />
                            Agent Activity � Last 7 days
                            </div>
                            <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: 5,
                                height: 76
                            }}
                            >
                            <div className="bbar" style={{ height: "45%" }} />
                            <div className="bbar" style={{ height: "72%" }} />
                            <div className="bbar" style={{ height: "55%" }} />
                            <div className="bbar" style={{ height: "88%" }} />
                            <div className="bbar" style={{ height: "63%" }} />
                            <div className="bbar" style={{ height: "95%" }} />
                            <div className="bbar" style={{ height: "78%" }} />
                            </div>
                            <div
                            className="d-flex justify-content-between mt-2"
                            style={{ fontSize: ".62rem", color: "var(--tx3)" }}
                            >
                            <span>Mon</span>
                            <span>Tue</span>
                            <span>Wed</span>
                            <span>Thu</span>
                            <span>Fri</span>
                            <span>Sat</span>
                            <span>Sun</span>
                            </div>
                        </div>
                        </div>
                        <div className="col-sm-5">
                        <div
                            style={{
                            background: "var(--bg3)",
                            border: "1px solid var(--bd)",
                            borderRadius: 12,
                            padding: 12,
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: 8
                            }}
                        >
                            <div
                            style={{
                                fontSize: ".71rem",
                                color: "var(--tx3)",
                                fontWeight: 600
                            }}
                            >
                            <span
                                style={{
                                display: "inline-block",
                                width: 7,
                                height: 7,
                                borderRadius: "50%",
                                background: "var(--pur)",
                                boxShadow: "0 0 6px var(--pur)",
                                marginRight: 6,
                                animation: "bpls 2s infinite"
                                }}
                            />
                            Live Agent
                            </div>
                            <div className="cbbl cbus">Summarize today's tickets</div>
                            <div className="cbbl cbai">
                            <strong>47 tickets.</strong> 38 AI-resolved (81%). Top:
                            billing (23%).
                            </div>
                            <div
                            style={{ display: "flex", gap: 4, padding: "8px 12px" }}
                            >
                            <div className="tdot" />
                            <div
                                className="tdot"
                                style={{ animationDelay: ".15s" }}
                            />
                            <div className="tdot" style={{ animationDelay: ".3s" }} />
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>
    {/* End of Hero Section */}    
    {/* Start of Social section */}
    
    <section id="proof">
        <div className="container">
            <div className="row g-3 align-items-center text-center">
            <div className="col-6 col-sm-3">
                <div className="pnum">4.9/5</div>
                <div className="plbl">
                <i className="fa-solid fa-star text-warning me-1" />
                Avg Rating
                </div>
            </div>
            <div className="col-6 col-sm-3">
                <div className="pnum">50K+</div>
                <div className="plbl">Active Users</div>
            </div>
            <div className="col-6 col-sm-3">
                <div className="pnum">200M+</div>
                <div className="plbl">Automations Run</div>
            </div>
            <div className="col-6 col-sm-3">
                <div className="pnum">99.9%</div>
                <div className="plbl">Uptime SLA</div>
            </div>
            </div>
            <div className="lscroll">
            <div className="ltrack">
                <span className="lbr">Stripe</span>
                <span className="lbr">Notion</span>
                <span className="lbr">Vercel</span>
                <span className="lbr">Linear</span>
                <span className="lbr">Figma</span>
                <span className="lbr">Shopify</span>
                <span className="lbr">Intercom</span>
                <span className="lbr">HubSpot</span>
                <span className="lbr">Loom</span>
                <span className="lbr">Stripe</span>
                <span className="lbr">Notion</span>
                <span className="lbr">Vercel</span>
                <span className="lbr">Linear</span>
                <span className="lbr">Figma</span>
                <span className="lbr">Shopify</span>
                <span className="lbr">Intercom</span>
                <span className="lbr">HubSpot</span>
                <span className="lbr">Loom</span>
            </div>
            </div>
        </div>
    </section>

    {/* End of Social section */}
    {/* Start of Problem section */}

    <section className="sp position-relative problem-section">
        <div className="aur aur-b"
            style={{ top: "50%", right: "-200px", transform: "translateY(-50%)" }}/>
        <div className="container position-relative" style={{ zIndex: 1 }}>
            <div className="text-center mb-5 rv">
            <span className="slbl">The Problem</span>
            <h2 className="stitle">
                Your workflow is <span className="gt">broken</span>
            </h2>
            <p className="ssub mx-auto">
                Teams waste thousands of hours on repetitive tasks that AI should handle
                automatically.
            </p>
            </div>
            <div className="row g-4">
            <div className="col-md-4 rv">
                <div className="gc p-4 h-100">
                <div
                    style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: "rgba(239,68,68,.12)",
                    border: "1px solid rgba(239,68,68,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 18
                    }}
                >
                    <i
                    className="fa-regular fa-clock fa-lg"
                    style={{ color: "#f87171" }}
                    />
                </div>
                <h3 className="fw-semibold fs-5 mb-2">Manual, Repetitive Work</h3>
                <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
                    Your team spends 60% of their time on copy-paste tasks and
                    repetitive queries � instead of meaningful work that drives business
                    forward.
                </p>
                </div>
            </div>
            <div className="col-md-4 rv" style={{ transitionDelay: ".1s" }}>
                <div className="gc p-4 h-100">
                <div
                    style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: "rgba(245,158,11,.12)",
                    border: "1px solid rgba(245,158,11,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 18
                    }}
                >
                    <i
                    className="fa-solid fa-dollar-sign fa-lg"
                    style={{ color: "#fbbf24" }}
                    />
                </div>
                <h3 className="fw-semibold fs-5 mb-2">Exploding Support Costs</h3>
                <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
                    Hiring more agents is expensive and doesn't scale. Customer
                    expectations rise while response times worsen and satisfaction
                    drops.
                </p>
                </div>
            </div>
            <div className="col-md-4 rv" style={{ transitionDelay: ".2s" }}>
                <div className="gc p-4 h-100">
                <div
                    style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: "rgba(99,102,241,.12)",
                    border: "1px solid rgba(99,102,241,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 18
                    }}
                >
                    <i
                    className="fa-solid fa-plug fa-lg"
                    style={{ color: "#a78bfa" }}
                    />
                </div>
                <h3 className="fw-semibold fs-5 mb-2">Disconnected Tools</h3>
                <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
                    Your data lives in 20 different apps that don't talk to each other.
                    Building integrations is slow, breaks constantly, and requires
                    expensive devs.
                </p>
                </div>
            </div>
            </div>
        </div>
        </section>
{/* End of Problem section */}
{/* Start of Feature section */}

<section id="features" className="sp" style={{ background: "var(--bg2)" }}>
  <div className="container">
    <div className="text-center mb-5 rv">
      <span className="slbl">Features</span>
      <h2 className="stitle" >
        Everything you need to <span className="gt">automate at scale</span>
      </h2>
      <p className="ssub mx-auto">
        Powerful AI tools for teams that want to move faster and grow without
        limits.
      </p>
    </div>
    <div className="row g-3">
      <div className="col-md-4 rv">
        <div className="gc p-4 h-100">
          <div className="ftico">
            <i className="fa-regular fa-comment-dots" />
          </div>
          <h3 className="fs-5 fw-semibold mb-2">AI Chat &amp; Support</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Deploy a context-aware chatbot that resolves 80% of tickets
            instantly. Trained on your docs, policies, and past conversations.
          </p>
          <span className="ftag">GPT-4o powered</span>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".05s" }}>
        <div className="gc p-4 h-100">
          <div className="ftico">
            <i className="fa-solid fa-bolt" />
          </div>
          <h3 className="fs-5 fw-semibold mb-2">Workflow Automation</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Build complex multi-step automations with a visual builder. Connect
            your Instagram account, trigger on any specific, keywords for auto
            reply.
          </p>
          <span className="ftag">1000+ integrations</span>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".1s" }}>
        <div className="gc p-4 h-100">
          <div className="ftico">
            <i className="fa-solid fa-chart-line" />
          </div>
          <h3 className="fs-5 fw-semibold mb-2">Deep Analytics</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Real-time dashboards showing conversation quality, automation
            performance, and cost savings � all in one place.
          </p>
          <span className="ftag">Real-time data</span>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".15s" }}>
        <div className="gc p-4 h-100">
          <div className="ftico">
            <i className="fa-solid fa-robot" />
          </div>
          <h3 className="fs-5 fw-semibold mb-2">AI Agents</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Autonomous agents that browse the web, write code, send emails,
            update CRMs, and complete complex multi-step tasks independently.
          </p>
          <span className="ftag">Autonomous</span>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".2s" }}>
        <div className="gc p-4 h-100">
          <div className="ftico">
            <i className="fa-solid fa-users" />
          </div>
          <h3 className="fs-5 fw-semibold mb-2">Team Collaboration</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Shared workspaces, role-based permissions, conversation handoffs,
            and live supervision for entire support teams.
          </p>
          <span className="ftag">Unlimited seats</span>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".25s" }}>
        <div className="gc p-4 h-100">
          <div className="ftico">
            <i className="fa-solid fa-code" />
          </div>
          <h3 className="fs-5 fw-semibold mb-2">Developer API</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Full REST API and webhooks for custom integrations. SDKs for
            JavaScript, Python, and Go. Deploy anywhere in your stack.
          </p>
          <span className="ftag">API-first</span>
        </div>
      </div>
    </div>
  </div>
</section>

{/* End of Feature section */}
{/* Start of How it work */}

        <section id="how" className="sp" style={{ background: "var(--bg3)" }}>
  <div className="container">
    <div className="text-center mb-5 rv">
      <span className="slbl">How It Works</span>
      <h2 className="stitle">
        Up and running in <span className="gt">3 simple steps</span>
      </h2>
    </div>
    <div className="row g-4">
      <div className="col-md-4 rv">
        <div className="gc p-4 h-100 text-center">
          <div className="hnum">1</div>
          <h3 className="fs-5 fw-semibold mb-2 "style={{color: "var(--tx)"}}>Connect Your Instagram</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Link your existing account � in minutes with our one-click
            integration. No code, no API keys, no headaches, Just few clicks
            away.
          </p>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".1s" }}>
        <div className="gc p-4 h-100 text-center">
          <div className="hnum">2</div>
          <h3 className="fs-5 fw-semibold mb-2"style={{color: "var(--tx)"}}>Sell your Digital Products</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            Upload your products, Add some description. Instfy learns your
            products, and processes in under minutes.
          </p>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".2s" }}>
        <div className="gc p-4 h-100 text-center">
          <div className="hnum">3</div>
          <h3 className="fs-5 fw-semibold mb-2"style={{color: "var(--tx)"}}>Automate &amp; Scale</h3>
          <p style={{ fontSize: ".875rem", color: "var(--tx2)" }}>
            handling conversations and workflows 24/7. Monitor performance in
            real-time and optimize continuously.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* End of How it works */}
{/* Start of Integration */}

  <section id="integrations" className="sp position-relative">
  <div
    className="aur aur-b"
    style={{ top: "50%", right: "-200px", transform: "translateY(-50%)" }}
  />
  <div className="container position-relative" style={{ zIndex: 1 }}>
    <div className="text-center mb-5 rv">
      <span className="slbl">Integrations</span>
      <h2 className="stitle">
        Works with your <span className="gt">favorite tools</span>
      </h2>
      <p className="ssub mx-auto">
        Connect Instfy with 1,000+ platform. Everything syncs automatically so
        your AI always has full context.
      </p>
    </div>
    <div className="row g-3 justify-content-center rv">
      <div className="col-6 col-md-4">
        <div className="gc p-4 text-center h-100">
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "rgba(74,21,75,.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px"
            }}
          >
            <i
              className="fa-brands fa-slack fa-xl"
              style={{ color: "#a78bfa" }}
            />
          </div>
          <div className="fw-semibold mb-1">Slack</div>
          <div
            style={{ fontSize: ".78rem", color: "var(--tx3)", marginBottom: 8 }}
          >
            Bi-directional sync &amp; AI in channels
          </div>
          <span className="ftag">
            <i className="fa-solid fa-check me-1" />
            Connected
          </span>
        </div>
      </div>
      {/* <div className="col-6 col-md-4">
        <div className="gc p-4 text-center h-100">
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "rgba(0,0,0,.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px"
            }}
          >
            <i
              className="fa-solid fa-book-open fa-xl"
              style={{ color: "var(--tx2)" }}
            />
          </div>
          <div className="fw-semibold mb-1">Notion</div>
          <div
            style={{ fontSize: ".78rem", color: "var(--tx3)", marginBottom: 8 }}
          >
            Train AI on your knowledge base
          </div>
          <span className="ftag">
            <i className="fa-solid fa-check me-1" />
            Connected
          </span>
        </div>
      </div> */}
      {/* <div className="col-6 col-md-4">
        <div className="gc p-4 text-center h-100">
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "rgba(88,101,242,.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px"
            }}
          >
            <i
              className="fa-brands fa-discord fa-xl"
              style={{ color: "#7289da" }}
            />
          </div>
          <div className="fw-semibold mb-1">Discord</div>
          <div
            style={{ fontSize: ".78rem", color: "var(--tx3)", marginBottom: 8 }}
          >
            AI bots &amp; community automation
          </div>
          <span className="ftag">
            <i className="fa-solid fa-check me-1" />
            Connected
          </span>
        </div>
      </div> */}
      <div className="col-6 col-md-4">
        <div className="gc p-4 text-center h-100">
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "rgba(36,41,47,.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px"
            }}
          >
            <i
              className="fa-brands fa-github fa-xl"
              style={{ color: "var(--tx2)" }}
            />
          </div>
          <div className="fw-semibold mb-1">GitHub</div>
          <div
            style={{ fontSize: ".78rem", color: "var(--tx3)", marginBottom: 8 }}
          >
            AI code review &amp; issue automation
          </div>
          <span className="ftag">
            <i className="fa-solid fa-check me-1" />
            Connected
          </span>
        </div>
      </div>
      {/* <div className="col-6 col-md-4">
        <div className="gc p-4 text-center h-100">
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "rgba(255,102,0,.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px"
            }}
          >
            <i
              className="fa-solid fa-bolt fa-xl"
              style={{ color: "#ff6600" }}
            />
          </div>
          <div className="fw-semibold mb-1">Zapier</div>
          <div
            style={{ fontSize: ".78rem", color: "var(--tx3)", marginBottom: 8 }}
          >
            Trigger automations across 5000+ apps
          </div>
          <span className="ftag">
            <i className="fa-solid fa-check me-1" />
            Connected
          </span>
        </div>
      </div> */}
      <div className="col-6 col-md-4">
        <div className="gc p-4 text-center h-100">
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "rgba(52,168,83,.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px"
            }}
          >
            <i
              className="fa-brands fa-google-drive fa-xl"
              style={{ color: "#34d399" }}
            />
          </div>
          <div className="fw-semibold mb-1">Google Drive</div>
          <div
            style={{ fontSize: ".78rem", color: "var(--tx3)", marginBottom: 8 }}
          >
            AI reads &amp; writes your documents
          </div>
          <span className="ftag">
            <i className="fa-solid fa-check me-1" />
            Connected
          </span>
        </div>
      </div>
    </div>
  </div>
</section>
    
{/* End of Integration */}
{/* Starting of Pricing */}

<section
  id="pricing"
  className="sp position-relative"
  style={{ background: "var(--bg2)" }}
>
  <div
    className="aur aur-a"
    style={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
  />
  <div className="container position-relative" style={{ zIndex: 1 }}>
    <div className="text-center mb-5 rv">
      <span className="slbl" style={{ background: "var(--tx2)"}}>Pricing</span>
      <h2 className="stitle">
        Simple, <span className="gt">transparent pricing</span>
      </h2>
      <p className="ssub mx-auto">
        Start for free, scale as you grow. No hidden fees, no surprises.
      </p>
    </div>
    <div className="d-flex align-items-center justify-content-center gap-3 mb-5 rv">
      <span style={{ fontSize: ".9rem", color: "var(--tx2)", fontWeight: 500 }}>
        Monthly
      </span>
      <div style={{ position: "relative", width: 52, height: 28 }}>
        <input
          type="checkbox"
          id="ptog"
          style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        />
        <label
          htmlFor="ptog"
          id="ptogLabel"
          style={{
            position: "absolute",
            inset: 0,
            background: "var(--sf)",
            border: "1px solid var(--bd2)",
            borderRadius: 100,
            cursor: "pointer",
            transition: ".3s"
          }}
        >
          <span
            id="ptogThumb"
            style={{
              position: "absolute",
              width: 20,
              height: 20,
              left: 3,
              top: 3,
              background: "var(--grad)",
              borderRadius: "50%",
              transition: ".3s",
              display: "block"
            }}
          />
        </label>
      </div>
      <span style={{ fontSize: ".9rem", color: "var(--tx2)", fontWeight: 500 }}>
        Yearly
      </span>
      <span
        style={{
          background: "rgba(52,211,153,.12)",
          border: "1px solid rgba(52,211,153,.25)",
          color: "#34d399",
          fontSize: ".72rem",
          fontWeight: 600,
          padding: "3px 10px",
          borderRadius: 100
        }}
      >
        <i className="fa-solid fa-tag me-1" />
        Save 30%
      </span>
    </div>
    <div className="row g-4 align-items-start rv">
      <div className="col-md-4">
        <div className="pcard h-100">
          <div
            style={{
              fontSize: ".82rem",
              fontWeight: 600,
              color: "var(--tx3)",
              textTransform: "uppercase",
              letterSpacing: ".08em",
              marginBottom: 10
            }}
          >
            Starter
          </div>
          <div className="pamt mb-1">
            <sup>$</sup>
            <span className="pv"  data-m={29} data-y={19}>
              29
            </span>
          </div>
          <div
            style={{ fontSize: ".82rem", color: "var(--tx3)" }}
            className="pper"
          >
            per month, billed monthly
          </div>
          <p
            style={{
              fontSize: ".875rem",
              color: "var(--tx2)",
              margin: "14px 0 20px",
              paddingBottom: 20,
              borderBottom: "1px solid var(--bd)"
            }}
          >
            Perfect for small teams getting started with AI automation.
          </p>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            1,000 AI conversations/mo
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            3 AI agents
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            50+ integrations
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            Basic analytics
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            Email support
          </div>
          <span className="pbtn">
          <button
            className="boc btn w-100 py-2 mt-4"
            data-bs-toggle="offcanvas"
            data-bs-target="#lofc"
            onClick={() => swTab('Userlogin')}
            style={{color: "var(--tx2)"}}>
            Start Free Trial
          </button>
          </span>
        </div>
      </div>
      <div className="col-md-4">
        <div className="pcard pop h-100">
          <span className="pbadge">
            <i className="fa-solid fa-star me-1" />
            Most Popular
          </span>
          <div
            style={{
              fontSize: ".82rem",
              fontWeight: 600,
              color: "var(--tx3)",
              textTransform: "uppercase",
              letterSpacing: ".08em",
              marginBottom: 10
            }}
          >
            Pro
          </div>
          <div className="pamt mb-1">
            <sup>$</sup>
            <span className="pv" data-m={79} data-y={55}>
              79
            </span>
          </div>
          <div
            style={{ fontSize: ".82rem", color: "var(--tx3)" }}
            className="pper"
          >
            per month, billed monthly
          </div>
          <p
            style={{
              fontSize: ".875rem",
              color: "var(--tx2)",
              margin: "14px 0 20px",
              paddingBottom: 20,
              borderBottom: "1px solid var(--bd)"
            }}
          >
            For growing teams that need powerful automation and analytics.
          </p>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            Unlimited AI conversations
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            20 AI agents
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            1,000+ integrations
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            Advanced analytics + API
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            Priority 24/7 support
          </div>
          <button
            className="bgrd btn w-100 py-2 mt-4"
            data-bs-toggle="offcanvas"
            data-bs-target="#lofc"
            onClick={() => swTab('signup')}
          >
            Get Started <i className="fa-solid fa-arrow-right ms-1 fa-sm" />
          </button>
        </div>
      </div>
      <div className="col-md-4">
        <div className="pcard h-100">
          <div
            style={{
              fontSize: ".82rem",
              fontWeight: 600,
              color: "var(--tx3)",
              textTransform: "uppercase",
              letterSpacing: ".08em",
              marginBottom: 10
            }}
          >
            Enterprise
          </div>
          <div
            style={{
              fontSize: "2.2rem",
              fontWeight: 700,
              marginBottom: 4,
              paddingTop: 4
            }}
          >
            Custom
          </div>
          <div style={{ fontSize: ".82rem", color: "var(--tx3)" }}>
            contact us for pricing
          </div>
          <p
            style={{
              fontSize: ".875rem",
              color: "var(--tx2)",
              margin: "14px 0 20px",
              paddingBottom: 20,
              borderBottom: "1px solid var(--bd)"
            }}
          >
            For large teams with advanced security and compliance needs.
          </p>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            Unlimited everything
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            Custom AI fine-tuning
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            SSO &amp; SAML
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            99.99% SLA + dedicated manager
          </div>
          <div className="pfl">
            <span className="pchk">
              <i className="fa-solid fa-check" />
            </span>
            On-premises deployment
          </div>
          <button className="boc btn w-100 py-2 mt-4">Talk to Sales</button>
        </div>
      </div>
    </div>
  </div>
</section>

{/* End of Pricing */}
{/* Start of Testimonials */}

<section id="testimonials" className="sp">
  <div className="container">
    <div className="text-center mb-5 rv">
      <span className="slbl">Testimonials</span>
      <h2 className="stitle">
        Loved by <span className="gt">10,000+ creators</span>
      </h2>
    </div>
    <div className="row g-3">
      <div className="col-md-4 rv">
        <div className="gc p-4 h-100">
          <div className="d-flex gap-1 mb-3">
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
          </div>
          <p
            style={{
              fontSize: ".875rem",
              color: "var(--tx2)",
              lineHeight: "1.65",
              fontStyle: "italic",
              marginBottom: 18
            }}
          >
            "NexusAI reduced our support ticket volume by 78% in the first
            month. It's like hiring a 50-person support team overnight."
          </p>
          <div className="d-flex align-items-center gap-2">
            <img
              className="tav"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
              alt="Sarah"
            />
            <div>
              <div style={{ fontSize: ".88rem", fontWeight: 600 }}>
                Sarah Chen
              </div>
              <div style={{ fontSize: ".76rem", color: "var(--tx3)" }}>
                Youtuber Content-creator
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".1s" }}>
        <div className="gc p-4 h-100">
          <div className="d-flex gap-1 mb-3">
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
          </div>
          <p
            style={{
              fontSize: ".875rem",
              color: "var(--tx2)",
              lineHeight: "1.65",
              fontStyle: "italic",
              marginBottom: 18
            }}
          >
            "Response quality is genuinely better than most human agents. The
            Slack integration means our AI always has full context."
          </p>
          <div className="d-flex align-items-center gap-2">
            <img
              className="tav"
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
              alt="Marcus"/>
              
            <div>
              <div style={{ fontSize: ".88rem", fontWeight: 600 }}>
                Marcus Johnson
              </div>
              <div style={{ fontSize: ".76rem", color: "var(--tx3)" }}>
                Founder, Head-of-team
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 rv" style={{ transitionDelay: ".2s" }}>
        <div className="gc p-4 h-100">
          <div className="d-flex gap-1 mb-3">
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
            <i className="fa-solid fa-star text-warning" />
          </div>
          <p
            style={{
              fontSize: ".875rem",
              color: "var(--tx2)",
              lineHeight: "1.65",
              fontStyle: "italic",
              marginBottom: 18
            }}
          >
            "$18K saved in the first month just from automated support. The ROI
            was immediate and staggering."
          </p>
          <div className="d-flex align-items-center gap-2">
            <img
              className="tav"
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
              alt="Priya"
            />
            <div>
              <div style={{ fontSize: ".88rem", fontWeight: 600 }}>
                Priya Patel
              </div>
              <div style={{ fontSize: ".76rem", color: "var(--tx3)" }}>
                Digital Marketing, Head
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* End of Testimonials */}
{/* Start of FAQ */}

        <section id="faq" className="sp" style={{ background: "var(--bg2)" }}>
  <div className="container">
    <div className="text-center mb-5 rv">
      <span className="slbl">FAQ</span>
      <h2 className="stitle">
        Common <span className="gt">questions</span>
      </h2>
    </div>
    <div className="row justify-content-center rv">
      <div className="col-lg-8">
        <div className="accordion acco" id="faqAcc">
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#f1"
              >
                How long does it take to set up Instfy
              </button>
            </h2>
            <div
              id="f1"
              className="accordion-collapse collapse show"
              data-bs-parent="#faqAcc"
            >
              <div className="accordion-body">
                Most teams are fully live within 24 hours. Connect your account,
                upload your products, and your AI agents are ready. No
                engineering work required.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#f2"
              >
                What AI models does Instfy use?
              </button>
            </h2>
            <div
              id="f2"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAcc"
            >
              <div className="accordion-body">
                We support GPT-4o, Claude 3.5 Sonnet, Gemini Pro, and Llama 3.
                You choose the model per agent based on cost and performance
                requirements.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#f3"
              >
                Is my data secure and private?
              </button>
            </h2>
            <div
              id="f3"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAcc"
            >
              <div className="accordion-body">
                Absolutely. All data is encrypted at rest and in transit. We are
                SOC 2 Type II certified and GDPR compliant. Your data is never
                used to train AI models.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#f4"
              >
                Do you offer a free trial?
              </button>
            </h2>
            <div
              id="f4"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAcc"
            >
              <div className="accordion-body">
                Yes � 14 days free on any plan, no credit card required. You get
                access to all features. If you're not satisfied, we'll give you
                a full refund, no questions asked.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


{/* End of FAQ */}
{/* Start of Final */}

            <section id="cta">
  <div
    className="aur aur-a"
    style={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
  />
  <div
    style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%,-50%)",
      width: 600,
      height: 400,
      background:
        "radial-gradient(ellipse,rgba(139,92,246,.2),transparent 70%)",
      pointerEvents: "none"
    }}
  />
  <div className="container position-relative" style={{ zIndex: 2 }}>
    <div className="rv">
      <span className="hbadge mb-4 d-inline-flex">
        <span className="bdot" />
        14-day free trial � No credit card required
      </span>
      <h2
        style={{
          fontSize: "clamp(2rem,5vw,3.8rem)",
          fontWeight: 700,
          letterSpacing: "-.025em",
          lineHeight: "1.1",
          marginBottom: 18,
        
        }}>
        <span style={{ color: "#fff" }}>Ready to automate your</span>
        <br />
        <span className="gt">entire business?</span>
      </h2>
      <p
        style={{
          fontSize: "1.05rem",
          color: "var(--tx2)",
          maxWidth: 500,
          margin: "0 auto 36px"
        }}
      >
        Join 50,000+ teams using Instfy to save time, cut costs, and deliver
        exceptional customer experiences.
      </p>
      <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
        <button className="bgrd btn px-4 py-3 fs-6"
          data-bs-toggle="offcanvas" data-bs-target="#lofc"
          onClick={ () => swTab('signup')}>
          Start Free Today <i className="fa-solid fa-arrow-right ms-1" />
        </button>
        <button className="boc btn px-4 py-3 fs-6">
          <i className="fa-regular fa-comment-dots me-2" />
          Talk to Sales
        </button>
      </div>
    </div>
  </div>
</section>


{/* End of Final */}

        </>
    )
}



export default mainsection;
