import { Link } from 'react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Faq } from '../components/layout/Faq';

export default function SpectrumStudio() {
  return (
    <>
      <div className="page-wrapper">
        <Navbar />
        <section className="inner-banner">
          <div className="container">
            <div className="inner-banner-nav">
              <div className="banner-navbar">
                <div className="banner-nav-flex">
                  <Link to="/" className="banner-logo-wrap w-inline-block">
                    <img loading="lazy" src="/assets/69bbc62634bfe644c8a93779_Main-Logo.svg" alt="Apnar" className="banner-logo" />
                  </Link>
                  <div className="banner-nav-right">
                    <Link to="/contact" className="secondary-button w-inline-block">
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
                          <img loading="lazy" src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" alt="Arrow" className="secondary-button-arrow" />
                          <img loading="lazy" src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" alt="Arrow" className="secondary-button-arrow-absolute" />
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="inner-banner-content-wrap">
              <div className="inner-banner-title-wrap">
                <h2 className="inner-banner-title">
                  Spectrum Studio
                </h2>
              </div>
            </div>
            <div className="project-single-cards-wrap">
              <div className="project-single-grid-wrap">
                <div className="project-single-details-wrap">
                  <div className="project-single-details-content">
                    <div className="project-single-details w-richtext">
                      <h4>
                        // OVERVIEW
                      </h4>
                      <ul role="list">
                        <li>
                          Lumino is an online marketplace specializing in artisanal home decor and fashion accessories
                        </li>
                        <li>
                          The client needed a visually appealing, easy-to-navigate e-commerce platform that would highlight their unique products while providing a seamless shopping experience
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="project-single-details-wrap">
                  <div className="project-single-details-content">
                    <div className="project-single-details w-richtext">
                      <h4>
                        // CHALLENGES
                      </h4>
                      <ul role="list">
                        <li>
                          Creating a cohesive brand identity that reflects the artisanal nature of the products
                        </li>
                        <li>
                          Ensuring a responsive design that works flawlessly across all devices
                        </li>
                        <li>
                          Integrating a secure and user-friendly checkout process
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="project-single-details-wrap">
                  <div className="project-single-details-content">
                    <div className="project-single-details w-richtext">
                      <h4>
                        // SOLUTIONS
                      </h4>
                      <ul role="list">
                        <li>
                          Designed a custom UI/UX using Figma that emphasizes the brand’s aesthetic through clean layouts, elegant typography, and high-quality imagery
                        </li>
                        <li>
                          Developed the website with React, ensuring it is fully responsive and optimized for both desktop and mobile users
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="project-single-details-wrap">
                  <div className="project-single-details-content">
                    <div className="project-single-details w-richtext">
                      <h4>
                        // RESULTS
                      </h4>
                      <ul role="list">
                        <li>
                          Increased user engagement with a 30% boost in time spent on the site
                        </li>
                        <li>
                          A 20% increase in conversion rates within the first quarter post-launch
                        </li>
                        <li>
                          Positive feedback from customers praising the ease of navigation and overall shopping experience
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-reveal="bottom" className="project-single-image-wrap">
              <img src="/assets/69d1605a567f647cc676887b_Project-Single-Image-1.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d1605a567f647cc676887b_Project-Single-Image-1-p-500.jpg 500w, /assets/69d1605a567f647cc676887b_Project-Single-Image-1-p-800.jpg 800w, /assets/69d1605a567f647cc676887b_Project-Single-Image-1-p-1080.jpg 1080w, /assets/69d1605a567f647cc676887b_Project-Single-Image-1-p-1600.jpg 1600w, /assets/69d1605a567f647cc676887b_Project-Single-Image-1-p-2000.jpg 2000w, /assets/69d1605a567f647cc676887b_Project-Single-Image-1.jpg 2592w" className="project-single-image" />
            </div>
          </div>
          <div className="inner-banner-bg-wrap">
            <img src="/assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-500.jpg 500w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-800.jpg 800w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-1080.jpg 1080w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg.jpg 1440w" alt="Gradient background transitioning from deep black to dark blue." className="inner-banner-bg-image" />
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
                    <Link to="/about-me" className="primary-button w-inline-block">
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
                          <img loading="lazy" src="/assets/69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow" />
                          <img loading="lazy" src="/assets/69bbca8100e7ab79c97df7f1_Primary-Btn-Arrow.svg" alt="" className="primary-button-arrow-absolute" />
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Faq />
          </div>
          <div className="faq-bg-wrap">
            <img src="/assets/69e14078854e5449a9fbc7d4_Faq-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e14078854e5449a9fbc7d4_Faq-Bg-p-500.jpg 500w, /assets/69e14078854e5449a9fbc7d4_Faq-Bg-p-800.jpg 800w, /assets/69e14078854e5449a9fbc7d4_Faq-Bg-p-1080.jpg 1080w, /assets/69e14078854e5449a9fbc7d4_Faq-Bg.jpg 1440w" alt="Gradient background transitioning from black at the bottom to dark blue at the top." className="faq-bg" />
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
