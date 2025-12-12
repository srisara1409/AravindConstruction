import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Portfolio = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const base = process.env.PUBLIC_URL || "";

    // Portfolio projects data
    const projects = [
        {
            id: "project1",
            title: "Modern Residential Complex",
            description: "A state-of-the-art residential complex featuring contemporary architecture with sustainable building materials. This project includes 50 luxury apartments with modern amenities, green spaces, and energy-efficient systems.",
            location: "Downtown District",
            completionYear: "2023",
            area: "15,000 sq ft",
            folder: `${base}/assets/img/portfolio/project1`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project2",
            title: "Commercial Office Tower",
            description: "A 20-story commercial office building designed with cutting-edge technology and sustainable practices. Features include smart building systems, LEED certification, and flexible workspace solutions.",
            location: "Business District",
            completionYear: "2022",
            area: "45,000 sq ft",
            folder: `${base}/assets/img/portfolio/project2`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project3",
            title: "Luxury Villa Estate",
            description: "An exclusive luxury villa featuring premium finishes, smart home automation, and panoramic city views. The design incorporates modern aesthetics with traditional craftsmanship.",
            location: "Hills Estate",
            completionYear: "2023",
            area: "8,500 sq ft",
            folder: `${base}/assets/img/portfolio/project3`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project4",
            title: "Shopping Mall Complex",
            description: "A multi-level shopping and entertainment complex with over 200 retail spaces, food courts, and recreational facilities. Designed for optimal traffic flow and customer experience.",
            location: "City Center",
            completionYear: "2022",
            area: "120,000 sq ft",
            folder: `${base}/assets/img/portfolio/project4`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project5",
            title: "Educational Campus",
            description: "A comprehensive educational facility featuring modern classrooms, laboratories, library, and recreational areas. Built with focus on creating an inspiring learning environment.",
            location: "University District",
            completionYear: "2023",
            area: "75,000 sq ft",
            folder: `${base}/assets/img/portfolio/project1`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project6",
            title: "Healthcare Facility",
            description: "A state-of-the-art medical center with advanced healthcare infrastructure, patient-friendly design, and cutting-edge medical equipment integration.",
            location: "Medical District",
            completionYear: "2022",
            area: "35,000 sq ft",
            folder: `${base}/assets/img/portfolio/project2`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project7",
            title: "Industrial Warehouse",
            description: "A modern industrial facility designed for efficient logistics and storage operations. Features include automated systems, climate control, and optimized loading docks.",
            location: "Industrial Zone",
            completionYear: "2023",
            area: "200,000 sq ft",
            folder: `${base}/assets/img/portfolio/project3`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project8",
            title: "Resort & Spa Complex",
            description: "A luxury resort and spa complex featuring world-class amenities, beautiful landscapes, and premium hospitality infrastructure designed for ultimate relaxation.",
            location: "Coastal Area",
            completionYear: "2023",
            area: "95,000 sq ft",
            folder: `${base}/assets/img/portfolio/project4`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project9",
            title: "Mixed-Use Development",
            description: "A versatile mixed-use development combining residential, commercial, and office spaces in a single integrated complex with shared amenities and green spaces.",
            location: "Urban Center",
            completionYear: "2022",
            area: "180,000 sq ft",
            folder: `${base}/assets/img/portfolio/project1`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
        {
            id: "project10",
            title: "Sports & Recreation Center",
            description: "A comprehensive sports and recreation facility featuring multiple courts, fitness areas, swimming pools, and community spaces designed to promote active lifestyle.",
            location: "Community District",
            completionYear: "2023",
            area: "65,000 sq ft",
            folder: `${base}/assets/img/portfolio/project2`,
            banner: "house_Banner.jpg",
            slidePrefix: "house",
            count: 10,
        },
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % projects.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
    };

    const openProjectModal = (project) => {
        setSelectedProject(project);
    };

    const closeProjectModal = () => {
        setSelectedProject(null);
    };

    return (
        <section id="portfolio" className="portfolio section" style={{ position: 'relative', minHeight: '100vh' }}>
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
                <h2 style={{ color: 'white' }}>Portfolio</h2>
                <p style={{ color: 'white' }}>Our Featured Projects</p>
            </div>

            {/* Portfolio Carousel */}
            <div className="container" data-aos="fade-up" data-aos-delay="100" style={{ position: 'relative', zIndex: 2 }}>
                <div className="portfolio-carousel-container position-relative">
                    {/* Navigation Buttons */}
                    <button
                        className="carousel-nav-btn prev-btn position-absolute"
                        onClick={prevSlide}
                        aria-label="Previous project"
                    >
                        <i className="bi bi-chevron-left"></i>
                    </button>

                    <button
                        className="carousel-nav-btn next-btn position-absolute"
                        onClick={nextSlide}
                        aria-label="Next project"
                    >
                        <i className="bi bi-chevron-right"></i>
                    </button>

                    {/* Project Card */}
                    <div className="project-card-wrapper">
                        <div className="project-card shadow-lg rounded-4 overflow-hidden bg-white" style={{ border: '2px solid #d4af37' }}>
                            <div className="row g-0 h-100">
                                {/* Image Column */}
                                <div className="col-lg-6">
                                    <div className="project-image-container h-100 position-relative">
                                        <img
                                            src={`${projects[currentSlide].folder}/${projects[currentSlide].banner}`}
                                            alt={projects[currentSlide].title}
                                            className="project-image w-100 h-100"
                                            onClick={() => openProjectModal(projects[currentSlide])}
                                        />
                                        <div className="image-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                                            <button
                                                className="view-gallery-btn btn btn-light btn-lg"
                                                onClick={() => openProjectModal(projects[currentSlide])}
                                            >
                                                <i className="bi bi-images me-2"></i>
                                                View Gallery ({projects[currentSlide].count} photos)
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Description Column */}
                                <div className="col-lg-6">
                                    <div className="project-content p-4 p-lg-5 h-100 d-flex flex-column justify-content-center">
                                        <div className="project-number text-muted mb-2">
                                            Project {currentSlide + 1} of {projects.length}
                                        </div>
                                        <h3 className="project-title mb-3">{projects[currentSlide].title}</h3>
                                        <p className="project-description text-muted mb-4">
                                            {projects[currentSlide].description}
                                        </p>

                                        <div className="project-details">
                                            <div className="detail-item d-flex align-items-center mb-2">
                                                <i className="bi bi-geo-alt text-primary me-2"></i>
                                                <span><strong>Location:</strong> {projects[currentSlide].location}</span>
                                            </div>
                                            <div className="detail-item d-flex align-items-center mb-2">
                                                <i className="bi bi-calendar text-primary me-2"></i>
                                                <span><strong>Completed:</strong> {projects[currentSlide].completionYear}</span>
                                            </div>
                                            <div className="detail-item d-flex align-items-center mb-4">
                                                <i className="bi bi-rulers text-primary me-2"></i>
                                                <span><strong>Area:</strong> {projects[currentSlide].area}</span>
                                            </div>
                                        </div>

                                        <button
                                            className="btn btn-primary btn-lg"
                                            onClick={() => openProjectModal(projects[currentSlide])}
                                        >
                                            <i className="bi bi-eye me-2"></i>
                                            View Project Gallery
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Carousel Indicators */}
                    <div className="carousel-indicators-custom d-flex justify-content-center mt-4">
                        {projects.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => setCurrentSlide(index)}
                                aria-label={`Go to project ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Project Gallery Modal */}
            {selectedProject && (
                <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
                    <div className="modal-dialog modal-xl modal-dialog-centered">
                        <div className="modal-content bg-dark">
                            <div className="modal-header border-0">
                                <h5 className="modal-title text-white">
                                    {selectedProject.title} — Gallery
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={closeProjectModal}
                                    aria-label="Close"
                                />
                            </div>
                            <div className="modal-body p-0">
                                <div id={`carousel-${selectedProject.id}`} className="carousel slide" data-bs-ride="carousel">
                                    {/* Carousel Indicators */}
                                    <div className="carousel-indicators">
                                        {Array.from({ length: selectedProject.count }).map((_, i) => (
                                            <button
                                                key={i}
                                                type="button"
                                                data-bs-target={`#carousel-${selectedProject.id}`}
                                                data-bs-slide-to={i}
                                                className={i === 0 ? "active" : ""}
                                                aria-current={i === 0 ? "true" : "false"}
                                                aria-label={`Slide ${i + 1}`}
                                            />
                                        ))}
                                    </div>

                                    {/* Carousel Items */}
                                    <div className="carousel-inner">
                                        {Array.from({ length: selectedProject.count }).map((_, i) => {
                                            const imageNumber = i + 1;
                                            const imageSrc = `${selectedProject.folder}/${selectedProject.slidePrefix}${imageNumber}.jpg`;
                                            return (
                                                <div
                                                    key={i}
                                                    className={`carousel-item ${i === 0 ? "active" : ""}`}
                                                >
                                                    <img
                                                        src={imageSrc}
                                                        className="d-block w-100"
                                                        alt={`${selectedProject.title} ${imageNumber}`}
                                                        style={{ objectFit: "cover", maxHeight: "70vh" }}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Carousel Controls */}
                                    <button
                                        className="carousel-control-prev"
                                        type="button"
                                        data-bs-target={`#carousel-${selectedProject.id}`}
                                        data-bs-slide="prev"
                                    >
                                        <span className="carousel-control-prev-icon" aria-hidden="true" />
                                        <span className="visually-hidden">Previous</span>
                                    </button>
                                    <button
                                        className="carousel-control-next"
                                        type="button"
                                        data-bs-target={`#carousel-${selectedProject.id}`}
                                        data-bs-slide="next"
                                    >
                                        <span className="carousel-control-next-icon" aria-hidden="true" />
                                        <span className="visually-hidden">Next</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Custom Styles */}
            <style jsx>{`
                .portfolio-carousel-container {
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .project-card {
                    min-height: 500px;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .project-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
                }

                .project-image-container {
                    min-height: 400px;
                    cursor: pointer;
                }

                .project-image {
                    object-fit: cover;
                    transition: transform 0.3s ease;
                }

                .image-overlay {
                    background: rgba(0, 0, 0, 0.4);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .project-image-container:hover .image-overlay {
                    opacity: 1;
                }

                .project-image-container:hover .project-image {
                    transform: scale(1.05);
                }

                .view-gallery-btn {
                    transform: translateY(20px);
                    transition: transform 0.3s ease;
                }

                .image-overlay:hover .view-gallery-btn {
                    transform: translateY(0);
                }

                .carousel-nav-btn {
                    top: 50%;
                    transform: translateY(-50%);
                    width: 50px;
                    height: 50px;
                    border: none;
                    border-radius: 50%;
                    background: #8b1538;
                    color: white;
                    font-size: 1.2rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    z-index: 10;
                }

                .carousel-nav-btn:hover {
                    background: #6b1028;
                    transform: translateY(-50%) scale(1.1);
                }

                .prev-btn {
                    left: -25px;
                }

                .next-btn {
                    right: -25px;
                }

                .carousel-indicators-custom {
                    gap: 10px;
                }

                .indicator-dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    border: none;
                    background: #dee2e6;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .indicator-dot.active {
                    background: #8b1358;
                    transform: scale(1.2);
                }

                .indicator-dot:hover {
                    background: #6c757d;
                }

                .project-content {
                    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
                }

                .project-title {
                    color: #2c3e50;
                    font-weight: 600;
                }

                .project-number {
                    font-size: 0.9rem;
                    font-weight: 500;
                }

                .detail-item {
                    font-size: 0.95rem;
                }

                .btn-primary {
                    background: linear-gradient(135deg, #8b1538 0%, #6b1028 100%);
                    border: none;
                    transition: all 0.3s ease;
                }

                .btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(139, 21, 56, 0.3);
                }

                @media (max-width: 991.98px) {
                    .project-image-container {
                        min-height: 300px;
                    }
                    
                    .carousel-nav-btn {
                        display: none;
                    }
                    
                    .prev-btn, .next-btn {
                        position: relative;
                        left: auto;
                        right: auto;
                        display: inline-block;
                        margin: 10px 5px;
                    }
                }
            `}</style>
        </section>
    );
};

export default Portfolio;

