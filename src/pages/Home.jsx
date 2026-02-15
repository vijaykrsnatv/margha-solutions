import { motion } from "framer-motion";

function Home() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            style={{ padding: "80px 40px" }}
        >
            <h1
                style={{
                    fontSize: "42px",
                    fontWeight: "600",
                    marginBottom: "20px",
                }}
            >
                Transforming Leadership. Enabling Growth.
            </h1>

            <p
                style={{
                    maxWidth: "800px",
                    lineHeight: "1.7",
                    marginBottom: "60px",
                }}
            >
                Margha Solutions partners with organizations to build sustainable
                leadership capability, commercial excellence, and digital learning
                ecosystems aligned to measurable business outcomes.
            </p>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "30px",
                }}
            >
                <div style={cardStyle}>
                    <h3>Leadership Excellence</h3>
                    <p>Structured programs from first-time managers to CXO level.</p>
                </div>

                <div style={cardStyle}>
                    <h3>Commercial Capability</h3>
                    <p>Scientific selling frameworks and performance enablement.</p>
                </div>

                <div style={cardStyle}>
                    <h3>Digital Transformation</h3>
                    <p>LMS, LXP, digital academies, and blended learning models.</p>
                </div>
            </div>
        </motion.div>
    );
}

const cardStyle = {
    padding: "30px",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

export default Home;
