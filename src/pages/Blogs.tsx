import { Link } from 'react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export default function Blogs() {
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
                  Our Latest Articles.
                </h2>
              </div>
            </div>
            <div className="blog-collection-wrap">
              <div className="w-dyn-list">
                <div role="list" className="blog-grid-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-blog-post-wrap">
                      <div className="post-contents-wrap">
                        <div className="post-title-wrap">
                          <Link to="/blogs/the-importance-of-responsive-design-in-2026" className="post-title">
                            The Importance of Responsive Design in 2026.
                          </Link>
                        </div>
                        <Link to="/blogs/the-importance-of-responsive-design-in-2026" className="post-image-wrap w-inline-block">
                          <img src="/assets/69d7fd585fc463d374f62d1d_Post-Image-1.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d7fd585fc463d374f62d1d_Post-Image-1-p-500.jpg 500w, /assets/69d7fd585fc463d374f62d1d_Post-Image-1.jpg 736w" className="post-image" />
                        </Link>
                        <div className="post-bottom-wrap">
                          <div className="post-author-wrap">
                            <img src="/assets/69d7fde22a30800603099f5f_Post-Author-1.png" loading="lazy" alt="" className="post-author-image" />
                            <div className="post-author-info-wrap">
                              <div className="post-author-name">
                                Esther Howard
                              </div>
                              <div className="post-author-info">
                                Blog Writer
                              </div>
                            </div>
                          </div>
                          <div className="post-date-wrap">
                            <img src="/assets/69d9425b0aa052b376b00f74_Post-Timing.svg" loading="lazy" alt="Icon" className="post-date-icon" />
                            <div className="post-date">
                              Apr 10, 2026
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-blog-post-wrap">
                      <div className="post-contents-wrap">
                        <div className="post-title-wrap">
                          <Link to="/blogs/ui-ux-trends-that-will-shape-the-future" className="post-title">
                            UI/UX Trends That Will Shape the Future.
                          </Link>
                        </div>
                        <Link to="/blogs/ui-ux-trends-that-will-shape-the-future" className="post-image-wrap w-inline-block">
                          <img src="/assets/69d7fd34a1989c62024fd768_Post-Image-2.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d7fd34a1989c62024fd768_Post-Image-2-p-500.jpg 500w, /assets/69d7fd34a1989c62024fd768_Post-Image-2.jpg 736w" className="post-image" />
                        </Link>
                        <div className="post-bottom-wrap">
                          <div className="post-author-wrap">
                            <img src="/assets/69d7fdeda836315c782f9b9d_Post-Author-2.png" loading="lazy" alt="" className="post-author-image" />
                            <div className="post-author-info-wrap">
                              <div className="post-author-name">
                                Ralph Edwards
                              </div>
                              <div className="post-author-info">
                                Blog Writer
                              </div>
                            </div>
                          </div>
                          <div className="post-date-wrap">
                            <img src="/assets/69d9425b0aa052b376b00f74_Post-Timing.svg" loading="lazy" alt="Icon" className="post-date-icon" />
                            <div className="post-date">
                              Apr 10, 2026
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-blog-post-wrap">
                      <div className="post-contents-wrap">
                        <div className="post-title-wrap">
                          <Link to="/blogs/how-design-is-transforming-digital-experiences" className="post-title">
                            How Design Is Transforming Digital Experiences
                          </Link>
                        </div>
                        <Link to="/blogs/how-design-is-transforming-digital-experiences" className="post-image-wrap w-inline-block">
                          <img src="/assets/69d7fce62011eb9a553981d3_Post-Image-3.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d7fce62011eb9a553981d3_Post-Image-3-p-500.jpg 500w, /assets/69d7fce62011eb9a553981d3_Post-Image-3.jpg 736w" className="post-image" />
                        </Link>
                        <div className="post-bottom-wrap">
                          <div className="post-author-wrap">
                            <img src="/assets/69d7fdf78c9682e228b3414f_Post-Author-3.png" loading="lazy" alt="" className="post-author-image" />
                            <div className="post-author-info-wrap">
                              <div className="post-author-name">
                                Liam Carter
                              </div>
                              <div className="post-author-info">
                                Blog Writer
                              </div>
                            </div>
                          </div>
                          <div className="post-date-wrap">
                            <img src="/assets/69d9425b0aa052b376b00f74_Post-Timing.svg" loading="lazy" alt="Icon" className="post-date-icon" />
                            <div className="post-date">
                              Apr 10, 2026
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-blog-post-wrap">
                      <div className="post-contents-wrap">
                        <div className="post-title-wrap">
                          <Link to="/blogs/the-power-of-minimalism-in-web-design" className="post-title">
                            The Power of Minimalism in Web Design.
                          </Link>
                        </div>
                        <Link to="/blogs/the-power-of-minimalism-in-web-design" className="post-image-wrap w-inline-block">
                          <img src="/assets/69d7faadfcf37ffb7fc6a74f_Post-Image-4.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d7faadfcf37ffb7fc6a74f_Post-Image-4-p-500.jpg 500w, /assets/69d7faadfcf37ffb7fc6a74f_Post-Image-4.jpg 736w" className="post-image" />
                        </Link>
                        <div className="post-bottom-wrap">
                          <div className="post-author-wrap">
                            <img src="/assets/69d7fdffbad2fd55d28672fa_Post-Author-4.png" loading="lazy" alt="" className="post-author-image" />
                            <div className="post-author-info-wrap">
                              <div className="post-author-name">
                                Dianne Russell
                              </div>
                              <div className="post-author-info">
                                Blog Writer
                              </div>
                            </div>
                          </div>
                          <div className="post-date-wrap">
                            <img src="/assets/69d9425b0aa052b376b00f74_Post-Timing.svg" loading="lazy" alt="Icon" className="post-date-icon" />
                            <div className="post-date">
                              Apr 10, 2026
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
          <div className="inner-banner-bg-wrap">
            <img src="/assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-500.jpg 500w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-800.jpg 800w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-1080.jpg 1080w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg.jpg 1440w" alt="Gradient background transitioning from deep black to dark blue." className="inner-banner-bg-image" />
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
