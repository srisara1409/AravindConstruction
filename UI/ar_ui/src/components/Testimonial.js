import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Swiper from "swiper";
import "swiper/css";
import "swiper/css/pagination";

const Testimonial = () => {
    useEffect(() => {
        // Initialize AOS for animations
        AOS.init({ duration: 1000 });

        // Initialize Swiper for the testimonials slider
        const swiper = new Swiper(".init-swiper", {
            loop: true,
            speed: 600,
            autoplay: {
                delay: 5000,
            },
            slidesPerView: "auto",
            pagination: {
                el: ".swiper-pagination",
                type: "bullets",
                clickable: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 40,
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
            },
        });

        return () => swiper.destroy(); // Cleanup on unmount
    }, []);

    return (
        <section id="testimonials" className="testimonials section" style={{ position: 'relative', minHeight: '100vh' }}>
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
                <h2 style={{ color: 'white' }}>Testimonials</h2>
                <p style={{ color: 'white' }}>What they are saying about us</p>
            </div>
            {/* End Section Title */}

            <div className="container" data-aos="fade-up" data-aos-delay="100" style={{ position: 'relative', zIndex: 2 }}>
                <div className="swiper init-swiper">
                    <div className="swiper-wrapper">
                        {/* Testimonial Item 1 */}
                        <div className="swiper-slide">
                            <div className="testimonial-item" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '2px solid #d4af37' }}>
                                <img
                                    src="assets/img/testimonials/testimonials-1.jpg"
                                    className="testimonial-img"
                                    alt="Saul Goodman"
                                    style={{ margin: '0 auto 20px auto' }}
                                />
                                <h3 style={{ textAlign: 'center', margin: '10px 0' }}>Saul Goodman</h3>
                                <h4 style={{ textAlign: 'center', margin: '5px 0 15px 0' }}>Ceo &amp; Founder</h4>
                                <div className="stars" style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                </div>
                                <p>
                                    <i className="bi bi-quote quote-icon-left"></i>
                                    Proin iaculis purus consequat sem cure digni ssim donec
                                    porttitora entum suscipit rhoncus. Accusantium quam, ultricies
                                    eget id, aliquam eget nibh et. Maecen aliquam, risus at
                                    semper.
                                    <i className="bi bi-quote quote-icon-right"></i>
                                </p>
                            </div>
                        </div>
                        {/* End Testimonial Item 1 */}
                        
                        {/* Testimonial Item 1 */}
                        <div className="swiper-slide">
                            <div className="testimonial-item" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '2px solid #d4af37' }}>
                                <img
                                    src="assets/img/testimonials/testimonials-1.jpg"
                                    className="testimonial-img"
                                    alt="Saul Goodman"
                                    style={{ margin: '0 auto 20px auto' }}
                                />
                                <h3 style={{ textAlign: 'center', margin: '10px 0' }}>Saul Goodman</h3>
                                <h4 style={{ textAlign: 'center', margin: '5px 0 15px 0' }}>Ceo &amp; Founder</h4>
                                <div className="stars" style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                </div>
                                <p>
                                    <i className="bi bi-quote quote-icon-left"></i>
                                    Proin iaculis purus consequat sem cure digni ssim donec
                                    porttitora entum suscipit rhoncus. Accusantium quam, ultricies
                                    eget id, aliquam eget nibh et. Maecen aliquam, risus at
                                    semper.
                                    <i className="bi bi-quote quote-icon-right"></i>
                                </p>
                            </div>
                        </div>
                        {/* End Testimonial Item 1 */}

                        {/* Testimonial Item 1 */}
                        <div className="swiper-slide">
                            <div className="testimonial-item" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '2px solid #d4af37' }}>
                                <img
                                    src="assets/img/testimonials/testimonials-1.jpg"
                                    className="testimonial-img"
                                    alt="Saul Goodman"
                                    style={{ margin: '0 auto 20px auto' }}
                                />
                                <h3 style={{ textAlign: 'center', margin: '10px 0' }}>Saul Goodman</h3>
                                <h4 style={{ textAlign: 'center', margin: '5px 0 15px 0' }}>Ceo &amp; Founder</h4>
                                <div className="stars" style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                </div>
                                <p>
                                    <i className="bi bi-quote quote-icon-left"></i>
                                    Proin iaculis purus consequat sem cure digni ssim donec
                                    porttitora entum suscipit rhoncus. Accusantium quam, ultricies
                                    eget id, aliquam eget nibh et. Maecen aliquam, risus at
                                    semper.
                                    <i className="bi bi-quote quote-icon-right"></i>
                                </p>
                            </div>
                        </div>
                        {/* End Testimonial Item 1 */}

                        {/* End Testimonial Item 1 */}

                        {/* Add more testimonial items as needed */}
                    </div>
                    <div className="swiper-pagination"></div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;