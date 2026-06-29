function footer(){
    const swTab = (tab) =>{
        console.log(tab);
    };

    return(
        <>
        <footer id="foot">
        <div className="container">
            <div className="row g-5 mb-5">
            <div className="col-lg-4">
                <a
                className="d-flex align-items-center gap-2 mb-3"
                href="#"
                style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--tx)" }}
                >
                <div className="logo-i">
                    <i className="fa-solid fa-layer-group" />
                </div>
                Instfy
                </a>
                <p
                style={{
                    fontSize: ".875rem",
                    color: "var(--tx3)",
                    lineHeight: "1.65",
                    maxWidth: 280
                }}
                >
                The most powerful automation platform for modern creators and team.
                </p>
                <div className="d-flex gap-2 mt-3">
                <input
                    className="nli"
                    type="email"
                    placeholder="your@email.com"
                    style={{ maxWidth: 200 }}
                />
                <button
                    className="bgrd btn px-3 py-2"
                    style={{ fontSize: ".85rem", whiteSpace: "nowrap" }}
                >
                    Subscribe
                </button>
                </div>
            </div>
            <div className="col-6 col-md-2 fcol">
                <h5>Product</h5>
                <a href="#" className="text-decoration-none">Features</a>
                <a href="#" className="text-decoration-none">Integrations</a>
                <a href="#" className="text-decoration-none">Pricing</a>
                <a href="#" className="text-decoration-none">Changelog</a>
                <a href="#" className="text-decoration-none">Status</a>
            </div>
            <div className="col-6 col-md-2 fcol">
                <h5>Resources</h5>
                <a href="#" className="text-decoration-none">Documentation</a>
                <a href="#" className="text-decoration-none">API Reference</a>
                <a href="#" className="text-decoration-none">Blog</a>
                <a href="#" className="text-decoration-none">Case Studies</a>
                <a href="#" className="text-decoration-none">Community</a>
            </div>
            <div className="col-6 col-md-2 fcol">
                <h5>Company</h5>
                <a href="#" className="text-decoration-none">About</a>
                <a href="#" className="text-decoration-none">Careers</a>
                <a href="#" className="text-decoration-none">Press</a>
                <a href="#" className="text-decoration-none">Privacy</a>
                <a href="#" className="text-decoration-none">Terms</a>
            </div>
            </div>
            <div
            className="d-flex align-items-center justify-content-between flex-wrap gap-3 pt-4"
            style={{ borderTop: "1px solid var(--bd)" }}
            >
            <p style={{ fontSize: ".8rem", color: "var(--tx3)", margin: 0 }}>
                � 2025 Instfy, Inc. All rights reserved by <br /> Distributed by{" "}
                <a target="_blank" className="text-primary fw-bold" href="#">
                Instfy
                </a>{" "}
            </p>
            <div className="d-flex gap-2">
                <a href="#" className="sico">
                <i className="fa-brands fa-x-twitter" />
                </a>
                <a href="#" className="sico">
                <i className="fa-brands fa-github" />
                </a>
                <a href="#" className="sico">
                <i className="fa-brands fa-linkedin-in" />
                </a>
                <a href="#" className="sico">
                <i className="fa-brands fa-discord" />
                </a>
            </div>
            </div>
        </div>
        </footer>

        </>
    );
}


export default footer;