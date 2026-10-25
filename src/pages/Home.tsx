import { useLayoutEffect } from 'react';
import { loadWebflowRuntime } from '../lib/webflowRuntime';
import { Link } from 'react-router';
import { Faq } from '../components/layout/Faq';

export default function Home() {
  useLayoutEffect(() => loadWebflowRuntime('69b747d4970e13a73927e4a1'), []);

  return (
    <>
      <div className="page-wrapper">
        <div data-animation="default" className="navbar w-nav" data-easing2="ease" data-wf-component-id="0323d3d1-5433-639a-a9f2-ef5c132f2253" data-easing="ease" data-wf-variant-state="base" data-collapse="medium" role="banner" data-duration="400">
          <div className="container">
            <div className="nav-bg-wrap">
              <div className="nav-flex-wrap">
                <a href="home.html" aria-current="page" className="main-logo-wrap w-nav-brand w--current">
                  <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbc62634bfe644c8a93779_Main-Logo.svg" alt="Apnar" className="main-logo" />
                </a>
                <div className="navbar-links-wraper">
                  <div className="navbar-links-wrap">
                    <div className="nav-links-flex">
                      <a href="about-me.html" className="single-nav-link w-inline-block">
                        <div>
                          About
                        </div>
                      </a>
                      <a href="services.html" className="single-nav-link w-inline-block">
                        <div>
                          Services
                        </div>
                      </a>
                      <a href="projects.html" className="single-nav-link w-inline-block">
                        <div>
                          Works
                        </div>
                      </a>
                      <a href="blogs.html" className="single-nav-link w-inline-block">
                        <div>
                          Blogs
                        </div>
                      </a>
                      <a href="contact-me.html" className="single-nav-link w-inline-block">
                        <div>
                          Contact
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="navbar-right-wrap">
                  <a href="about-me.html" className="primary-button w-inline-block">
                    <div className="primary-button-flex">
                      <div className="primary-button-text-wrap">
                        <div className="primary-button-text">
                          Know More
                        </div>
                        <div className="primary-button-text absolute">
                          Know More
                        </div>
                      </div>
                      <div className="primary-button-arrow-wrap">
                        <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow" />
                        <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow-absolute" />
                      </div>
                    </div>
                  </a>
                  <div className="hamburger-menu-wrapper w-nav-button">
                    <div data-wf-target={"[[[\"0323d3d1-5433-639a-a9f2-ef5c132f2253\",\"ba57eecf-eb2e-7a2f-d31a-2fd2f681989c\"],[\"0323d3d1-5433-639a-a9f2-ef5c132f2252\"]]]"} className="hamburger-menu-icon" data-w-id="ba57eecf-eb2e-7a2f-d31a-2fd2f681989c" data-animation-type="lottie" data-src="/assets/683f409fbad13ddc254de956-6867da405ce03308c592716a_Hamburger-White.json" data-loop="0" data-direction="1" data-autoplay="1" data-is-ix2-target="0" data-renderer="svg" data-default-duration="0" data-duration="4.083333333333333" data-loading="eager"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="banner-section">
          <div className="container">
            <div className="banner-nav-wrap">
              <div className="banner-navbar">
                <div className="banner-nav-flex">
                  <a href="home.html" aria-current="page" className="banner-logo-wrap w-inline-block w--current">
                    <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbc62634bfe644c8a93779_Main-Logo.svg" alt="Apnar" className="banner-logo" />
                  </a>
                  <div className="banner-nav-right">
                    <a href="contact-me.html" className="secondary-button w-inline-block">
                      <div className="secondary-button-flex">
                        <div className="secondary-button-text-wrap">
                          <div className="secondary-button-text">
                            Let’s Talk
                          </div>
                          <div className="secondary-button-text absolute">
                            Let’s Talk
                          </div>
                        </div>
                        <div className="secondary-button-arrow-wrap">
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69cbed3510b8aaee53002895_Arrow-Black.svg" alt="Arrow" className="secondary-button-arrow" />
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69cbed3510b8aaee53002895_Arrow-Black.svg" alt="Arrow" className="secondary-button-arrow-absolute" />
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="banner-ticker-wrap">
            <div className="banner-ticker-flex">
              <div className="banner-ticker-item">
                <div className="banner-ticker-text">
                  Hi, I’m Aiden Kross — Hi, I’m Aiden Kross — Hi, I’m Aiden Kross
                </div>
              </div>
              <div className="banner-ticker-item">
                <div className="banner-ticker-text">
                  Hi, I’m Aiden Kross — Hi, I’m Aiden Kross — Hi, I’m Aiden Kross
                </div>
              </div>
            </div>
          </div>
          <div className="banner-image-wrap">
            <img src="/assets/69b747d3970e13a73927e483-6a04b98fcb15973bc5ededc1_Banner-Image-main.jpg" loading="lazy" sizes="(max-width: 1040px) 100vw, 1040px" srcSet="/assets/69b747d3970e13a73927e483-6a04b98fcb15973bc5ededc1_Banner-Image-main-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-6a04b98fcb15973bc5ededc1_Banner-Image-main-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-6a04b98fcb15973bc5ededc1_Banner-Image-main.jpg 1040w" alt="Image" className="banner-image" />
          </div>
          <div className="banner-content-wrap">
            <div className="container">
              <div className="banner-content-flex-wrap">
                <div data-w-id="617e97a9-18ce-9c39-74d5-0774218ffe86" style={{ WebkitTransform: "translate3d(-30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", MozTransform: "translate3d(-30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", msTransform: "translate3d(-30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", transform: "translate3d(-30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", opacity: "0", filter: "blur(5px)" }} className="banner-content-left-wrap">
                  <div className="banner-social-links-wrap">
                    <a data-wf-component-id="471e2e6b-48ed-d5a4-6deb-658be8132cc7" data-wf-variant-state="base" href="https://www.linkedin.com/" target="_blank" className="banner-social-link w-inline-block">
                      <div>
                        
                      </div>
                      <div data-wf-target={"[[[\"471e2e6b-48ed-d5a4-6deb-658be8132cc7\",\"471e2e6b-48ed-d5a4-6deb-658be8132cca\"],[\"471e2e6b-48ed-d5a4-6deb-658be8132cc6\"]]]"} className="banner-social-link-bg"></div>
                    </a>
                    <a data-wf-component-id="471e2e6b-48ed-d5a4-6deb-658be8132cc7" data-wf-variant-state="base" href="https://www.facebook.com/" target="_blank" className="banner-social-link w-inline-block">
                      <div>
                        
                      </div>
                      <div data-wf-target={"[[[\"471e2e6b-48ed-d5a4-6deb-658be8132cc7\",\"471e2e6b-48ed-d5a4-6deb-658be8132cca\"],[\"e7037feb-de3a-9a13-11c8-58e1c4487a7d\"]]]"} className="banner-social-link-bg"></div>
                    </a>
                    <a data-wf-component-id="471e2e6b-48ed-d5a4-6deb-658be8132cc7" data-wf-variant-state="base" href="https://www.instagram.com/" target="_blank" className="banner-social-link w-inline-block">
                      <div>
                        
                      </div>
                      <div data-wf-target={"[[[\"471e2e6b-48ed-d5a4-6deb-658be8132cc7\",\"471e2e6b-48ed-d5a4-6deb-658be8132cca\"],[\"8f0fc96b-3713-573f-8a04-0cc3913d33d1\"]]]"} className="banner-social-link-bg"></div>
                    </a>
                  </div>
                  <p className="banner-details">
                    Hi, I’m Aiden Kross a creative developer passionate about turning ideas into smooth, interactive digital experiences.
                  </p>
                </div>
                <div data-w-id="9a7574d8-1a1a-af5f-a6df-3d1824b70ca4" style={{ WebkitTransform: "translate3d(30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", MozTransform: "translate3d(30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", msTransform: "translate3d(30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", transform: "translate3d(30px, null, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", opacity: "0", filter: "blur(5px)" }} className="banner-content-right-wrap">
                  <div className="banner-stat-border"></div>
                  <div className="banner-stats-wrap">
                    <div className="single-banner-stat">
                      <div className="banner-stat-number-wrap">
                        <div className="banner-stat-number counter">
                          94%
                        </div>
                      </div>
                      <div className="banner-stat-text">
                        Clients Satisfied and repeating.
                      </div>
                    </div>
                    <div className="single-banner-stat">
                      <div className="banner-stat-number-wrap">
                        <div className="banner-stat-number counter">
                          75+
                        </div>
                      </div>
                      <div className="banner-stat-text">
                        Projects completed countries.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="banner-bottom-overlay"></div>
          <img src="/assets/69b747d3970e13a73927e483-69e13e856634cfec971332b0_Banner-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69b747d3970e13a73927e483-69e13e856634cfec971332b0_Banner-Bg-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-69e13e856634cfec971332b0_Banner-Bg-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-69e13e856634cfec971332b0_Banner-Bg-p-1080.jpg 1080w, /assets/69b747d3970e13a73927e483-69e13e856634cfec971332b0_Banner-Bg.jpg 1440w" alt="BG Shape" className="banner-bg-image" />
        </section>
        <section className="section about-us">
          <div className="container">
            <div className="about-title-wrapper">
              <div className="about-title-grid">
                <div className="about-tag-wrap">
                  <div className="section-tag">
                    <div className="section-tag-flex">
                      <div className="section-tag-text lines">
                        //
                      </div>
                      <div className="section-tag-text">
                        All About Me
                      </div>
                    </div>
                  </div>
                </div>
                <div className="about-title-wrap">
                  <h3 className="about-title">
                    {"Hi, I’m "}
                    <span className="about-title-italic">
                      Aiden Kross
                    </span>
                    {" — a creative developer passionate about turning ideas into smooth, interactive "}
                    <span className="about-title-italic">
                      digital experiences
                    </span>
                    {". With a focus on clean design, meaningful motion, and performance-driven builds, I help "}
                    <span className="about-title-italic">
                      brands
                    </span>
                    {" and "}
                    <span className="about-title-italic">
                      startups
                    </span>
                    {" bring their vision to life."}
                  </h3>
                  <a href="about-me.html" className="primary-button w-inline-block">
                    <div className="primary-button-flex">
                      <div className="primary-button-text-wrap">
                        <div className="primary-button-text">
                          Know More
                        </div>
                        <div className="primary-button-text absolute">
                          Know More
                        </div>
                      </div>
                      <div className="primary-button-arrow-wrap">
                        <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow" />
                        <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow-absolute" />
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="about-cards-wrapper">
              <div className="about-cards-flex">
                <div className="single-about-card-wrap">
                  <div className="about-card-content-wrap">
                    <div className="about-card-content-top">
                      <div className="about-card-logo-wrap">
                        <img src="/assets/69b747d3970e13a73927e483-69f3acf1d6c9b4284b4dac75_Skill-Icon-1.svg" loading="lazy" alt="Icon" className="about-card-logo" />
                      </div>
                      <div className="skill-percentage-wrap">
                        <div className="skill-percentage">
                          95%
                        </div>
                      </div>
                    </div>
                    <div className="about-card-details-wrap">
                      <h4 className="about-card-title">
                        UI / UX Design.
                      </h4>
                      <p className="about-card-details">
                        Passionate front-end developer and UI/UX designer on transforming ideas.
                      </p>
                    </div>
                  </div>
                  <div className="about-card-border"></div>
                </div>
                <div className="single-about-card-wrap">
                  <div className="about-card-content-wrap">
                    <div className="about-card-content-top">
                      <div className="about-card-logo-wrap">
                        <img src="/assets/69b747d3970e13a73927e483-69f3acfbce9b9636bb2fc16b_Skill-Icon-2.svg" loading="lazy" alt="Icon" className="about-card-logo" />
                      </div>
                      <div className="skill-percentage-wrap">
                        <div className="skill-percentage">
                          80%
                        </div>
                      </div>
                    </div>
                    <div className="about-card-details-wrap">
                      <h4 className="about-card-title">
                        Graphics Design.
                      </h4>
                      <p className="about-card-details">
                        Passionate front-end developer and UI/UX designer on transforming ideas.
                      </p>
                    </div>
                  </div>
                  <div className="about-card-border"></div>
                </div>
                <div className="single-about-card-wrap">
                  <div className="about-card-content-wrap">
                    <div className="about-card-content-top">
                      <div className="about-card-logo-wrap">
                        <img src="/assets/69b747d3970e13a73927e483-69f3aadf3ca185e8d53446bb_Skill-Icon-3.svg" loading="lazy" alt="Icon" className="about-card-logo" />
                      </div>
                      <div className="skill-percentage-wrap">
                        <div className="skill-percentage">
                          85%
                        </div>
                      </div>
                    </div>
                    <div className="about-card-details-wrap">
                      <h4 className="about-card-title">
                        Webflow Expert.
                      </h4>
                      <p className="about-card-details">
                        Passionate front-end developer and UI/UX designer on transforming ideas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="about-globe-wrap">
            <div className="about-globe-sticky">
              <img src="/assets/69b747d3970e13a73927e483-69ee67635fd8a2d0175d7e2f_About-BG.jpg" loading="lazy" alt="BG Shape" className="about-globe" />
            </div>
          </div>
        </section>
        <section className="section services">
          <div className="container">
            <div className="section-title-wrapper">
              <div className="section-title-grid">
                <div className="section-title-tag-wrap">
                  <div className="section-tag">
                    <div className="section-tag-flex">
                      <div className="section-tag-text lines">
                        //
                      </div>
                      <div className="section-tag-text">
                        My Services
                      </div>
                    </div>
                  </div>
                </div>
                <div className="section-title-wrap service">
                  <h2 className="section-title">
                    {"Elevating "}
                    <span className="section-title-marked">
                      Brands Through My Digital
                    </span>
                    {" Craft."}
                  </h2>
                </div>
                <div className="section-title-btn-wrapper">
                  <div className="section-title-btn-wrap">
                    <a href="services.html" className="primary-button w-inline-block">
                      <div className="primary-button-flex">
                        <div className="primary-button-text-wrap">
                          <div className="primary-button-text">
                            View All Services
                          </div>
                          <div className="primary-button-text absolute">
                            View All Services
                          </div>
                        </div>
                        <div className="primary-button-arrow-wrap">
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow" />
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow-absolute" />
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="service-container">
              <div className="w-dyn-list">
                <div role="list" className="services-flex-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160dec\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-0\"]]]"} data-wf-component-id="4e5be872-4046-f6db-d8b1-711d1d160dec" data-wf-variant-state="base" data-w-id="4e5be872-4046-f6db-d8b1-711d1d160dec" className="single-services-wrap">
                      <div className="service-contents-wrap">
                        <div className="service-accordion-title">
                          <div className="service-accordion-title-flex">
                            <div className="service-title-grid">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df1\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-0\"]]]"} className="service-serial">
                                (01)
                              </div>
                              <h2 data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df3\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-0\"]]]"} className="service-title">
                                UI/UX Design
                              </h2>
                            </div>
                            <div className="service-tags-wrapper">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df6\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-0\"]]]"} className="service-tags w-richtext">
                                <ul role="list">
                                  <li>
                                    UI/UX
                                  </li>
                                  <li>
                                    Webflow
                                  </li>
                                  <li>
                                    Graphic
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e28\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-0\"]]]"} className="service-accordion-content">
                          <div className="service-image-wrap">
                            <img loading="lazy" src="/assets/69d15a74b02c89db7a41032c-69e528147218d64812d66a69_Service-Image-1.jpg" alt="" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69e528147218d64812d66a69_Service-Image-1-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69e528147218d64812d66a69_Service-Image-1-p-800.jpg 800w, /assets/69d15a74b02c89db7a41032c-69e528147218d64812d66a69_Service-Image-1-p-1080.jpg 1080w, /assets/69d15a74b02c89db7a41032c-69e528147218d64812d66a69_Service-Image-1-p-1600.jpg 1600w, /assets/69d15a74b02c89db7a41032c-69e528147218d64812d66a69_Service-Image-1.jpg 1960w" className="service-image" />
                          </div>
                        </div>
                      </div>
                      <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e2b\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-0\"]]]"} className="service-active-bg"></div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160dec\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-1\"]]]"} data-wf-component-id="4e5be872-4046-f6db-d8b1-711d1d160dec" data-wf-variant-state="base" data-w-id="4e5be872-4046-f6db-d8b1-711d1d160dec" className="single-services-wrap">
                      <div className="service-contents-wrap">
                        <div className="service-accordion-title">
                          <div className="service-accordion-title-flex">
                            <div className="service-title-grid">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df1\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-1\"]]]"} className="service-serial">
                                (02)
                              </div>
                              <h2 data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df3\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-1\"]]]"} className="service-title">
                                Development
                              </h2>
                            </div>
                            <div className="service-tags-wrapper">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df6\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-1\"]]]"} className="service-tags w-richtext">
                                <ul role="list">
                                  <li>
                                    UI/UX
                                  </li>
                                  <li>
                                    Webflow
                                  </li>
                                  <li>
                                    Graphic
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e28\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-1\"]]]"} className="service-accordion-content">
                          <div className="service-image-wrap">
                            <img loading="lazy" src="/assets/69d15a74b02c89db7a41032c-69f3a6a4d984f0ed23695fea_Service-Image-2.jpg" alt="" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69f3a6a4d984f0ed23695fea_Service-Image-2-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69f3a6a4d984f0ed23695fea_Service-Image-2-p-800.jpg 800w, /assets/69d15a74b02c89db7a41032c-69f3a6a4d984f0ed23695fea_Service-Image-2-p-1080.jpg 1080w, /assets/69d15a74b02c89db7a41032c-69f3a6a4d984f0ed23695fea_Service-Image-2-p-1600.jpg 1600w, /assets/69d15a74b02c89db7a41032c-69f3a6a4d984f0ed23695fea_Service-Image-2.jpg 1960w" className="service-image" />
                          </div>
                        </div>
                      </div>
                      <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e2b\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-1\"]]]"} className="service-active-bg"></div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160dec\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-2\"]]]"} data-wf-component-id="4e5be872-4046-f6db-d8b1-711d1d160dec" data-wf-variant-state="base" data-w-id="4e5be872-4046-f6db-d8b1-711d1d160dec" className="single-services-wrap">
                      <div className="service-contents-wrap">
                        <div className="service-accordion-title">
                          <div className="service-accordion-title-flex">
                            <div className="service-title-grid">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df1\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-2\"]]]"} className="service-serial">
                                (03)
                              </div>
                              <h2 data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df3\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-2\"]]]"} className="service-title">
                                Branding
                              </h2>
                            </div>
                            <div className="service-tags-wrapper">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df6\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-2\"]]]"} className="service-tags w-richtext">
                                <ul role="list">
                                  <li>
                                    UI/UX
                                  </li>
                                  <li>
                                    Webflow
                                  </li>
                                  <li>
                                    Graphic
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e28\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-2\"]]]"} className="service-accordion-content">
                          <div className="service-image-wrap">
                            <img loading="lazy" src="/assets/69d15a74b02c89db7a41032c-69f3a6ad197e07d57d30767e_Service-Image-3.jpg" alt="" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69f3a6ad197e07d57d30767e_Service-Image-3-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69f3a6ad197e07d57d30767e_Service-Image-3-p-800.jpg 800w, /assets/69d15a74b02c89db7a41032c-69f3a6ad197e07d57d30767e_Service-Image-3-p-1080.jpg 1080w, /assets/69d15a74b02c89db7a41032c-69f3a6ad197e07d57d30767e_Service-Image-3-p-1600.jpg 1600w, /assets/69d15a74b02c89db7a41032c-69f3a6ad197e07d57d30767e_Service-Image-3.jpg 1960w" className="service-image" />
                          </div>
                        </div>
                      </div>
                      <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e2b\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-2\"]]]"} className="service-active-bg"></div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160dec\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-3\"]]]"} data-wf-component-id="4e5be872-4046-f6db-d8b1-711d1d160dec" data-wf-variant-state="base" data-w-id="4e5be872-4046-f6db-d8b1-711d1d160dec" className="single-services-wrap">
                      <div className="service-contents-wrap">
                        <div className="service-accordion-title">
                          <div className="service-accordion-title-flex">
                            <div className="service-title-grid">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df1\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-3\"]]]"} className="service-serial">
                                (04)
                              </div>
                              <h2 data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df3\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-3\"]]]"} className="service-title">
                                Mobile App
                              </h2>
                            </div>
                            <div className="service-tags-wrapper">
                              <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160df6\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-3\"]]]"} className="service-tags w-richtext">
                                <ul role="list">
                                  <li>
                                    UI/UX
                                  </li>
                                  <li>
                                    Webflow
                                  </li>
                                  <li>
                                    Graphic
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e28\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-3\"]]]"} className="service-accordion-content">
                          <div className="service-image-wrap">
                            <img loading="lazy" src="/assets/69d15a74b02c89db7a41032c-69f3a6b9d8ea904001f810b1_Service-Image-4.jpg" alt="" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69f3a6b9d8ea904001f810b1_Service-Image-4-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69f3a6b9d8ea904001f810b1_Service-Image-4-p-800.jpg 800w, /assets/69d15a74b02c89db7a41032c-69f3a6b9d8ea904001f810b1_Service-Image-4-p-1080.jpg 1080w, /assets/69d15a74b02c89db7a41032c-69f3a6b9d8ea904001f810b1_Service-Image-4-p-1600.jpg 1600w, /assets/69d15a74b02c89db7a41032c-69f3a6b9d8ea904001f810b1_Service-Image-4.jpg 1960w" className="service-image" />
                          </div>
                        </div>
                      </div>
                      <div data-wf-target={"[[[\"4e5be872-4046-f6db-d8b1-711d1d160dec\",\"4e5be872-4046-f6db-d8b1-711d1d160e2b\"],[\"ca119794-5a87-4986-98f9-294c1ed2c595_instance-3\"]]]"} className="service-active-bg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="service-bg-wrap">
            <img src="/assets/69b747d3970e13a73927e483-69e13f8614a6fbd483088ad2_Service-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69b747d3970e13a73927e483-69e13f8614a6fbd483088ad2_Service-Bg-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-69e13f8614a6fbd483088ad2_Service-Bg-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-69e13f8614a6fbd483088ad2_Service-Bg-p-1080.jpg 1080w, /assets/69b747d3970e13a73927e483-69e13f8614a6fbd483088ad2_Service-Bg.jpg 1440w" alt="BG Shape" className="service-bg-image" />
          </div>
        </section>
        <section className="section projects">
          <div className="container">
            <div className="section-title-wrapper">
              <div className="section-title-grid">
                <div className="section-title-tag-wrap">
                  <div className="section-tag">
                    <div className="section-tag-flex">
                      <div className="section-tag-text lines">
                        //
                      </div>
                      <div className="section-tag-text">
                        My Projects
                      </div>
                    </div>
                  </div>
                </div>
                <div className="section-title-wrap projects">
                  <h2 className="section-title">
                    {"Turning "}
                    <span className="section-title-marked">
                      Bold Ideas Into Powerful
                    </span>
                    {" Experiences."}
                  </h2>
                </div>
                <div className="section-title-btn-wrapper">
                  <div className="section-title-btn-wrap">
                    <a href="projects.html" className="primary-button w-inline-block">
                      <div className="primary-button-flex">
                        <div className="primary-button-text-wrap">
                          <div className="primary-button-text">
                            All Projects
                          </div>
                          <div className="primary-button-text absolute">
                            All Projects
                          </div>
                        </div>
                        <div className="primary-button-arrow-wrap">
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow" />
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow-absolute" />
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div data-w-id="33184caf-76dc-942a-2b03-9b0fd7959433" className="projects-flex-wrap">
              <div className="project-collection-wrap _01">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <div className="single-work-wrap">
                        <div className="work-contents-wrap">
                          <a href="spectrum-studio.html" className="work-image-wrap w-inline-block">
                            <img src="/assets/69d15a74b02c89db7a41032c-69e3cbb5909d3ea4a0a7b923_Project-Image-1.jpg" loading="lazy" alt="Work Image" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69e3cbb5909d3ea4a0a7b923_Project-Image-1-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69e3cbb5909d3ea4a0a7b923_Project-Image-1-p-800.jpg 800w, /assets/69d15a74b02c89db7a41032c-69e3cbb5909d3ea4a0a7b923_Project-Image-1.jpg 1032w" className="work-image _01" />
                            <div className="work-image-overlay"></div>
                          </a>
                          <div className="work-content-flex">
                            <div className="work-details-wrap">
                              <a href="spectrum-studio.html" className="work-name">
                                Spectrum Studio
                              </a>
                              <div className="work-services">
                                UI/UX DESIGN, DEVELOPMENT
                              </div>
                            </div>
                            <div className="work-timeline-wrap">
                              <div className="work-timeline">
                                2025
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-collection-wrap _02">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <div className="single-work-wrap">
                        <div className="work-contents-wrap">
                          <Link to="/projects/studio-nova" className="work-image-wrap w-inline-block">
                            <img src="/assets/69d15a74b02c89db7a41032c-69e3cd757e1140b1a8ac47dd_Project-Image-2.jpg" loading="lazy" alt="Work Image" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69e3cd757e1140b1a8ac47dd_Project-Image-2-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69e3cd757e1140b1a8ac47dd_Project-Image-2.jpg 752w" className="work-image _02" />
                            <div className="work-image-overlay small"></div>
                          </Link>
                          <div className="work-content-flex">
                            <div className="work-details-wrap">
                              <Link to="/projects/studio-nova" className="work-name">
                                Studio Nova
                              </Link>
                              <div className="work-services">
                                UI/UX DESIGN
                              </div>
                            </div>
                            <div className="work-timeline-wrap">
                              <div className="work-timeline">
                                2024
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-collection-wrap _03">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <div className="single-work-wrap">
                        <div className="work-contents-wrap">
                          <Link to="/projects/brand-obrix" className="work-image-wrap w-inline-block">
                            <img src="/assets/69d15a74b02c89db7a41032c-69e3cd7e687854976b1b40cb_Project-Image-3.jpg" loading="lazy" alt="Work Image" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69e3cd7e687854976b1b40cb_Project-Image-3-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69e3cd7e687854976b1b40cb_Project-Image-3.jpg 752w" className="work-image _03" />
                            <div className="work-image-overlay small"></div>
                          </Link>
                          <div className="work-content-flex">
                            <div className="work-details-wrap">
                              <Link to="/projects/brand-obrix" className="work-name">
                                Brand Orbix
                              </Link>
                              <div className="work-services">
                                UI/UX DESIGN
                              </div>
                            </div>
                            <div className="work-timeline-wrap">
                              <div className="work-timeline">
                                2023
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-collection-wrap _04">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <div className="single-work-wrap">
                        <div className="work-contents-wrap">
                          <Link to="/projects/vision-core" className="work-image-wrap w-inline-block">
                            <img src="/assets/69d15a74b02c89db7a41032c-69e3cd8ab32d9b1b6fe55d05_Project-Image-4.jpg" loading="lazy" alt="Work Image" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69e3cd8ab32d9b1b6fe55d05_Project-Image-4-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69e3cd8ab32d9b1b6fe55d05_Project-Image-4-p-800.jpg 800w, /assets/69d15a74b02c89db7a41032c-69e3cd8ab32d9b1b6fe55d05_Project-Image-4-p-1080.jpg 1080w, /assets/69d15a74b02c89db7a41032c-69e3cd8ab32d9b1b6fe55d05_Project-Image-4-p-1600.jpg 1600w, /assets/69d15a74b02c89db7a41032c-69e3cd8ab32d9b1b6fe55d05_Project-Image-4-p-2000.jpg 2000w, /assets/69d15a74b02c89db7a41032c-69e3cd8ab32d9b1b6fe55d05_Project-Image-4.jpg 2544w" className="work-image _04" />
                            <div className="work-image-overlay"></div>
                          </Link>
                          <div className="work-content-flex">
                            <div className="work-details-wrap">
                              <Link to="/projects/vision-core" className="work-name">
                                Vision Core
                              </Link>
                              <div className="work-services">
                                UI/UX DESIGN
                              </div>
                            </div>
                            <div className="work-timeline-wrap">
                              <div className="work-timeline">
                                2022
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-collection-wrap _05">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <div className="single-work-wrap">
                        <div className="work-contents-wrap">
                          <Link to="/projects/design-flow" className="work-image-wrap w-inline-block">
                            <img src="/assets/69d15a74b02c89db7a41032c-69e3cd9773ef1d062d634542_Project-Image-5.jpg" loading="lazy" alt="Work Image" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69e3cd9773ef1d062d634542_Project-Image-5-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69e3cd9773ef1d062d634542_Project-Image-5.jpg 752w" className="work-image _05" />
                            <div className="work-image-overlay small"></div>
                          </Link>
                          <div className="work-content-flex">
                            <div className="work-details-wrap">
                              <Link to="/projects/design-flow" className="work-name">
                                Design Flow
                              </Link>
                              <div className="work-services">
                                UI/UX DESIGN
                              </div>
                            </div>
                            <div className="work-timeline-wrap">
                              <div className="work-timeline">
                                2021
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-collection-wrap _06">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <div className="single-work-wrap">
                        <div className="work-contents-wrap">
                          <Link to="/projects/brand-orbit" className="work-image-wrap w-inline-block">
                            <img src="/assets/69d15a74b02c89db7a41032c-69e3cda23ba3ec9c9dfb1014_Project-Image-6.jpg" loading="lazy" alt="Work Image" sizes="100vw" srcSet="/assets/69d15a74b02c89db7a41032c-69e3cda23ba3ec9c9dfb1014_Project-Image-6-p-500.jpg 500w, /assets/69d15a74b02c89db7a41032c-69e3cda23ba3ec9c9dfb1014_Project-Image-6-p-800.jpg 800w, /assets/69d15a74b02c89db7a41032c-69e3cda23ba3ec9c9dfb1014_Project-Image-6.jpg 1032w" className="work-image _06" />
                            <div className="work-image-overlay"></div>
                          </Link>
                          <div className="work-content-flex">
                            <div className="work-details-wrap">
                              <Link to="/projects/brand-orbit" className="work-name">
                                Brand Orbit
                              </Link>
                              <div className="work-services">
                                UI/UX DESIGN
                              </div>
                            </div>
                            <div className="work-timeline-wrap">
                              <div className="work-timeline">
                                2020
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="projects-bg-wrap">
            <img src="/assets/69b747d3970e13a73927e483-69e1430d57d2238d36e80fec_Project-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69b747d3970e13a73927e483-69e1430d57d2238d36e80fec_Project-Bg-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-69e1430d57d2238d36e80fec_Project-Bg-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-69e1430d57d2238d36e80fec_Project-Bg-p-1080.jpg 1080w, /assets/69b747d3970e13a73927e483-69e1430d57d2238d36e80fec_Project-Bg.jpg 1440w" alt="BG Shape" className="projects-bg" />
          </div>
        </section>
        <section className="section testimonial">
          <div className="container">
            <div className="testimonial-title-wrapper">
              <div className="testimonial-title-grid">
                <div className="testimonial-tag-wrap">
                  <div className="section-tag">
                    <div className="section-tag-flex">
                      <div className="section-tag-text lines">
                        //
                      </div>
                      <div className="section-tag-text">
                        My Testimonials
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-title-wrap">
                  <h2 className="section-title testimonial">
                    {"We’ve "}
                    <span className="section-title-marked">
                      helped hundreds of partners, to achieve their goals and stellar feedback, is our
                    </span>
                    {" reward!"}
                  </h2>
                  <div className="testimonial-clutch-wrap">
                    <div className="testimonial-clutch-flex">
                      <img src="/assets/69b747d3970e13a73927e483-69d55f46cbbb73d7f38f3636_Clutch-Icon.svg" loading="lazy" alt="Icon" className="testimonial-clutch-icon" />
                      <div className="testimonial-clutch-details">
                        <div className="testimonial-clutch-review">
                          <div className="clutch-rating">
                            4.9/5
                          </div>
                          <div className="review-stars-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                          </div>
                        </div>
                        <div className="testimonial-clutch-text">
                          Based on 24 reviews
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-delay="3000" data-animation="slide" className="slider testimonial w-slider" data-autoplay="true" data-easing="ease" data-hide-arrows="false" data-disable-swipe="false" data-autoplay-limit="0" data-nav-spacing="3" data-duration="500" data-infinite="true">
              <div className="testimonial-slider-mask w-slider-mask">
                <div className="testimonial-slider-item w-slide">
                  <div className="single-testimonial-wrapper">
                    <div className="testimonial-contents-wrap">
                      <div className="testimonial-top-wrap">
                        <div className="testimonial-review-wrap">
                          <div className="testimonial-rating-number">
                            5.0
                          </div>
                          <div className="review-stars-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                          </div>
                        </div>
                        <p className="testimonial-details">
                          "Has been an invaluable partner in safeguarding our data and network. Their team proactive approach to threat detection has saved.”
                        </p>
                      </div>
                      <div className="testimonial-bottom-wrap">
                        <div className="testimonial-bottom-divider"></div>
                        <div className="testimonial-author-wrap">
                          <div className="testimonial-author-image-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d56d112465e13a9b736622_Testimonial-Author-Image-1.png" loading="lazy" width="140" alt="BG Shape" className="testimonial-author-image" />
                          </div>
                          <div className="testimonial-author-info-wrap">
                            <div className="testimonial-author-name">
                              Kristin Watson
                            </div>
                            <div className="testimonial-author-info">
                              Redwood Technologies
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-slider-item w-slide">
                  <div className="single-testimonial-wrapper">
                    <div className="testimonial-contents-wrap">
                      <div className="testimonial-top-wrap">
                        <div className="testimonial-review-wrap">
                          <div className="testimonial-rating-number">
                            5.0
                          </div>
                          <div className="review-stars-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                          </div>
                        </div>
                        <p className="testimonial-details">
                          "Has been an invaluable partner in safeguarding our data and network. Their team proactive approach to threat detection has saved.”
                        </p>
                      </div>
                      <div className="testimonial-bottom-wrap">
                        <div className="testimonial-bottom-divider"></div>
                        <div className="testimonial-author-wrap">
                          <div className="testimonial-author-image-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d56d112465e13a9b736622_Testimonial-Author-Image-1.png" loading="lazy" width="140" alt="Black and white portrait of a young person with curly hair wearing a shirt with the word 'folios' printed on it." className="testimonial-author-image" />
                          </div>
                          <div className="testimonial-author-info-wrap">
                            <div className="testimonial-author-name">
                              Kristin Watson
                            </div>
                            <div className="testimonial-author-info">
                              Redwood Technologies
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-slider-item w-slide">
                  <div className="single-testimonial-wrapper">
                    <div className="testimonial-contents-wrap">
                      <div className="testimonial-top-wrap">
                        <div className="testimonial-review-wrap">
                          <div className="testimonial-rating-number">
                            5.0
                          </div>
                          <div className="review-stars-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                          </div>
                        </div>
                        <p className="testimonial-details">
                          "Has been an invaluable partner in safeguarding our data and network. Their team proactive approach to threat detection has saved.”
                        </p>
                      </div>
                      <div className="testimonial-bottom-wrap">
                        <div className="testimonial-bottom-divider"></div>
                        <div className="testimonial-author-wrap">
                          <div className="testimonial-author-image-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d56d112465e13a9b736622_Testimonial-Author-Image-1.png" loading="lazy" width="140" alt="Black and white portrait of a young person with curly hair wearing a shirt with the word 'folios' printed on it." className="testimonial-author-image" />
                          </div>
                          <div className="testimonial-author-info-wrap">
                            <div className="testimonial-author-name">
                              Kristin Watson
                            </div>
                            <div className="testimonial-author-info">
                              Redwood Technologies
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-slider-item w-slide">
                  <div className="single-testimonial-wrapper">
                    <div className="testimonial-contents-wrap">
                      <div className="testimonial-top-wrap">
                        <div className="testimonial-review-wrap">
                          <div className="testimonial-rating-number">
                            5.0
                          </div>
                          <div className="review-stars-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69b747d3970e13a73927e483-69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                          </div>
                        </div>
                        <p className="testimonial-details">
                          "Has been an invaluable partner in safeguarding our data and network. Their team proactive approach to threat detection has saved.”
                        </p>
                      </div>
                      <div className="testimonial-bottom-wrap">
                        <div className="testimonial-bottom-divider"></div>
                        <div className="testimonial-author-wrap">
                          <div className="testimonial-author-image-wrap">
                            <img src="/assets/69b747d3970e13a73927e483-69d56d112465e13a9b736622_Testimonial-Author-Image-1.png" loading="lazy" width="140" alt="Black and white portrait of a young person with curly hair wearing a shirt with the word 'folios' printed on it." className="testimonial-author-image" />
                          </div>
                          <div className="testimonial-author-info-wrap">
                            <div className="testimonial-author-name">
                              Kristin Watson
                            </div>
                            <div className="testimonial-author-info">
                              Redwood Technologies
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="display-none w-slider-arrow-left">
                <div className="w-icon-slider-left"></div>
              </div>
              <div className="display-none w-slider-arrow-right">
                <div className="w-icon-slider-right"></div>
              </div>
              <div className="slide-nav testimonial-slide-dots w-slider-nav w-round"></div>
            </div>
            <div className="display-none w-embed">
              {">"}
            </div>
          </div>
          <div className="testimonial-bg-wrap">
            <img src="/assets/69b747d3970e13a73927e483-69e1402f9322344a5d04ce6e_Testimonial-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69b747d3970e13a73927e483-69e1402f9322344a5d04ce6e_Testimonial-Bg-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-69e1402f9322344a5d04ce6e_Testimonial-Bg-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-69e1402f9322344a5d04ce6e_Testimonial-Bg-p-1080.jpg 1080w, /assets/69b747d3970e13a73927e483-69e1402f9322344a5d04ce6e_Testimonial-Bg.jpg 1440w" alt="BG Shape" className="testimonial-bg" />
          </div>
        </section>
        <section className="section faq">
          <div className="container">
            <div className="section-title-wrapper">
              <div className="section-title-grid">
                <div className="section-title-tag-wrap">
                  <div className="section-tag">
                    <div className="section-tag-flex">
                      <div className="section-tag-text lines">
                        //
                      </div>
                      <div className="section-tag-text">
                        FAQ
                      </div>
                    </div>
                  </div>
                </div>
                <div className="section-title-wrap faq">
                  <h2 className="section-title">
                    {"Frequently "}
                    <span className="section-title-marked">
                      Asked
                    </span>
                    {" Questions!"}
                  </h2>
                </div>
                <div className="section-title-btn-wrapper">
                  <div className="section-title-btn-wrap">
                    <a href="about-me.html" className="primary-button w-inline-block">
                      <div className="primary-button-flex">
                        <div className="primary-button-text-wrap">
                          <div className="primary-button-text">
                            Know More
                          </div>
                          <div className="primary-button-text absolute">
                            Know More
                          </div>
                        </div>
                        <div className="primary-button-arrow-wrap">
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow" />
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow-absolute" />
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <Faq />
          </div>
          <div className="faq-bg-wrap">
            <img src="/assets/69b747d3970e13a73927e483-69e14078854e5449a9fbc7d4_Faq-Bg.jpg" loading="lazy" sizes="100vw" srcSet="/assets/69b747d3970e13a73927e483-69e14078854e5449a9fbc7d4_Faq-Bg-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-69e14078854e5449a9fbc7d4_Faq-Bg-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-69e14078854e5449a9fbc7d4_Faq-Bg-p-1080.jpg 1080w, /assets/69b747d3970e13a73927e483-69e14078854e5449a9fbc7d4_Faq-Bg.jpg 1440w" alt="BG Shape" className="faq-bg" />
          </div>
        </section>
        <section className="section contact-us">
          <div className="container">
            <div className="section-title-wrapper">
              <div className="section-title-grid">
                <div className="section-title-tag-wrap">
                  <div className="section-tag">
                    <div className="section-tag-flex">
                      <div className="section-tag-text lines">
                        //
                      </div>
                      <div className="section-tag-text">
                        Get In Touch
                      </div>
                    </div>
                  </div>
                </div>
                <div className="section-title-wrap contact">
                  <h2 className="section-title">
                    {"Ready "}
                    <span className="section-title-marked">
                      to Create Something Great
                    </span>
                    {" Together?"}
                  </h2>
                </div>
                <div className="section-title-btn-wrapper">
                  <div className="section-title-btn-wrap">
                    <a href="about-me.html" className="primary-button w-inline-block">
                      <div className="primary-button-flex">
                        <div className="primary-button-text-wrap">
                          <div className="primary-button-text">
                            Know More
                          </div>
                          <div className="primary-button-text absolute">
                            Know More
                          </div>
                        </div>
                        <div className="primary-button-arrow-wrap">
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow" />
                          <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow-absolute" />
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-us-wrapper">
              <div data-w-id="3dd807a0-3341-e87f-c8ea-19d8c3bc9d7b" style={{ WebkitTransform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", MozTransform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", msTransform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)", opacity: "0", filter: "blur(5px)" }} className="contact-us-contents">
                <div className="contact-title-wrap">
                  <h3 className="contact-title">
                    Reach Out To Me!
                  </h3>
                </div>
                <div className="contact-form-wrap">
                  <form id="email-form" name="email-form" data-name="Email Form" method="get" className="contact-form-contents" onSubmit={event => event.preventDefault()} data-wf-page-id="69b747d4970e13a73927e4a1" data-wf-element-id="c324d047-b89c-1bf9-055c-f80233ecb549" data-turnstile-sitekey="0x4AAAAAAAQTptj2So4dx43e">
                    <div className="contact-form-grid">
                      <div className="single-contact-field-wrap">
                        <label htmlFor="name" className="contact-field-label">
                          {"Full Name "}
                          <span className="field-label-star">
                            *
                          </span>
                        </label>
                        <input className="contact-field w-input" maxLength={256} name="name" data-name="Name" placeholder="Your full name" type="text" id="name" />
                      </div>
                      <div className="single-contact-field-wrap">
                        <label htmlFor="email" className="contact-field-label">
                          {"Email Address "}
                          <span className="field-label-star">
                            *
                          </span>
                        </label>
                        <input className="contact-field w-input" maxLength={256} name="email" data-name="Email" placeholder="Your email address" type="email" id="email" required />
                      </div>
                      <div className="single-contact-field-wrap">
                        <label htmlFor="Subject" className="contact-field-label">
                          {"Subject "}
                          <span className="field-label-star">
                            *
                          </span>
                        </label>
                        <input className="contact-field w-input" maxLength={256} name="Subject" data-name="Subject" placeholder="Subject" type="text" id="Subject" />
                      </div>
                      <div className="single-contact-field-wrap">
                        <label htmlFor="Budget" className="contact-field-label">
                          {"Your Budget "}
                          <span className="field-label-star">
                            *
                          </span>
                        </label>
                        <input className="contact-field w-input" maxLength={256} name="Budget" data-name="Budget" placeholder="A range of budget for project" type="text" id="Budget" />
                      </div>
                    </div>
                    <div className="single-contact-field-wrap message">
                      <label htmlFor="Message" className="contact-field-label">
                        {"Message "}
                        <span className="field-label-star">
                          *
                        </span>
                      </label>
                      <textarea placeholder="Write your message here..." maxLength={5000} id="Message" name="Message" data-name="Message" className="contact-field textarea w-input" defaultValue="" />
                    </div>
                    <input type="submit" data-wait="Please wait..." className="submit-button w-button" defaultValue="Send Your Message" />
                  </form>
                  <div className="w-form-done">
                    <div>
                      Thank you! Your submission has been received!
                    </div>
                  </div>
                  <div className="w-form-fail">
                    <div>
                      Oops! Something went wrong while submitting the form.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-bg-wrap">
            <img src="/assets/69b747d3970e13a73927e483-69e140b4708917f9fc2a4aa1_Contact-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69b747d3970e13a73927e483-69e140b4708917f9fc2a4aa1_Contact-Bg-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-69e140b4708917f9fc2a4aa1_Contact-Bg-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-69e140b4708917f9fc2a4aa1_Contact-Bg-p-1080.jpg 1080w, /assets/69b747d3970e13a73927e483-69e140b4708917f9fc2a4aa1_Contact-Bg.jpg 1440w" alt="BG Shape" className="contact-bg" />
          </div>
        </section>
        <footer className="footer">
          <div className="container">
            <div className="footer-top-wrap">
              <div className="footer-top-flex">
                <a href="home.html" aria-current="page" className="footer-logo-wrap w-inline-block w--current">
                  <img loading="lazy" src="/assets/69b747d3970e13a73927e483-69bbc62634bfe644c8a93779_Main-Logo.svg" alt="Apnar" className="footer-logo" />
                </a>
                <div className="footer-social-links-wrap">
                  <a data-wf-component-id="471e2e6b-48ed-d5a4-6deb-658be8132cc7" data-wf-variant-state="base" href="https://x.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div data-wf-target={"[[[\"471e2e6b-48ed-d5a4-6deb-658be8132cc7\",\"471e2e6b-48ed-d5a4-6deb-658be8132cca\"],[\"6faa7391-1161-cb32-83d3-cac3d6388622\",\"fc7c62db-653c-75ab-cfe4-086810ff0f89\"]]]"} className="banner-social-link-bg"></div>
                  </a>
                  <a data-wf-component-id="471e2e6b-48ed-d5a4-6deb-658be8132cc7" data-wf-variant-state="base" href="https://www.linkedin.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div data-wf-target={"[[[\"471e2e6b-48ed-d5a4-6deb-658be8132cc7\",\"471e2e6b-48ed-d5a4-6deb-658be8132cca\"],[\"6faa7391-1161-cb32-83d3-cac3d6388622\",\"649eac65-1a06-190e-9540-d69d6cb810fd\"]]]"} className="banner-social-link-bg"></div>
                  </a>
                  <a data-wf-component-id="471e2e6b-48ed-d5a4-6deb-658be8132cc7" data-wf-variant-state="base" href="https://www.facebook.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div data-wf-target={"[[[\"471e2e6b-48ed-d5a4-6deb-658be8132cc7\",\"471e2e6b-48ed-d5a4-6deb-658be8132cca\"],[\"6faa7391-1161-cb32-83d3-cac3d6388622\",\"fc7c62db-653c-75ab-cfe4-086810ff0f8a\"]]]"} className="banner-social-link-bg"></div>
                  </a>
                  <a data-wf-component-id="471e2e6b-48ed-d5a4-6deb-658be8132cc7" data-wf-variant-state="base" href="https://www.instagram.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div data-wf-target={"[[[\"471e2e6b-48ed-d5a4-6deb-658be8132cc7\",\"471e2e6b-48ed-d5a4-6deb-658be8132cca\"],[\"6faa7391-1161-cb32-83d3-cac3d6388622\",\"fc7c62db-653c-75ab-cfe4-086810ff0f8c\"]]]"} className="banner-social-link-bg"></div>
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-top-divider"></div>
            <div className="footer-bottom-wrap">
              <div className="footer-bottom-flex">
                <div className="footer-flex-left-wrap">
                  <div data-w-id="ced1393a-dce1-65e8-9d4e-4100927708a8" className="footer-contents-wrap">
                    <div className="footer-title-wrap">
                      <h4 className="footer-title">
                        Have a Project in Mind? Let’s Get to Work.
                      </h4>
                    </div>
                    <div className="footer-contacts-wrap">
                      <div className="single-footer-contact-wrap">
                        <h6 className="footer-contact-title">
                          Email Us Now:
                        </h6>
                        <div className="footer-contact-details-wrap">
                          <div className="footer-contact-details">
                            <a href="mailto:apnar@gmail.com" className="__cf_email__">{"apnar@gmail.com"}</a>
                          </div>
                        </div>
                      </div>
                      <div className="single-footer-contact-wrap">
                        <h6 className="footer-contact-title">
                          Call Us Now:
                        </h6>
                        <div className="footer-contact-details-wrap">
                          <div className="footer-contact-details">
                            (+880) 55993 88770
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="footer-flex-right-wrap">
                  <div className="footer-contents-divider"></div>
                  <div className="footer-links-wrapper">
                    <div className="footer-links-flex-wrap">
                      <div data-w-id="ced1393a-dce1-65e8-9d4e-4100927708bd" className="single-footer-links-row one">
                        <h6 className="footer-links-title">
                          Main Pages
                        </h6>
                        <div className="footer-links-row-wrap">
                          <div className="footer-links-row">
                            <a href="home.html" aria-current="page" className="single-footer-link w--current">
                              Home
                            </a>
                            <a href="about-me.html" className="single-footer-link">
                              About Me
                            </a>
                            <a href="services.html" className="single-footer-link">
                              Services
                            </a>
                            <a href="https://apnar.webflow.io/services/ui-ux-design" className="single-footer-link">
                              Service Single
                            </a>
                            <a href="contact-me.html" className="single-footer-link">
                              Contact Me
                            </a>
                          </div>
                          <div className="footer-links-row">
                            <a href="projects.html" className="single-footer-link">
                              Projects
                            </a>
                            <a href="https://apnar.webflow.io/projects/spectrum-studio" className="single-footer-link">
                              Project Single
                            </a>
                            <a href="blogs.html" className="single-footer-link">
                              Blogs
                            </a>
                            <a href="https://apnar.webflow.io/blogs/the-importance-of-responsive-design-in-2026" className="single-footer-link">
                              Blog Single
                            </a>
                          </div>
                        </div>
                      </div>
                      <div data-w-id="ced1393a-dce1-65e8-9d4e-4100927708cf" className="single-footer-links-row">
                        <h6 className="footer-links-title">
                          Useful Links
                        </h6>
                        <div className="footer-links-row">
                          <Link to="/utility-pages/style-guide" className="single-footer-link">
                            Style Guide
                          </Link>
                          <Link to="/utility-pages/license" className="single-footer-link">
                            License
                          </Link>
                          <Link to="/utility-pages/changelog" className="single-footer-link">
                            Changelog
                          </Link>
                          <Link to="/401" className="single-footer-link">
                            Protected Password
                          </Link>
                          <Link to="/404" className="single-footer-link">
                            Not Found
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="footer-copyright-wrap">
                      <div className="footer-copyright-text">
                        {"© 2026 Copyright - "}
                        <a href="home.html" aria-current="page" className="footer-copyright-link w--current">
                          Apnar
                        </a>
                        {" | "}
                        <Link to="/utility-pages/license" className="footer-copyright-link">
                          License
                        </Link>
                        {" | Powered by "}
                        <a href="https://webflow.com/" target="_blank" className="footer-copyright-link">
                          Webflow
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bg-wrap">
            <img sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69b747d3970e13a73927e483-69e140e93bcbaf708bdd2958_Footer-Bg-p-500.jpg 500w, /assets/69b747d3970e13a73927e483-69e140e93bcbaf708bdd2958_Footer-Bg-p-800.jpg 800w, /assets/69b747d3970e13a73927e483-69e140e93bcbaf708bdd2958_Footer-Bg-p-1080.jpg 1080w, /assets/69b747d3970e13a73927e483-69e140e93bcbaf708bdd2958_Footer-Bg.jpg 1440w" alt="Gradient background fading from dark blue at the bottom to black at the top." src="/assets/69b747d3970e13a73927e483-69e140e93bcbaf708bdd2958_Footer-Bg.jpg" loading="lazy" className="footer-bg" />
          </div>
        </footer>
      </div>
    </>
  );
}
