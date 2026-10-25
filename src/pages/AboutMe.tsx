import { Link } from 'react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export default function AboutMe() {
  return (
    <>
      <div className="page-wrapper">
        <Navbar />
        <section className="about-banner">
          <div className="container about">
            <div className="banner-nav-wrap">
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
            <div className="about-contents-flex">
              <div data-reveal="left" className="about-me-title-wrap">
                <h1 className="about-me-title">
                  Hi! I'm a freelance UI/UX
                  <br />
                  <span className="about-me-title-space">
                    {" "}
                  </span>
                  designer - with over five years of experience.
                </h1>
              </div>
              <div data-reveal="left" className="banner-content-right-wrap">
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
            <div className="about-banner-image-wrap">
              <img src="/assets/6a04b98fcb15973bc5ededc1_Banner-Image-main.jpg" loading="lazy" sizes="(max-width: 1040px) 100vw, 1040px" srcSet="/assets/6a04b98fcb15973bc5ededc1_Banner-Image-main-p-500.jpg 500w, /assets/6a04b98fcb15973bc5ededc1_Banner-Image-main-p-800.jpg 800w, /assets/6a04b98fcb15973bc5ededc1_Banner-Image-main.jpg 1040w" alt="Man with dark curly hair and beard wearing glasses and white button-up shirt looking to the side." className="banner-image" />
            </div>
          </div>
          <div className="banner-bottom-overlay"></div>
          <img src="/assets/69e13e856634cfec971332b0_Banner-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e13e856634cfec971332b0_Banner-Bg-p-500.jpg 500w, /assets/69e13e856634cfec971332b0_Banner-Bg-p-800.jpg 800w, /assets/69e13e856634cfec971332b0_Banner-Bg-p-1080.jpg 1080w, /assets/69e13e856634cfec971332b0_Banner-Bg.jpg 1440w" alt="Abstract gradient background transitioning from dark black at the bottom to deep blue at the top." className="banner-bg-image" />
        </section>
        <section className="section experience">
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
                        My Experience
                      </div>
                    </div>
                  </div>
                </div>
                <div className="section-title-wrap experience">
                  <h2 className="section-title">
                    {"Turning "}
                    <span className="section-title-marked">
                      Knowledge Into Scalable Digital
                    </span>
                    {" Solutions."}
                  </h2>
                </div>
                <div className="section-title-btn-wrapper">
                  <div className="section-title-btn-wrap">
                    <Link to="/contact" className="primary-button w-inline-block">
                      <div className="primary-button-flex">
                        <div className="primary-button-text-wrap">
                          <div className="primary-button-text">
                            Contact Me
                          </div>
                          <div className="primary-button-text absolute">
                            Contact Me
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
            <div className="experiences-wrapper">
              <div className="experiences-flex-wrap">
                <div className="single-experience-wrap">
                  <div className="experience-content-wrap">
                    <div className="experience-title-wrapper">
                      <h4 className="experience-title">
                        Freelance UI/UX Designer
                      </h4>
                      <div className="experience-period">
                        (Feb, 2024 – Present)
                      </div>
                    </div>
                    <div className="experience-details-wrapper">
                      <p className="experience-details">
                        As a freelance designer, I oversee projects from initial concept to final delivery, focusing on creating designs that align with client objectives
                      </p>
                    </div>
                  </div>
                  <div className="experience-hover-bg"></div>
                  <div className="experience-divider-line"></div>
                </div>
                <div className="single-experience-wrap">
                  <div className="experience-content-wrap">
                    <div className="experience-title-wrapper">
                      <h4 className="experience-title">
                        Senior UI/UX Designer
                      </h4>
                      <div className="experience-period">
                        (Jan, 2023 – Jan, 2024)
                      </div>
                    </div>
                    <div className="experience-details-wrapper">
                      <p className="experience-details">
                        At Creative Tech Solutions, I led a team of designers in crafting innovative web and mobile interfaces
                      </p>
                    </div>
                  </div>
                  <div className="experience-hover-bg"></div>
                  <div className="experience-divider-line"></div>
                </div>
                <div className="single-experience-wrap">
                  <div className="experience-content-wrap">
                    <div className="experience-title-wrapper">
                      <h4 className="experience-title">
                        React Developer
                      </h4>
                      <div className="experience-period">
                        (Jun, 2022 – Dec, 2022)
                      </div>
                    </div>
                    <div className="experience-details-wrapper">
                      <p className="experience-details">
                        During my time at Innovative Web Co., I conducted user research and usability testing to ensure that designs met user needs and aligned with business goals
                      </p>
                    </div>
                  </div>
                  <div className="experience-hover-bg"></div>
                  <div className="experience-divider-line"></div>
                </div>
                <div className="single-experience-wrap">
                  <div className="experience-content-wrap">
                    <div className="experience-title-wrapper">
                      <h4 className="experience-title">
                        Intern UI/UX Designer
                      </h4>
                      <div className="experience-period">
                        (Jan, 2022 – May, 2022)
                      </div>
                    </div>
                    <div className="experience-details-wrapper">
                      <p className="experience-details">
                        At Bright Ideas Studio, I gained foundational experience in UI/UX design, assisting senior designers with various projects
                      </p>
                    </div>
                  </div>
                  <div className="experience-hover-bg"></div>
                  <div className="experience-divider-line"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="experience-bg-wrap">
            <img src="/assets/69e1413cda46ef9fa77c75f3_Experience-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e1413cda46ef9fa77c75f3_Experience-Bg-p-500.jpg 500w, /assets/69e1413cda46ef9fa77c75f3_Experience-Bg-p-800.jpg 800w, /assets/69e1413cda46ef9fa77c75f3_Experience-Bg-p-1080.jpg 1080w, /assets/69e1413cda46ef9fa77c75f3_Experience-Bg.jpg 1440w" alt="Abstract dark background with a flowing, translucent blue ribbon-like wave." className="experience-bg" />
          </div>
        </section>
        <section className="section awards">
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
                        My Awards
                      </div>
                    </div>
                  </div>
                </div>
                <div className="about-title-wrap">
                  <h3 className="about-title">
                    {"Over the years, my "}
                    <span className="about-title-italic">
                      dedication to design
                    </span>
                    {" excellence and strategic thinking has been recognized through "}
                    <span className="about-title-italic">
                      multiple industry awards
                    </span>
                    {" and honors. These "}
                    <span className="about-title-italic">
                      achievements reflect
                    </span>
                    {" my commitment to delivering "}
                    <span className="about-title-italic">
                      high-quality
                    </span>
                    {" digital experiences."}
                  </h3>
                  <Link to="/contact" className="primary-button w-inline-block">
                    <div className="primary-button-flex">
                      <div className="primary-button-text-wrap">
                        <div className="primary-button-text">
                          Let’s Talk
                        </div>
                        <div className="primary-button-text absolute">
                          Let’s Talk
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
          <div className="award-ticker-wrap">
            <div className="award-ticker-flex">
              <div className="award-ticker-item">
                <div className="single-award-wrap _01">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d53ae9439bb0704a8a_Award-Image-1.jpg" loading="lazy" alt="Abstract green melted wax or liquid dripping down against a light gray background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Web Excellence Award
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-award-wrap _02">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d5eef2fb30c460b5fe_Award-Image-2.jpg" loading="lazy" alt="Close-up view of a greenish-blue spherical object with glowing curved lines on a dark background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Developer Of The Year
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-award-wrap _01">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d58da9978db2731f60_Award-Image-3.jpg" loading="lazy" alt="Close-up of smooth, curved green tubes against a black background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Web Excellence Award
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-award-wrap _02">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d5df39a0a1d155c4bf_Award-Image-4.jpg" loading="lazy" alt="Soft glowing curved light streak in shades of blue against a dark background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Best Responsive Design
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="award-ticker-item">
                <div className="single-award-wrap _01">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d53ae9439bb0704a8a_Award-Image-1.jpg" loading="lazy" alt="Abstract green melted wax or liquid dripping down against a light gray background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Web Excellence Award
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-award-wrap _02">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d5eef2fb30c460b5fe_Award-Image-2.jpg" loading="lazy" alt="Close-up view of a greenish-blue spherical object with glowing curved lines on a dark background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Developer Of The Year
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-award-wrap _01">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d58da9978db2731f60_Award-Image-3.jpg" loading="lazy" alt="Close-up of smooth, curved green tubes against a black background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Web Excellence Award
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-award-wrap _02">
                  <div className="award-contents-wrap">
                    <div className="award-contents-top">
                      <div className="award-image-wrap">
                        <img src="/assets/69e122d5df39a0a1d155c4bf_Award-Image-4.jpg" loading="lazy" alt="Soft glowing curved light streak in shades of blue against a dark background." className="award-image" />
                      </div>
                      <div className="awards-tags-wrap">
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Product Design
                          </div>
                        </div>
                        <div className="single-award-tag">
                          <div className="awards-tag-text">
                            Robert Fox
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="award-contents-bottom">
                      <div className="award-title-wrap">
                        <h4 className="award-title">
                          Best Responsive Design
                        </h4>
                      </div>
                      <div className="award-arrow-wrap">
                        <img src="/assets/69cbed3510b8aaee53002895_Arrow-Black.svg" loading="lazy" alt="Arrow" className="award-arrow" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="awards-bg-wrap">
            <img src="/assets/69e1416dc6c5341e453577ac_Awards-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e1416dc6c5341e453577ac_Awards-Bg-p-500.jpg 500w, /assets/69e1416dc6c5341e453577ac_Awards-Bg-p-800.jpg 800w, /assets/69e1416dc6c5341e453577ac_Awards-Bg-p-1080.jpg 1080w, /assets/69e1416dc6c5341e453577ac_Awards-Bg.jpg 1440w" alt="Gradient dark blue to black background with soft light texture." className="awards-bg" />
          </div>
        </section>
        <section className="section all-testimonials">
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
                      <img src="/assets/69d55f46cbbb73d7f38f3636_Clutch-Icon.svg" loading="lazy" alt="Icon" className="testimonial-clutch-icon" />
                      <div className="testimonial-clutch-details">
                        <div className="testimonial-clutch-review">
                          <div className="clutch-rating">
                            4.9/5
                          </div>
                          <div className="review-stars-wrap">
                            <img src="/assets/69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
                            <img src="/assets/69d563bc9950b7661a2cac48_Review-Star.svg" loading="lazy" alt="Icon" className="review-star" />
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
          </div>
          <div className="all-testimonials-wrapper">
            <div className="testimonial-ticker-wrap">
              <div className="testimonial-ticker-flex _01">
                <div className="testimonial-ticker-item top">
                  <div className="testimonial-reviews-flex">
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f86848b03beb70b966_Review-Author-1.jpg" loading="lazy" alt="Black and white photo of a man in a coat standing next to a textured wall with mist or smoke surrounding him." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f85c6f892782eb675b_Review-Author-2.jpg" loading="lazy" alt="Black and white portrait of a smiling woman with straight hair wearing a blazer." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f8675ee14f4f8095ab_Review-Author-3.jpg" loading="lazy" alt="Black and white portrait of a man wearing a turtleneck and blazer looking to the side." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f857d3bb58ed6fbf25_Review-Author-4.jpg" loading="lazy" alt="Black and white blurred portrait of a woman looking upward with hair flowing sideways." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-ticker-item top">
                  <div className="testimonial-reviews-flex">
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f86848b03beb70b966_Review-Author-1.jpg" loading="lazy" alt="Black and white photo of a man in a coat standing next to a textured wall with mist or smoke surrounding him." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f85c6f892782eb675b_Review-Author-2.jpg" loading="lazy" alt="Black and white portrait of a smiling woman with straight hair wearing a blazer." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f8675ee14f4f8095ab_Review-Author-3.jpg" loading="lazy" alt="Black and white portrait of a man wearing a turtleneck and blazer looking to the side." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f857d3bb58ed6fbf25_Review-Author-4.jpg" loading="lazy" alt="Black and white blurred portrait of a woman looking upward with hair flowing sideways." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-ticker-item top">
                  <div className="testimonial-reviews-flex">
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f86848b03beb70b966_Review-Author-1.jpg" loading="lazy" alt="Black and white photo of a man in a coat standing next to a textured wall with mist or smoke surrounding him." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f85c6f892782eb675b_Review-Author-2.jpg" loading="lazy" alt="Black and white portrait of a smiling woman with straight hair wearing a blazer." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f8675ee14f4f8095ab_Review-Author-3.jpg" loading="lazy" alt="Black and white portrait of a man wearing a turtleneck and blazer looking to the side." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f857d3bb58ed6fbf25_Review-Author-4.jpg" loading="lazy" alt="Black and white blurred portrait of a woman looking upward with hair flowing sideways." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-ticker-wrap">
              <div className="testimonial-ticker-flex _02">
                <div className="testimonial-ticker-item bottom">
                  <div className="testimonial-reviews-flex">
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f866dceb3af576431d_Review-Author-5.jpg" loading="lazy" alt="Black and white portrait of a person wearing a dark turtleneck and blazer against a plain background." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f82bc92f81f0ae90a0_Review-Author-6.jpg" loading="lazy" alt="Black and white portrait of a woman with short hair, wearing a blazer, smiling gently." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f80069ba3d132d5ac1_Review-Author-7.jpg" loading="lazy" alt="Black and white portrait of a man with light hair wearing a suit and tie, looking directly at the camera." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f85c6f892782eb675b_Review-Author-2.jpg" loading="lazy" alt="Black and white portrait of a smiling woman with straight hair wearing a blazer." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-ticker-item bottom">
                  <div className="testimonial-reviews-flex">
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f866dceb3af576431d_Review-Author-5.jpg" loading="lazy" alt="Black and white portrait of a person wearing a dark turtleneck and blazer against a plain background." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f82bc92f81f0ae90a0_Review-Author-6.jpg" loading="lazy" alt="Black and white portrait of a woman with short hair, wearing a blazer, smiling gently." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f80069ba3d132d5ac1_Review-Author-7.jpg" loading="lazy" alt="Black and white portrait of a man with light hair wearing a suit and tie, looking directly at the camera." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f85c6f892782eb675b_Review-Author-2.jpg" loading="lazy" alt="Black and white portrait of a smiling woman with straight hair wearing a blazer." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-ticker-item bottom">
                  <div className="testimonial-reviews-flex">
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f866dceb3af576431d_Review-Author-5.jpg" loading="lazy" alt="Black and white portrait of a person wearing a dark turtleneck and blazer against a plain background." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f82bc92f81f0ae90a0_Review-Author-6.jpg" loading="lazy" alt="Black and white portrait of a woman with short hair, wearing a blazer, smiling gently." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f80069ba3d132d5ac1_Review-Author-7.jpg" loading="lazy" alt="Black and white portrait of a man with light hair wearing a suit and tie, looking directly at the camera." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="single-testimonial-review">
                      <div className="testimonial-review-wtap">
                        <div className="testimonial-review-details-wrap">
                          <p className="testimonial-review-details">
                            Apnar replaced three different apps we were juggling every day. Now everything — tasks, priorities.
                          </p>
                        </div>
                        <div className="testimonial-review-bottom-wrap">
                          <div className="testimonial-review-bottom-divider"></div>
                          <div className="testimonial-review-bottom-flex">
                            <div className="testimonial-review-author-wrap">
                              <img src="/assets/69dbe5f85c6f892782eb675b_Review-Author-2.jpg" loading="lazy" alt="Black and white portrait of a smiling woman with straight hair wearing a blazer." className="review-author-image" />
                              <div className="testimonial-review-author-info-wrap">
                                <div className="testimonial-review-author-name">
                                  James Carter
                                </div>
                                <div className="testimonial-review-author-info">
                                  Creative Lead at Canpy
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-review-author-logo-wrap">
                              <img src="/assets/69dbe4cb9de875c4c1ae6301_Testimonial-Author-Logo-1.svg" loading="lazy" alt="Brand Logo" className="testimonial-review-author-logo" />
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
          <div className="all-testimonial-bg-wrap">
            <img src="/assets/69e141ddbacfd2ccc4ec4fb9_Testimonial-Bg-V2.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e141ddbacfd2ccc4ec4fb9_Testimonial-Bg-V2-p-500.jpg 500w, /assets/69e141ddbacfd2ccc4ec4fb9_Testimonial-Bg-V2-p-800.jpg 800w, /assets/69e141ddbacfd2ccc4ec4fb9_Testimonial-Bg-V2-p-1080.jpg 1080w, /assets/69e141ddbacfd2ccc4ec4fb9_Testimonial-Bg-V2.jpg 1440w" alt="Abstract dark blue background with a twisting, ribbon-like gradient shape in lighter blue tones." className="all-testimonial-bg" />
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
                    <Link to="/about-me" aria-current="page" className="primary-button w-inline-block w--current">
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
            <div className="faq-wrapper">
              <div className="faq-grid-wrap">
                <div className="single-faq-wrapper">
                  <div className="faq-questions-wrap">
                    <div className="faq-contents-wrap">
                      <div className="faq-question-wrap">
                        <div className="faq-question">
                          1. How do you ensure your work aligns with our business goals and target audience?
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="faq-answer-wrapper">
                    <div className="faq-answer-wrap">
                      <p className="faq-answer">
                        All of them. I collaborate with creative agencies, fast -growing startups, and passionate individuals looking to build something impactful.
                      </p>
                    </div>
                  </div>
                  <div className="faq-icon-wrapper">
                    <div className="faq-icon-wrap">
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba765bc5260805dba489_Faq-Plus.svg" className="faq-plus" />
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba76340b652e1d52aa56_Faq-Minus.svg" className="faq-minus" />
                    </div>
                  </div>
                </div>
                <div className="single-faq-wrapper">
                  <div className="faq-questions-wrap">
                    <div className="faq-contents-wrap">
                      <div className="faq-question-wrap">
                        <div className="faq-question">
                          2. Do you handle both design and development —or just one?
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="faq-answer-wrapper">
                    <div className="faq-answer-wrap">
                      <p className="faq-answer">
                        All of them. I collaborate with creative agencies, fast -growing startups, and passionate individuals looking to build something impactful.
                      </p>
                    </div>
                  </div>
                  <div className="faq-icon-wrapper">
                    <div className="faq-icon-wrap">
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba765bc5260805dba489_Faq-Plus.svg" className="faq-plus" />
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba76340b652e1d52aa56_Faq-Minus.svg" className="faq-minus" />
                    </div>
                  </div>
                </div>
                <div className="single-faq-wrapper">
                  <div className="faq-questions-wrap">
                    <div className="faq-contents-wrap">
                      <div className="faq-question-wrap">
                        <div className="faq-question">
                          3. Can you work within my brand guidelines or existing system?
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="faq-answer-wrapper">
                    <div className="faq-answer-wrap">
                      <p className="faq-answer">
                        All of them. I collaborate with creative agencies, fast -growing startups, and passionate individuals looking to build something impactful.
                      </p>
                    </div>
                  </div>
                  <div className="faq-icon-wrapper">
                    <div className="faq-icon-wrap">
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba765bc5260805dba489_Faq-Plus.svg" className="faq-plus" />
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba76340b652e1d52aa56_Faq-Minus.svg" className="faq-minus" />
                    </div>
                  </div>
                </div>
                <div className="single-faq-wrapper">
                  <div className="faq-questions-wrap">
                    <div className="faq-contents-wrap">
                      <div className="faq-question-wrap">
                        <div className="faq-question">
                          4. What does your design and development process look like?
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="faq-answer-wrapper">
                    <div className="faq-answer-wrap">
                      <p className="faq-answer">
                        All of them. I collaborate with creative agencies, fast -growing startups, and passionate individuals looking to build something impactful.
                      </p>
                    </div>
                  </div>
                  <div className="faq-icon-wrapper">
                    <div className="faq-icon-wrap">
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba765bc5260805dba489_Faq-Plus.svg" className="faq-plus" />
                      <img loading="lazy" alt="Icon" src="/assets/69d2ba76340b652e1d52aa56_Faq-Minus.svg" className="faq-minus" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="faq-bg-wrap">
            <img src="/assets/69e14078854e5449a9fbc7d4_Faq-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e14078854e5449a9fbc7d4_Faq-Bg-p-500.jpg 500w, /assets/69e14078854e5449a9fbc7d4_Faq-Bg-p-800.jpg 800w, /assets/69e14078854e5449a9fbc7d4_Faq-Bg-p-1080.jpg 1080w, /assets/69e14078854e5449a9fbc7d4_Faq-Bg.jpg 1440w" alt="BG Shape" className="faq-bg" />
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
