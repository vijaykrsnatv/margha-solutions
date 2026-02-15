import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const inputStyle = {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "14px",
    width: "100%",
};

function Services() {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const type = params.get("type");

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            style={{ padding: "80px 40px" }}
        >
            {type === "corporate" && (
                <div>
                    <h1>Corporate Services</h1>

                    <h3 style={{ marginTop: "30px" }}>1. Leadership Development</h3>
                    <ul>
                        <li>First-time Manager to CXO programs</li>
                        <li>Values-based & ethical leadership</li>
                        <li>Future-ready leadership pipelines</li>
                    </ul>

                    <h3 style={{ marginTop: "30px" }}>2. Sales & Commercial Capability</h3>
                    <ul>
                        <li>Sales excellence frameworks</li>
                        <li>Manager-as-Coach programs</li>
                        <li>Scientific selling & performance enablement</li>
                    </ul>

                    <h3 style={{ marginTop: "30px" }}>
                        3. Learning Strategy & Digital Transformation
                    </h3>
                    <ul>
                        <li>LMS / LXP design & rollout</li>
                        <li>Digital academies</li>
                        <li>Blended & experiential learning models</li>
                    </ul>

                    <h3 style={{ marginTop: "30px" }}>
                        4. Change Management & Culture
                    </h3>
                    <ul>
                        <li>Large-scale transformation initiatives</li>
                        <li>Capability diagnostics</li>
                        <li>Behaviour & mindset change programs</li>
                    </ul>
                </div>
            )}

            {type === "candidates" && (
                <div style={{ maxWidth: "900px" }}>
                    <h1>Candidate Application</h1>

                    <form
                        style={{
                            marginTop: "40px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                        }}
                    >
                        <div style={{ display: "flex", gap: "20px" }}>
                            <input type="text" placeholder="First Name" style={inputStyle} />
                            <input type="text" placeholder="Last Name" style={inputStyle} />
                        </div>

                        <div style={{ display: "flex", gap: "20px" }}>
                            <input type="email" placeholder="Email Address" style={inputStyle} />
                            <input type="tel" placeholder="Phone Number" style={inputStyle} />
                        </div>

                        <div style={{ display: "flex", gap: "20px" }}>
                            <input type="text" placeholder="Applied Position" style={inputStyle} />
                            <input type="date" style={inputStyle} />
                        </div>

                        <textarea placeholder="Cover Letter" rows="5" style={inputStyle} />

                        <div>
                            <label style={{ fontWeight: "500" }}>Upload Resume *</label>
                            <input type="file" style={{ marginTop: "10px" }} />
                        </div>

                        <button
                            type="submit"
                            style={{
                                padding: "12px",
                                backgroundColor: "#38bdf8",
                                border: "none",
                                color: "white",
                                fontWeight: "600",
                                cursor: "pointer",
                                marginTop: "20px",
                            }}
                        >
                            Submit Application
                        </button>
                    </form>
                </div>
            )}

            {!type && (
                <div>
                    <h1>Our Services</h1>
                    <p style={{ marginTop: "20px" }}>
                        Please select Corporate or Candidates from the navigation menu.
                    </p>
                </div>
            )}
        </motion.div>
    );
}

export default Services;
