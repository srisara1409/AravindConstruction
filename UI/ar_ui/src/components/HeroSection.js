import React, { useEffect } from "react";

const HeroSection = () => {
    useEffect(() => {
        // Wait for Bootstrap to load and initialize carousel
        const initCarousel = () => {
            const carouselElement = document.getElementById('hero-carousel');
            if (carouselElement) {
                // Remove any existing carousel instance
                const existingCarousel = window.bootstrap?.Carousel.getInstance(carouselElement);
                if (existingCarousel) {
                    existingCarousel.dispose();
                }
                
                // Initialize new carousel instance
                if (window.bootstrap) {
                    new window.bootstrap.Carousel(carouselElement, {
                        interval: 5000,
                        ride: 'carousel',
                        wrap: true,
                        keyboard: true,
                        pause: 'hover',
                        touch: true
                    });
                }
            }
        };

        // Try to initialize immediately
        if (window.bootstrap) {
            initCarousel();
        } else {
            // Wait for Bootstrap to load
            const checkBootstrap = setInterval(() => {
                if (window.bootstrap) {
                    clearInterval(checkBootstrap);
                    initCarousel();
                }
            }, 100);
            
            // Cleanup interval after 5 seconds
            setTimeout(() => clearInterval(checkBootstrap), 5000);
        }
    }, []);

    return (
        <section id="hero" className="hero section dark-background">
            <div
                id="hero-carousel"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="5000"
            >
                {/* Carousel Inner */}
                <div className="carousel-inner">
                    {/* Slide 1 */}
                    <div 
                        className="carousel-item active"
                        style={{
                            backgroundImage: 'url("./assets/img/herosection/BuildingDreams_2.jpg")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat'
                        }}
                    >
                        <div className="container">
                            <div className="carousel-container">
                                <h2 className="animate__animated animate__fadeInDown">
                                    <span>Building Dreams, Creating Landmarks</span>
                                </h2>
                                <p className="animate__animated animate__fadeInUp">
                                    From concept to completion, we deliver robust structures that stand the test of time. Trust our expertise to turn your vision into reality with quality and precision.
                                </p>
                                <a
                                    href="#about"
                                    className="btn-get-started animate__animated animate__fadeInUp scrollto"
                                >
                                    Read More
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Slide 2 */}
                    <div 
                        className="carousel-item"
                        style={{
                            backgroundImage: 'url("./assets/img/herosection/TransformingSpaces_4.jpg")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat'
                        }}
                    >
                        <div className="container">
                            <div className="carousel-container">
                                <h2 className="animate__animated animate__fadeInDown">
                                    Transforming Spaces, Inspiring Lives
                                </h2>
                                <p className="animate__animated animate__fadeInUp">
                                    Our interior solutions blend elegance and functionality, crafting environments that reflect your personality and enhance your lifestyle. Experience the art of thoughtful design.
                                </p>
                                <a
                                    href="#about"
                                    className="btn-get-started animate__animated animate__fadeInUp scrollto"
                                >
                                    Read More
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Slide 3 */}
                    <div 
                        className="carousel-item"
                        style={{
                            backgroundImage: 'url("./assets/img/herosection/Woodwork_1.jpg")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat'
                        }}
                    >
                        <div className="container">
                            <div className="carousel-container">
                                <h2 className="animate__animated animate__fadeInDown">
                                    Crafted in Wood, Defined by Excellence
                                </h2>
                                <p className="animate__animated animate__fadeInUp">
                                    From bespoke furniture to intricate woodwork, our artisans bring warmth and character to every project. Discover the beauty of craftsmanship in every detail.
                                </p>
                                <a
                                    href="#about"
                                    className="btn-get-started animate__animated animate__fadeInUp scrollto"
                                >
                                    Read More
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Carousel Indicators */}
                <div className="carousel-indicators">
                    <button 
                        type="button" 
                        data-bs-target="#hero-carousel" 
                        data-bs-slide-to="0" 
                        className="active" 
                        aria-current="true" 
                        aria-label="Slide 1"
                    ></button>
                    <button 
                        type="button" 
                        data-bs-target="#hero-carousel" 
                        data-bs-slide-to="1" 
                        aria-label="Slide 2"
                    ></button>
                    <button 
                        type="button" 
                        data-bs-target="#hero-carousel" 
                        data-bs-slide-to="2" 
                        aria-label="Slide 3"
                    ></button>
                </div>

                {/* Carousel Controls */}
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#hero-carousel"
                    data-bs-slide="prev"
                >
                    <span
                        className="carousel-control-prev-icon"
                        aria-hidden="true"
                    ></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#hero-carousel"
                    data-bs-slide="next"
                >
                    <span
                        className="carousel-control-next-icon"
                        aria-hidden="true"
                    ></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            {/* Hero Waves */}
            {/* <svg
                className="hero-waves"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 24 150 28"
                preserveAspectRatio="none"
            >
                <defs>
                    <path
                        id="wave-path"
                        d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                    ></path>
                </defs>
                <g className="wave1">
                    <use xlinkHref="#wave-path" x="50" y="3"></use>
                </g>
                <g className="wave2">
                    <use xlinkHref="#wave-path" x="50" y="0"></use>
                </g>
                <g className="wave3">
                    <use xlinkHref="#wave-path" x="50" y="9"></use>
                </g>
            </svg> */}
            {/* <svg className="hero-waves construction-wave" viewBox="0 24 150 28" preserveAspectRatio="none">
                <defs>
                    <path id="wave-construction" d="M-160 44h40v-18h40v18h40v-18h40v18h40v-18h40v62h-240z" />
                </defs>
                <g>
                    <use xlinkHref="#wave-construction" x="0" y="0" fill="#2d296a" opacity="0.8">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; 40; 0"
                            keyTimes="0; 0.5; 1"
                            dur="9s"
                            repeatCount="indefinite"
                        />
                    </use>
                    <use xlinkHref="#wave-construction" x="0" y="5" fill="#a02c2c" opacity="0.5">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; -15; 0"
                            keyTimes="0; 0.5; 1"
                            dur="9s"
                            repeatCount="indefinite"
                        />
                    </use>
                </g>
            </svg> */}


            {/* 1. Interior Curve */}
            {/* <svg className="hero-waves interior-wave" viewBox="0 24 150 28" preserveAspectRatio="none">
                <defs>
                    <path id="wave-interior" d="M-160 44c40 0 60-20 100-20s60 20 100 20 60-20 100-20 60 20 100 20v44h-400z" />
                </defs>
                <g>
                    <use xlinkHref="#wave-interior" x="0" y="0" fill="#a02c2c" opacity="0.7">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; 25; 0"
                            keyTimes="0; 0.5; 1"
                            dur="7s"
                            repeatCount="indefinite"
                        />
                    </use>
                    <use xlinkHref="#wave-interior" x="0" y="6" fill="#2d296a" opacity="0.3">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; -10; 0"
                            keyTimes="0; 0.5; 1"
                            dur="9s"
                            repeatCount="indefinite"
                        />
                    </use>
                </g>
            </svg> */}

            {/* 2. Woodwork Organic */}
            {/* <svg className="hero-waves woodwork-wave" viewBox="0 24 150 28" preserveAspectRatio="none">
                <defs>
                    <path id="wave-wood" d="M-160 44c30 0 58-18 88-18s58 18 88 18c20 0 38-8 58-18s38 18 58 18v44h-352z" />
                </defs>
                <g>
                    <use xlinkHref="#wave-wood" x="0" y="0" fill="#a02c2c" opacity="0.6">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; 18; 0"
                            keyTimes="0; 0.5; 1"
                            dur="8s"
                            repeatCount="indefinite"
                        />
                    </use>
                    <use xlinkHref="#wave-wood" x="0" y="4" fill="#2d296a" opacity="0.4">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; -8; 0"
                            keyTimes="0; 0.5; 1"
                            dur="10s"
                            repeatCount="indefinite"
                        />
                    </use>
                </g>
            </svg> */}

            {/* 3. Classy Double Wave */}
            {/* <svg className="hero-waves classy-double" viewBox="0 24 150 28" preserveAspectRatio="none">
                <defs>
                    <path id="wave-classy1" d="M-160 44c40 0 80-24 120-24s80 24 120 24 80-24 120-24 80 24 120 24v44h-480z" />
                    <path id="wave-classy2" d="M-160 54c40 0 80-14 120-14s80 14 120 14 80-14 120-14 80 14 120 14v34h-480z" />
                </defs>
                <g>
                    <use xlinkHref="#wave-classy1" x="0" y="0" fill="#2d296a" opacity="0.8">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; 30; 0"
                            keyTimes="0; 0.5; 1"
                            dur="11s"
                            repeatCount="indefinite"
                        />
                    </use>
                    <use xlinkHref="#wave-classy2" x="0" y="8" fill="#a02c2c" opacity="0.3">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; -12; 0"
                            keyTimes="0; 0.5; 1"
                            dur="13s"
                            repeatCount="indefinite"
                        />
                    </use>
                </g>
            </svg> */}

            {/* 4. Elegant Diagonal */}
            {/* <svg className="hero-waves classy-diagonal" viewBox="0 24 150 28" preserveAspectRatio="none">
                <polygon points="0,44 150,24 150,72 0,72" fill="#2d296a" opacity="0.85">
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0; 20; 0"
                        keyTimes="0; 0.5; 1"
                        dur="12s"
                        repeatCount="indefinite"
                    />
                </polygon>
                <polygon points="0,54 150,34 150,72 0,72" fill="#a02c2c" opacity="0.25">
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0; -10; 0"
                        keyTimes="0; 0.5; 1"
                        dur="14s"
                        repeatCount="indefinite"
                    />
                </polygon>
            </svg> */}

            {/* 5. Smooth Blob */}
            {/* <svg className="hero-waves smooth-blob" viewBox="0 24 150 28" preserveAspectRatio="none">
                <defs>
                    <path id="wave-blob" d="M-160 44c40 0 80-28 120-28s80 28 120 28 80-28 120-28 80 28 120 28v44h-480z" />
                </defs>
                <g>
                    <use xlinkHref="#wave-blob" x="0" y="0" fill="#2d296a" opacity="0.7">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; 22; 0"
                            keyTimes="0; 0.5; 1"
                            dur="9s"
                            repeatCount="indefinite"
                        />
                    </use>
                    <use xlinkHref="#wave-blob" x="0" y="7" fill="#a02c2c" opacity="0.2">
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0; -7; 0"
                            keyTimes="0; 0.5; 1"
                            dur="11s"
                            repeatCount="indefinite"
                        />
                    </use>
                </g>
            </svg> */}
            <svg
                className="hero-tube-light"
                viewBox="0 0 1440 40"
                width="100%"
                height="40"
                style={{ position: "absolute", left: 0, bottom: 0, zIndex: 2 }}
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="tube-bg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#181633" />
                        <stop offset="100%" stopColor="#23204a" />
                    </linearGradient>
                    <linearGradient id="tube-light" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
                        <stop offset="10%" stopColor="#fffbe6" stopOpacity="0.5" />
                        <stop offset="90%" stopColor="#fffbe6" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
                    </linearGradient>
                    <filter id="tube-glow" x="-20%" y="-100%" width="140%" height="300%">
                        <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>
                {/* Dark bar background */}
                <rect x="0" y="16" width="1440" height="8" fill="url(#tube-bg)" rx="4" />
                {/* Glowing tube light */}
                <rect
                    className="tube-light"
                    x="0"
                    y="10"
                    width="1440"
                    height="20"
                    fill="url(#tube-light)"
                    rx="10"
                    filter="url(#tube-glow)"
                    style={{ opacity: 0.7 }}
                />
            </svg>

            {/* Custom Navigation Arrows */}
            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#hero-carousel"
                data-bs-slide="prev"
            >
                <span className="custom-arrow-prev" aria-hidden="true">&lt;</span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#hero-carousel"
                data-bs-slide="next"
            >
                <span className="custom-arrow-next" aria-hidden="true">&gt;</span>
                <span className="visually-hidden">Next</span>
            </button>

            {/* Custom Styles for Background Images */}
            <style jsx>{`
                #hero-carousel {
                    height: 100vh;
                    width: 100%;
                    margin: 0;
                    padding: 0;
                    background: #000;
                }

                .carousel-inner {
                    height: 100vh;
                    width: 100%;
                    background: #000;
                }

                .carousel-item {
                    height: 100vh;
                    width: 100%;
                    position: relative;
                    background-size: cover !important;
                    background-position: center center !important;
                    background-repeat: no-repeat !important;
                    margin: 0;
                    padding: 0;
                    transition: transform 0.1s ease-in-out !important;
                }

                .carousel-item.active {
                    display: block !important;
                }

                .carousel-item-next,
                .carousel-item-prev {
                    position: absolute;
                    top: 0;
                    width: 100%;
                }

                .carousel-item-next.carousel-item-start,
                .carousel-item-prev.carousel-item-end {
                    transform: translateX(0);
                }

                .carousel-item-next,
                .active.carousel-item-end {
                    transform: translateX(100%);
                }

                .carousel-item-prev,
                .active.carousel-item-start {
                    transform: translateX(-100%);
                }

                .carousel-item::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.4);
                    z-index: 1;
                }

                .carousel-container {
                    position: relative;
                    z-index: 2;
                    color: white;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    margin: 0;
                    padding: 0;
                }

                .container {
                    max-width: 100% !important;
                    width: 100% !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }

                .carousel-item h2 {
                    color: white !important;
                    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.8);
                }

                .carousel-item p {
                    color: rgba(255, 255, 255, 0.95) !important;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
                }

                .btn-get-started {
                    background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    color: white;
                    padding: 12px 30px;
                    border-radius: 50px;
                    text-decoration: none;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(0, 123, 255, 0.3);
                }

                .btn-get-started:hover {
                    background: linear-gradient(135deg, #0056b3 0%, #004085 100%);
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(0, 123, 255, 0.4);
                    color: white;
                }

                /* Custom Arrow Styling */
                .carousel-control-prev,
                .carousel-control-next {
                    width: auto;
                    height: auto;
                    background: none;
                    border: none;
                    top: 50%;
                    transform: translateY(-50%);
                    opacity: 0.8;
                    transition: all 0.3s ease;
                    z-index: 1000;
                    padding: 15px;
                }

                .carousel-control-prev {
                    left: 20px;
                }

                .carousel-control-next {
                    right: 20px;
                }

                .carousel-control-prev:hover,
                .carousel-control-next:hover {
                    opacity: 1;
                    transform: translateY(-50%) scale(1.2);
                }

                .carousel-control-prev:focus,
                .carousel-control-next:focus {
                    opacity: 1;
                    outline: none;
                }

                .custom-arrow-prev,
                .custom-arrow-next {
                    font-size: 48px;
                    color: white;
                    font-weight: bold;
                    line-height: 1;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
                    transition: transform 0.3s ease;
                }

                @media (max-width: 768px) {
                    .carousel-item {
                        height: 100vh;
                    }
                    
                    .carousel-container {
                        padding: 20px;
                        height: 100vh;
                    }
                    
                    .carousel-item h2 {
                        font-size: 1.8rem;
                    }
                    
                    .carousel-item p {
                        font-size: 1rem;
                    }

                    .custom-arrow-prev,
                    .custom-arrow-next {
                        font-size: 36px;
                    }
                }
            `}</style>
            
        </section>
    );
};

export default HeroSection;