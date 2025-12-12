import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Login = () => {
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
        <section id="login" className="contact section">
            {/* Section Title */}
            <div className="container section-title" data-aos="fade-up">
                <h2>Login</h2>
                <p>Access Your Account</p>
            </div>
            {/* End Section Title */}

            <div className="container" data-aos="fade" data-aos-delay="100">
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8">
                        <div className="login-container" data-aos="fade-up" data-aos-delay="200">
                            {/* Login Info */}
                            <div className="text-center mb-4">
                                <div className="info-item d-flex justify-content-center align-items-center mb-3">
                                    <i className="bi bi-person-circle flex-shrink-0 me-3" style={{fontSize: '2rem', color: '#007bff'}}></i>
                                    <div>
                                        <h3 className="mb-1">Welcome Back</h3>
                                        <p className="mb-0 text-muted">Sign in to your AR Construction account</p>
                                    </div>
                                </div>
                            </div>

                            {/* Login Form */}
                            <form
                                onSubmit={handleSubmit}
                                className="php-email-form"
                                data-aos="fade-up"
                                data-aos-delay="300"
                            >
                                <div className="row gy-4">
                                    <div className="col-12">
                                        <div className="form-group">
                                            <label htmlFor="email" className="form-label">
                                                <i className="bi bi-envelope me-2"></i>Email Address
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                className="form-control"
                                                placeholder="Enter your email address"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="col-12">
                                        <div className="form-group">
                                            <label htmlFor="password" className="form-label">
                                                <i className="bi bi-lock me-2"></i>Password
                                            </label>
                                            <input
                                                type="password"
                                                id="password"
                                                name="password"
                                                className="form-control"
                                                placeholder="Enter your password"
                                                value={formData.password}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="col-12">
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
                                            <a href="#forgot-password" className="text-decoration-none">
                                                Forgot password?
                                            </a>
                                        </div>
                                    </div>

                                    <div className="col-12 text-center">
                                        {isLoading && (
                                            <div className="loading mb-3">
                                                <i className="bi bi-arrow-clockwise spin me-2"></i>
                                                Signing in...
                                            </div>
                                        )}
                                        
                                        {errorMessage && (
                                            <div className="error-message mb-3" style={{color: '#dc3545'}}>
                                                <i className="bi bi-exclamation-triangle me-2"></i>
                                                {errorMessage}
                                            </div>
                                        )}
                                        
                                        {successMessage && (
                                            <div className="sent-message mb-3" style={{color: '#28a745'}}>
                                                <i className="bi bi-check-circle me-2"></i>
                                                {successMessage}
                                            </div>
                                        )}

                                        <button 
                                            type="submit" 
                                            className="btn btn-primary w-100"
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
                                    </div>

                                    <div className="col-12 text-center mt-4">
                                        <div className="border-top pt-3">
                                            <p className="mb-0 text-muted">
                                                Don't have an account? 
                                                <a href="#register" className="text-decoration-none ms-1">
                                                    Sign up here
                                                </a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </form>
                            {/* End Login Form */}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .spin {
                    animation: spin 1s linear infinite;
                }
                
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                .login-container {
                    background: #fff;
                    padding: 2rem;
                    border-radius: 10px;
                    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
                }
                
                .form-label {
                    font-weight: 600;
                    margin-bottom: 0.5rem;
                    color: #333;
                }
                
                .form-control:focus {
                    border-color: #007bff;
                    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
                }
                
                .btn-primary {
                    background-color: #007bff;
                    border-color: #007bff;
                    padding: 0.75rem 1.5rem;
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
                }
            `}</style>
        </section>
    );
};

export default Login;