import { motion } from "framer-motion";

function About() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            style={{ padding: "80px 60px" }}
        >
            <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
                About Margha Solutions
            </h1>

            <p style={{ maxWidth: "900px", lineHeight: "1.7" }}>
                Margha Solutions partners with organizations to design and deliver
                leadership capability, commercial excellence, and digital learning
                ecosystems aligned to measurable business outcomes.
            </p>
        </motion.div>
    );
}

export default About;
