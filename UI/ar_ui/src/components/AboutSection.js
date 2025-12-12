import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image from '../Asset/img/cytonn-photography-n95VMLxqM2I-unsplash.jpg'; // Adjust the path as necessary

const AboutSection = () => {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    return (
        <section 
            id="about" 
            className="about section"
            style={{
                position: 'relative'
            }}
        >
            {/* Background Image with 20% Opacity */}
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
            <div
                className="container section-title"
                data-aos="fade-up"
                style={{ position: 'relative', zIndex: 2 }}
            >
                <h2 style={{ color: 'white' }}>About Us</h2>
                <p style={{ color: '#d4af37' }}>Building Excellence in Every Detail</p>
            </div>

       
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
    <div className="row align-items-stretch gx-5"style={{ background: "transparent" ,borderRadius: "1rem" }}>
        {/* Left Column */}
        <div
            className="col-lg-6 content"
            data-aos="fade-up"
            data-aos-delay="100"
            style={{
                padding: "2rem",
                // background: "#f8f9fa", // Optional background color for left column
                borderRadius: "1rem",
                // boxShadow: "0 2px 16px rgba(0,0,0,0.03)"
            }}
        >
            <p style={{
                marginBottom: "2rem",
                borderRadius: "0.5rem",
                padding: "1rem",
                overflow: "hidden",
                wordBreak: "break-word",
                background: "transparent",
                color: "white",
                textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)"
            }}>
                We are a dedicated team delivering quality in construction, interior design, and woodwork. Our focus is on safety, creativity, and lasting value for every project.
            </p>
            <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                <li style={{
                    marginBottom: "1.5rem",
                    borderRadius: "0.5rem",
                    padding: "1rem",
                    overflow: "hidden",
                    wordBreak: "break-word",
                    background: "transparent"
                }}>
                    <i className="bi bi-arrow-right-circle" style={{ color: "#d4af37", marginRight: "0.5rem", fontSize: "1.2em" }}></i>
                    <span style={{ margin: 0, display: "block", wordBreak: "break-word", color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)" }}>
                        From homes to commercial spaces, we ensure strong structures and reliable project delivery.
                    </span>
                </li>
                <li style={{
                    marginBottom: "1.5rem",
                    borderRadius: "0.5rem",
                    padding: "1rem",
                    overflow: "hidden",
                    wordBreak: "break-word",
                    background: "transparent"
                }}>
                    <i className="bi bi-arrow-right-circle" style={{ color: "#d4af37", marginRight: "0.5rem", fontSize: "1.2em" }}></i>
                    <span style={{ margin: 0, wordBreak: "break-word", color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)" }}>
                        Our designers create beautiful, functional interiors tailored to your needs and style.
                    </span>
                </li>
                <li style={{
                    marginBottom: "1.5rem",
                    borderRadius: "0.5rem",
                    padding: "1rem",
                    overflow: "hidden",
                    wordBreak: "break-word",
                    background: "transparent"
                }}>
                    <i className="bi bi-arrow-right-circle" style={{ color: "#d4af37", marginRight: "0.5rem", fontSize: "1.2em" }}></i>
                    <span style={{ margin: 0, color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)" }}>
                        We craft custom woodwork, from elegant furniture to detailed finishes, adding warmth and character.
                    </span>
                </li>
            </ul>
        </div>

        {/* Right Column */}
        <div
            className="col-lg-6"
            data-aos="fade-up"
            data-aos-delay="200"
        >
            <div style={{
                background: "transparent",
                borderRadius: "1rem",
                height: "100%", // Matches the height of the left column
                width: "100%",
                overflow: "hidden",
                display: "flex",
                justifyContent: "center",
                alignItems: "center", // Centers the image
                border: "2px solid #d4af37"
            }}>
                <img
                    src= "/assets/img/aboutsection/luxuryicon2.jpg"
                    alt="About"
                    style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "1rem",
                        objectFit: "cover",
                        display: "block",
                        opacity: "0.8"
                    }}
                />
            </div>
        </div>
    </div>
</div>
        </section>
    );
};

export default AboutSection;