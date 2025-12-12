import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const FeaturesSection = () => {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    return (
        <section id="features" className="features section">
            <div className="container">
                {/* Tab Navigation */}
                <ul className="nav nav-tabs row d-flex" data-aos="fade-up" data-aos-delay="100">
                    <li className="nav-item col-3">
                        <a className="nav-link active show" data-bs-toggle="tab" data-bs-target="#features-tab-1">
                            <i className="bi bi-binoculars"></i>
                            <h4 className="d-none d-lg-block">Modi sit est dela pireda nest</h4>
                        </a>
                    </li>
                    <li className="nav-item col-3">
                        <a className="nav-link" data-bs-toggle="tab" data-bs-target="#features-tab-2">
                            <i className="bi bi-box-seam"></i>
                            <h4 className="d-none d-lg-block">Unde praesenti mara setra le</h4>
                        </a>
                    </li>
                    <li className="nav-item col-3">
                        <a className="nav-link" data-bs-toggle="tab" data-bs-target="#features-tab-3">
                            <i className="bi bi-brightness-high"></i>
                            <h4 className="d-none d-lg-block">Pariatur explica nitro dela</h4>
                        </a>
                    </li>
                    <li className="nav-item col-3">
                        <a className="nav-link" data-bs-toggle="tab" data-bs-target="#features-tab-4">
                            <i className="bi bi-command"></i>
                            <h4 className="d-none d-lg-block">Nostrum qui dile node</h4>
                        </a>
                    </li>
                </ul>

                {/* Tab Content */}
                <div className="tab-content" data-aos="fade-up" data-aos-delay="200">
                    <div className="tab-pane fade active show" id="features-tab-1">
                        <div className="row">
                            <div className="col-lg-6 order-2 order-lg-1 mt-3 mt-lg-0">
                                <h3>Voluptatem dignissimos provident quasi corporis voluptates sit assumenda.</h3>
                                <p className="fst-italic">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                </p>
                                <ul>
                                    <li><i className="bi bi-check2-all"></i> <span>Ullamco laboris nisi ut aliquip ex ea commodo consequat.</span></li>
                                    <li><i className="bi bi-check2-all"></i> <span>Duis aute irure dolor in reprehenderit in voluptate velit.</span></li>
                                    <li><i className="bi bi-check2-all"></i> <span>Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.</span></li>
                                </ul>
                            </div>
                            <div className="col-lg-6 order-1 order-lg-2 text-center">
                                <img src="/assets/img/working-1.jpg" alt="" className="img-fluid" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;