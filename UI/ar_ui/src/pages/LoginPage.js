import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import logoImage from "../Asset/BusinessCard.png";

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: false
    });
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        // Initialize AOS for animations
        AOS.init({ duration: 1000 });
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear error message when user starts typing
        if (errorMessage) setErrorMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        // Basic validation
        if (!formData.email || !formData.password) {
            setErrorMessage("Please fill in all required fields.");
            setIsLoading(false);
            return;
        }

        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            setErrorMessage("Please enter a valid email address.");
            setIsLoading(false);
            return;
        }

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // For demo purposes - replace with actual authentication logic
            if (formData.email === "admin@arconstruction.com" && formData.password === "password123") {
                setSuccessMessage("Login successful! Welcome back.");
                // Redirect or update app state here
            } else {
                setErrorMessage("Invalid email or password. Please try again.");
            }
        } catch (error) {
            setErrorMessage("An error occurred. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-page">
            {/* Simple Header for Login Page */}
            <header className="login-header py-3 bg-white shadow-sm">
                <div className="container d-flex justify-content-between align-items-center">
                    <Link to="/" className="logo d-flex align-items-center text-decoration-none">
                        <img 
                            src={logoImage} 
                            alt="AR Construction Logo" 
                            style={{
                                height: "50px",
                                width: "auto",
                                objectFit: "contain"
                            }} 
                        />
                    </Link>
                    <Link to="/" className="btn btn-outline-primary">
                        <i className="bi bi-arrow-left me-2"></i>
                        Back to Home
                    </Link>
                </div>
            </header>

            {/* Login Section */}
            <section className="login-section min-vh-100 d-flex align-items-center bg-light">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-5 col-md-7">
                            <div className="login-container bg-white p-5 rounded-4 shadow" data-aos="fade-up">
                                {/* Login Header */}
                                <div className="text-center mb-4">
                                    <div className="mb-3">
                                        <i className="bi bi-person-circle" style={{fontSize: '3rem', color: '#007bff'}}></i>
                                    </div>
                                    <h2 className="mb-2">Welcome Back</h2>
                                    <p className="text-muted">Sign in to your AR Construction account</p>
                                </div>

                                {/* Login Form */}
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label fw-semibold">
                                            <i className="bi bi-envelope me-2"></i>Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            className="form-control form-control-lg"
                                            placeholder="Enter your email address"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    
                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label fw-semibold">
                                            <i className="bi bi-lock me-2"></i>Password
                                        </label>
                                        <input
                                            type="password"
                                            id="password"
                                            name="password"
                                            className="form-control form-control-lg"
                                            placeholder="Enter your password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div className="form-check">
                                                <input
                                                    type="checkbox"
                                                    id="rememberMe"
                                                    name="rememberMe"
                                                    className="form-check-input"
                                                    checked={formData.rememberMe}
                                                    onChange={handleInputChange}
                                                />
                                                <label className="form-check-label" htmlFor="rememberMe">
                                                    Remember me
                                                </label>
                                            </div>
                                            <a href="#forgot-password" className="text-decoration-none small">
                                                Forgot password?
                                            </a>
                                        </div>
                                    </div>

                                    {/* Messages */}
                                    {isLoading && (
                                        <div className="alert alert-info d-flex align-items-center mb-3">
                                            <i className="bi bi-arrow-clockwise spin me-2"></i>
                                            Signing in...
                                        </div>
                                    )}
                                    
                                    {errorMessage && (
                                        <div className="alert alert-danger d-flex align-items-center mb-3">
                                            <i className="bi bi-exclamation-triangle me-2"></i>
                                            {errorMessage}
                                        </div>
                                    )}
                                    
                                    {successMessage && (
                                        <div className="alert alert-success d-flex align-items-center mb-3">
                                            <i className="bi bi-check-circle me-2"></i>
                                            {successMessage}
                                        </div>
                                    )}

                                    <button 
                                        type="submit" 
                                        className="btn btn-primary btn-lg w-100 mb-4"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <i className="bi bi-arrow-clockwise spin me-2"></i>
                                                Signing In...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                                Sign In
                                            </>
                                        )}
                                    </button>

                                    <div className="text-center">
                                        <div className="border-top pt-3">
                                            <p className="mb-0 text-muted">
                                                Don't have an account? 
                                                <a href="#register" className="text-decoration-none ms-1">
                                                    Sign up here
                                                </a>
                                            </p>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
                .spin {
                    animation: spin 1s linear infinite;
                }
                
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                .login-page {
                    min-height: 100vh;
                }
                
                .login-section {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                }
                
                .login-container {
                    border: 1px solid rgba(0, 0, 0, 0.1);
                }
                
                .form-control:focus {
                    border-color: #007bff;
                    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
                }
                
                .btn-primary {
                    background-color: #007bff;
                    border-color: #007bff;
                    font-weight: 600;
                    transition: all 0.3s ease;
                }
                
                .btn-primary:hover {
                    background-color: #0056b3;
                    border-color: #0056b3;
                    transform: translateY(-1px);
                }
                
                .btn-primary:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                    transform: none;
                }
                
                .btn-outline-primary {
                    color: #007bff;
                    border-color: #007bff;
                }
                
                .btn-outline-primary:hover {
                    background-color: #007bff;
                    border-color: #007bff;
                    color: white;
                }
            `}</style>
        </div>
    );
};

export default LoginPage;
