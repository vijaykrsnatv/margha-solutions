function Contact() {
    return (
        <div style={{ padding: "80px 0", maxWidth: "800px" }}>
            <h1
                style={{
                    fontSize: "40px",
                    fontWeight: "600",
                    marginBottom: "40px",
                }}
            >
                Contact Us
            </h1>

            <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <input
                    type="text"
                    placeholder="Full Name"
                    style={inputStyle}
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    style={inputStyle}
                />

                <input
                    type="text"
                    placeholder="Company Name"
                    style={inputStyle}
                />
                <input
                    type="tel"
                    placeholder="Phone Number"
                    style={inputStyle}
                />

                <textarea
                    placeholder="Your Message"
                    rows="5"
                    style={inputStyle}
                />

                <button
                    type="submit"
                    style={{
                        padding: "12px",
                        backgroundColor: "#38bdf8",
                        border: "none",
                        color: "white",
                        fontWeight: "600",
                        cursor: "pointer",
                    }}
                >
                    Submit Inquiry
                </button>
            </form>
        </div>
    );
}

const inputStyle = {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "16px",
};

export default Contact;
