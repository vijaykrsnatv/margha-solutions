
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Candidates.css';

function Candidates() {
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        resume: null,
        coverLetter: null
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            setFormData(prev => ({
                ...prev,
                [name]: files[0]
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Application Submitted:', formData);
        alert(`Thank you, ${formData.fullName}! Your application has been received.`);
        // Reset form
        setFormData({
            fullName: '',
            phoneNumber: '',
            resume: null,
            coverLetter: null
        });
    };

    return (
        <motion.div
            className="candidates-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="candidates-header">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    Join Our Ecosystem
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    We are always looking for exceptional talent to shape the future.
                    Submit your application below.
                </motion.p>
            </div>

            <motion.div
                className="application-form-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
            >
                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="fullName">Full Name</label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                className="form-input"
                                placeholder="Vijay Krsna"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
                            <input
                                type="tel"
                                id="phoneNumber"
                                name="phoneNumber"
                                className="form-input"
                                placeholder="+1 (555) 000-0000"
                                value={formData.phoneNumber}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Resume / CV</label>
                        <div className="file-upload-box">
                            <input
                                type="file"
                                name="resume"
                                id="resume"
                                className="file-input-hidden"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileChange}
                                required
                            />
                            <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>📄</span>
                            <strong>
                                {formData.resume ? formData.resume.name : 'Upload Resume'}
                            </strong>
                            {!formData.resume && <p className="file-upload-text">Drag & drop or browse (PDF, DOC)</p>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Cover Letter</label>
                        <div className="file-upload-box">
                            <input
                                type="file"
                                name="coverLetter"
                                id="coverLetter"
                                className="file-input-hidden"
                                accept=".pdf,.doc,.docx,.txt"
                                onChange={handleFileChange}
                            />
                            <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>📝</span>
                            <strong>
                                {formData.coverLetter ? formData.coverLetter.name : 'Upload Cover Letter'}
                            </strong>
                            {!formData.coverLetter && <p className="file-upload-text">Drag & drop or browse (Optional)</p>}
                        </div>
                    </div>

                    <button type="submit" className="submit-btn">
                        Submit Application
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
}

export default Candidates;
