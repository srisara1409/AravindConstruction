import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Contact = () => {
    useEffect(() => {
        // Initialize AOS for animations
        AOS.init({ duration: 1000 });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Your message has been sent. Thank you!");
    };

    return (
        <section id="contact" className="contact section" style={{ position: 'relative', minHeight: '100vh' }}>
            {/* Background Image */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: 'url("./assets/img/herosection/luxurious_1.jpeg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: 'fixed',
                opacity: 1,
                zIndex: 0
            }}></div>

            {/* Section Title */}
            <div className="container section-title" data-aos="fade-up" style={{ position: 'relative', zIndex: 2 }}>
                <h2 style={{ color: 'white' }}>Contact</h2>
                <p style={{ color: 'white' }}>Contact Us</p>
            </div>
            {/* End Section Title */}

            <div className="container" data-aos="fade" data-aos-delay="100" style={{ position: 'relative', zIndex: 2 }}>
                <div className="row gy-4">
                    {/* Contact Info */}
                    <div className="col-lg-6">
                        <div className="contact-info-card" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '2rem',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            height: '100%',
                            border: '2px solid #d4af37'
                        }}>
                            <h3 style={{ color: '#2c3e50', marginBottom: '2rem', fontSize: '1.8rem', fontWeight: '600' }}>Get In Touch</h3>
                            
                            <div className="info-item d-flex mb-4" data-aos="fade-up" data-aos-delay="200">
                                <i className="bi bi-geo-alt flex-shrink-0" style={{ color: '#d4af37', fontSize: '1.5rem', marginRight: '1rem', marginTop: '0.2rem' }}></i>
                                <div>
                                    <h4 style={{ color: '#2c3e50', fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>Address</h4>
                                    <p style={{ color: '#6c757d', margin: 0 }}>123 Construction Ave, Building District, New York, NY 10001</p>
                                </div>
                            </div>
                            
                            <div className="info-item d-flex mb-4" data-aos="fade-up" data-aos-delay="300">
                                <i className="bi bi-telephone flex-shrink-0" style={{ color: '#d4af37', fontSize: '1.5rem', marginRight: '1rem', marginTop: '0.2rem' }}></i>
                                <div>
                                    <h4 style={{ color: '#2c3e50', fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>Call Us</h4>
                                    <p style={{ color: '#6c757d', margin: 0 }}>+1 (555) 123-4567</p>
                                </div>
                            </div>
                            
                            <div className="info-item d-flex mb-4" data-aos="fade-up" data-aos-delay="400">
                                <i className="bi bi-envelope flex-shrink-0" style={{ color: '#d4af37', fontSize: '1.5rem', marginRight: '1rem', marginTop: '0.2rem' }}></i>
                                <div>
                                    <h4 style={{ color: '#2c3e50', fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>Email Us</h4>
                                    <p style={{ color: '#6c757d', margin: 0 }}>info@arconstruction.com</p>
                                </div>
                            </div>

                            <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="500">
                                <i className="bi bi-clock flex-shrink-0" style={{ color: '#d4af37', fontSize: '1.5rem', marginRight: '1rem', marginTop: '0.2rem' }}></i>
                                <div>
                                    <h4 style={{ color: '#2c3e50', fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>Business Hours</h4>
                                    <p style={{ color: '#6c757d', margin: 0 }}>Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 4:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* End Contact Info */}

                    {/* Google Map */}
                    <div className="col-lg-6">
                        <div className="map-container" data-aos="fade-up" data-aos-delay="200" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '1rem',
                            height: '100%',
                            minHeight: '400px',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            border: '2px solid #d4af37'
                        }}>
                            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '600', textAlign: 'center' }}>Find Us Here</h3>
                            <div style={{ 
                                width: '100%', 
                                height: 'calc(100% - 60px)',
                                minHeight: '320px',
                                borderRadius: '10px',
                                overflow: 'hidden',
                                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
                            }}>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459418!3d40.74844097932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1635959663158!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, borderRadius: '10px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="AR Construction Location"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                    {/* End Google Map */}

                    {/* Contact Form */}
                    {/* <div className="col-lg-8">
                        <form
                            onSubmit={handleSubmit}
                            className="php-email-form"
                            data-aos="fade-up"
                            data-aos-delay="200"
                        >
                            <div className="row gy-4">
                                <div className="col-md-6">
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Your Name"
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        placeholder="Your Email"
                                        required
                                    />
                                </div>
                                <div className="col-md-12">
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="subject"
                                        placeholder="Subject"
                                        required
                                    />
                                </div>
                                <div className="col-md-12">
                                    <textarea
                                        className="form-control"
                                        name="message"
                                        rows="6"
                                        placeholder="Message"
                                        required
                                    ></textarea>
                                </div>
                                <div className="col-md-12 text-center">
                                    <div className="loading">Loading</div>
                                    <div className="error-message"></div>
                                    <div className="sent-message">Your message has been sent. Thank you!</div>
                                    <button type="submit">Send Message</button>
                                </div>
                            </div>
                        </form>
                    </div> */}
                    {/* End Contact Form */}
                </div>
            </div>
        </section>
    );
};

export default Contact;