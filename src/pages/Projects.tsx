import { Link } from 'react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export default function Projects() {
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
                  My Latest Projects.
                </h2>
              </div>
            </div>
            <div className="projects-row">
              <div className="w-dyn-list">
                <div role="list" className="projects-grid-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-project-wrap">
                      <Link to="/projects/spectrum-studio" className="project-image-wrap w-inline-block">
                        <img src="/assets/69d15fcb7a46daa429bb2b51_Pjoject-Image-1.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d15fcb7a46daa429bb2b51_Pjoject-Image-1-p-500.jpg 500w, /assets/69d15fcb7a46daa429bb2b51_Pjoject-Image-1-p-800.jpg 800w, /assets/69d15fcb7a46daa429bb2b51_Pjoject-Image-1-p-1080.jpg 1080w, /assets/69d15fcb7a46daa429bb2b51_Pjoject-Image-1.jpg 1284w" className="project-image" />
                      </Link>
                      <div className="project-contents-wrap">
                        <div className="project-content-flex">
                          <Link to="/projects/spectrum-studio" className="project-name-wrap w-inline-block">
                            <div className="project-name">
                              Spectrum Studio
                            </div>
                          </Link>
                          <div className="project-service-wrap">
                            <div className="project-service-dot"></div>
                            <div className="project-service-text">
                              UI/UX DESIGN, DEVELOPMENT
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-project-wrap">
                      <Link to="/projects/studio-nova" className="project-image-wrap w-inline-block">
                        <img src="/assets/69d15fae3c28d37d549d7a0b_Pjoject-Image-2.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d15fae3c28d37d549d7a0b_Pjoject-Image-2-p-500.jpg 500w, /assets/69d15fae3c28d37d549d7a0b_Pjoject-Image-2-p-800.jpg 800w, /assets/69d15fae3c28d37d549d7a0b_Pjoject-Image-2-p-1080.jpg 1080w, /assets/69d15fae3c28d37d549d7a0b_Pjoject-Image-2.jpg 1284w" className="project-image" />
                      </Link>
                      <div className="project-contents-wrap">
                        <div className="project-content-flex">
                          <Link to="/projects/studio-nova" className="project-name-wrap w-inline-block">
                            <div className="project-name">
                              Studio Nova
                            </div>
                          </Link>
                          <div className="project-service-wrap">
                            <div className="project-service-dot"></div>
                            <div className="project-service-text">
                              UI/UX DESIGN
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-dyn-list">
                <div role="list" className="w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-project-wrap">
                      <Link to="/projects/brand-obrix" className="project-image-wrap w-inline-block">
                        <img src="/assets/69d1608567221c1a49eeff51_Project-Single-Image-3.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d1608567221c1a49eeff51_Project-Single-Image-3-p-500.jpg 500w, /assets/69d1608567221c1a49eeff51_Project-Single-Image-3-p-800.jpg 800w, /assets/69d1608567221c1a49eeff51_Project-Single-Image-3-p-1080.jpg 1080w, /assets/69d1608567221c1a49eeff51_Project-Single-Image-3-p-1600.jpg 1600w, /assets/69d1608567221c1a49eeff51_Project-Single-Image-3-p-2000.jpg 2000w, /assets/69d1608567221c1a49eeff51_Project-Single-Image-3.jpg 2592w" className="project-image" />
                      </Link>
                      <div className="project-contents-wrap">
                        <div className="project-content-flex">
                          <Link to="/projects/brand-obrix" className="project-name-wrap w-inline-block">
                            <div className="project-name">
                              Brand Orbix
                            </div>
                          </Link>
                          <div className="project-service-wrap">
                            <div className="project-service-dot"></div>
                            <div className="project-service-text">
                              UI/UX DESIGN
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-dyn-list">
                <div role="list" className="projects-grid-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-project-wrap">
                      <Link to="/projects/vision-core" className="project-image-wrap w-inline-block">
                        <img src="/assets/69d160b9d5522aa620dd7050_Project-Single-Image-4.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d160b9d5522aa620dd7050_Project-Single-Image-4-p-500.jpg 500w, /assets/69d160b9d5522aa620dd7050_Project-Single-Image-4-p-800.jpg 800w, /assets/69d160b9d5522aa620dd7050_Project-Single-Image-4-p-1080.jpg 1080w, /assets/69d160b9d5522aa620dd7050_Project-Single-Image-4-p-1600.jpg 1600w, /assets/69d160b9d5522aa620dd7050_Project-Single-Image-4-p-2000.jpg 2000w, /assets/69d160b9d5522aa620dd7050_Project-Single-Image-4.jpg 2592w" className="project-image" />
                      </Link>
                      <div className="project-contents-wrap">
                        <div className="project-content-flex">
                          <Link to="/projects/vision-core" className="project-name-wrap w-inline-block">
                            <div className="project-name">
                              Vision Core
                            </div>
                          </Link>
                          <div className="project-service-wrap">
                            <div className="project-service-dot"></div>
                            <div className="project-service-text">
                              UI/UX DESIGN
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-project-wrap">
                      <Link to="/projects/design-flow" className="project-image-wrap w-inline-block">
                        <img src="/assets/69d160cd1f09a0185e49bc82_Project-Single-Image-5.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d160cd1f09a0185e49bc82_Project-Single-Image-5-p-500.jpg 500w, /assets/69d160cd1f09a0185e49bc82_Project-Single-Image-5-p-800.jpg 800w, /assets/69d160cd1f09a0185e49bc82_Project-Single-Image-5-p-1080.jpg 1080w, /assets/69d160cd1f09a0185e49bc82_Project-Single-Image-5-p-1600.jpg 1600w, /assets/69d160cd1f09a0185e49bc82_Project-Single-Image-5-p-2000.jpg 2000w, /assets/69d160cd1f09a0185e49bc82_Project-Single-Image-5.jpg 2592w" className="project-image" />
                      </Link>
                      <div className="project-contents-wrap">
                        <div className="project-content-flex">
                          <Link to="/projects/design-flow" className="project-name-wrap w-inline-block">
                            <div className="project-name">
                              Design Flow
                            </div>
                          </Link>
                          <div className="project-service-wrap">
                            <div className="project-service-dot"></div>
                            <div className="project-service-text">
                              UI/UX DESIGN
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-dyn-list">
                <div role="list" className="w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <div data-reveal="bottom" className="single-project-wrap">
                      <Link to="/projects/brand-orbit" className="project-image-wrap w-inline-block">
                        <img src="/assets/69d160e0be5f92e66102a10e_Project-Single-Image-6.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69d160e0be5f92e66102a10e_Project-Single-Image-6-p-500.jpg 500w, /assets/69d160e0be5f92e66102a10e_Project-Single-Image-6-p-800.jpg 800w, /assets/69d160e0be5f92e66102a10e_Project-Single-Image-6-p-1080.jpg 1080w, /assets/69d160e0be5f92e66102a10e_Project-Single-Image-6-p-1600.jpg 1600w, /assets/69d160e0be5f92e66102a10e_Project-Single-Image-6-p-2000.jpg 2000w, /assets/69d160e0be5f92e66102a10e_Project-Single-Image-6.jpg 2592w" className="project-image" />
                      </Link>
                      <div className="project-contents-wrap">
                        <div className="project-content-flex">
                          <Link to="/projects/brand-orbit" className="project-name-wrap w-inline-block">
                            <div className="project-name">
                              Brand Orbit
                            </div>
                          </Link>
                          <div className="project-service-wrap">
                            <div className="project-service-dot"></div>
                            <div className="project-service-text">
                              UI/UX DESIGN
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
