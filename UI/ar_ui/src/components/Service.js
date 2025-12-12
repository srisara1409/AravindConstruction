import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Draft from "../Asset/img/reshot-icon-build-planning-Z7DAEGBLUR.svg"; // Adjust the path as necessary

const ServicesSection = () => {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    return (
        <section id="services" className="services section" style={{ position: 'relative', minHeight: '100vh' }}>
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
                <h2 style={{ color: 'white' }}>Services</h2>
                <p style={{ color: 'white' }}>What we do offer</p>
            </div>
            {/* End Section Title */}

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div className="row g-4">
                    {/* First Row */}
                    {/* Service Item 1 - Mobile Apps */}
                    <div className="col-lg-4 col-md-6 col-sm-12" data-aos="fade-up" data-aos-delay="100">
                        <div className="service-card" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '2.5rem 2rem',
                            height: '250px',
                            display: 'flex',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer',
                            border: '2px solid #d4af37'
                        }}>
                            <div className="d-flex align-items-center w-100">
                                <img 
                                    src="./assets/img/servicesection/turnKey.png" 
                                    alt="Residential Construction" 
                                    style={{ width: '100px', height: '100px', marginRight: '1.5rem', flexShrink: 0, border: '2px solid #d4af37', borderRadius: '21px' }} 
                                />
                                <h4 style={{ 
                                    color: '#2c3e50', 
                                    fontSize: '1.4rem', 
                                    fontWeight: '600', 
                                    margin: 0,
                                    lineHeight: '1.3'
                                }}>
                                    Turnkey Projects
                                </h4>
                            </div>
                        </div>
                    </div>

                    {/* Service Item 2 - Digital Products & Engineering */}
                    <div className="col-lg-4 col-md-6 col-sm-12" data-aos="fade-up" data-aos-delay="200">
                        <div className="service-card" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '2.5rem 2rem',
                            height: '250px',
                            display: 'flex',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer',
                            border: '2px solid #d4af37'
                        }}>
                            <div className="d-flex align-items-center w-100">
                                <img 
                                    src="./assets/img/servicesection/CommercialContract.png" 
                                    alt="Commercial Building" 
                                    style={{ width: '100px', height: '100px', marginRight: '1.5rem', flexShrink: 0, border: '2px solid #d4af37', borderRadius: '21px' }} 
                                />
                                <h4 style={{ 
                                    color: '#2c3e50', 
                                    fontSize: '1.4rem', 
                                    fontWeight: '600', 
                                    margin: 0,
                                    lineHeight: '1.3'
                                }}>
                                    Commercial Contracting
                                </h4>
                            </div>
                        </div>
                    </div>

                    {/* Service Item 3 - Construction */}
                    <div className="col-lg-4 col-md-6 col-sm-12" data-aos="fade-up" data-aos-delay="300">
                        <div className="service-card" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '2.5rem 2rem',
                            height: '250px',
                            display: 'flex',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer',
                            border: '2px solid #d4af37'
                        }}>
                            <div className="d-flex align-items-center w-100">
                                <img 
                                    src="./assets/img/servicesection/ResidentialInterior.png" 
                                    alt="Renovation & Remodeling" 
                                    style={{ width: '100px', height: '100px', marginRight: '1.5rem', flexShrink: 0, border: '2px solid #d4af37', borderRadius: '21px' }} 
                                />
                                <h4 style={{ 
                                    color: '#2c3e50', 
                                    fontSize: '1.4rem', 
                                    fontWeight: '600', 
                                    margin: 0,
                                    lineHeight: '1.3'
                                }}>
                                    Residential Interiors
                                </h4>
                            </div>
                        </div>
                    </div>

                    {/* Second Row */}
                    {/* Service Item 4 - Web & eCommerce */}
                    <div className="col-lg-4 col-md-6 col-sm-12" data-aos="fade-up" data-aos-delay="400">
                        <div className="service-card" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '2.5rem 2rem',
                            height: '250px',
                            display: 'flex',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer',
                            border: '2px solid #d4af37'
                        }}>
                            <div className="d-flex align-items-center w-100">
                                <img 
                                    src="./assets/img/servicesection/Commercialinteriors.png" 
                                    alt="Interior Design" 
                                    style={{ width: '100px', height: '100px', marginRight: '1.5rem', flexShrink: 0, border: '2px solid #d4af37', borderRadius: '21px' }} 
                                />
                                <h4 style={{ 
                                    color: '#2c3e50', 
                                    fontSize: '1.4rem', 
                                    fontWeight: '600', 
                                    margin: 0,
                                    lineHeight: '1.3'
                                }}>
                                    Commercial Interiors
                                </h4>
                            </div>
                        </div>
                    </div>

                    {/* Service Item 5 - Virtual & Augmented Reality */}
                    <div className="col-lg-4 col-md-6 col-sm-12" data-aos="fade-up" data-aos-delay="500">
                        <div className="service-card" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '2.5rem 2rem',
                            height: '250px',
                            display: 'flex',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer',
                            border: '2px solid #d4af37'
                        }}>
                            <div className="d-flex align-items-center w-100">
                                <img 
                                    src="./assets/img/servicesection/elevationWork.png" 
                                    alt="Project Management" 
                                    style={{ width: '100px', height: '100px', marginRight: '1.5rem', flexShrink: 0, border: '2px solid #d4af37', borderRadius: '21px' }} 
                                />
                                <h4 style={{ 
                                    color: '#2c3e50', 
                                    fontSize: '1.4rem', 
                                    fontWeight: '600', 
                                    margin: 0,
                                    lineHeight: '1.3'
                                }}>
                                   Elevation Works
                                </h4>
                            </div>
                        </div>
                    </div>

                    {/* Service Item 6 - Interior Design */}
                    <div className="col-lg-4 col-md-6 col-sm-12" data-aos="fade-up" data-aos-delay="600">
                        <div className="service-card" style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '15px',
                            padding: '2.5rem 2rem',
                            height: '250px',
                            display: 'flex',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer',
                            border: '2px solid #d4af37'
                        }}>
                            <div className="d-flex align-items-center w-100">
                                <img 
                                    src="./assets/img/servicesection/propertyDevelopers.png" 
                                    alt="Architectural Design" 
                                    style={{ width: '100px', height: '100px', marginRight: '1.5rem', flexShrink: 0, border: '2px solid #d4af37', borderRadius: '21px' }} 
                                />
                                <h4 style={{ 
                                    color: '#2c3e50', 
                                    fontSize: '1.4rem', 
                                    fontWeight: '600', 
                                    margin: 0,
                                    lineHeight: '1.3'
                                }}>
                                    Property Developers
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default ServicesSection;