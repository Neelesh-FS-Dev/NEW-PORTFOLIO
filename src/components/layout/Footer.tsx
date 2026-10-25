import { Link } from 'react-router';
import { NavItem } from './NavItem';

export function Footer() {
  return (
        <footer className="footer">
          <div className="container">
            <div className="footer-top-wrap">
              <div className="footer-top-flex">
                <NavItem to="/" end className="footer-logo-wrap w-inline-block">
                  <img loading="lazy" src="/assets/69bbc62634bfe644c8a93779_Main-Logo.svg" alt="Apnar" className="footer-logo" />
                </NavItem>
                <div className="footer-social-links-wrap">
                  <a href="https://x.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div className="banner-social-link-bg"></div>
                  </a>
                  <a href="https://www.linkedin.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div className="banner-social-link-bg"></div>
                  </a>
                  <a href="https://www.facebook.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div className="banner-social-link-bg"></div>
                  </a>
                  <a href="https://www.instagram.com/" target="_blank" className="banner-social-link w-inline-block">
                    <div>
                      
                    </div>
                    <div className="banner-social-link-bg"></div>
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-top-divider"></div>
            <div className="footer-bottom-wrap">
              <div className="footer-bottom-flex">
                <div className="footer-flex-left-wrap">
                  <div className="footer-contents-wrap">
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
                      <div className="single-footer-links-row one">
                        <h6 className="footer-links-title">
                          Main Pages
                        </h6>
                        <div className="footer-links-row-wrap">
                          <div className="footer-links-row">
                            <NavItem to="/" className="single-footer-link">
                              Home
                            </NavItem>
                            <NavItem to="/about-me" className="single-footer-link">
                              About Me
                            </NavItem>
                            <NavItem to="/service" className="single-footer-link">
                              Services
                            </NavItem>
                            <Link to="/service" className="single-footer-link">
                              Service Single
                            </Link>
                            <NavItem to="/contact" className="single-footer-link">
                              Contact Me
                            </NavItem>
                          </div>
                          <div className="footer-links-row">
                            <NavItem to="/projects" className="single-footer-link">
                              Projects
                            </NavItem>
                            <Link to="/projects/spectrum-studio" className="single-footer-link">
                              Project Single
                            </Link>
                            <NavItem to="/blogs" className="single-footer-link">
                              Blogs
                            </NavItem>
                            <Link to="/blogs" className="single-footer-link">
                              Blog Single
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="single-footer-links-row">
                        <h6 className="footer-links-title">
                          Useful Links
                        </h6>
                        <div className="footer-links-row">
                          <NavItem to="/utility-pages/style-guide" className="single-footer-link">
                            Style Guide
                          </NavItem>
                          <NavItem to="/utility-pages/license" className="single-footer-link">
                            License
                          </NavItem>
                          <NavItem to="/utility-pages/changelog" className="single-footer-link">
                            Changelog
                          </NavItem>
                          <NavItem to="/401" className="single-footer-link">
                            Protected Password
                          </NavItem>
                          <NavItem to="/404" className="single-footer-link">
                            Not Found
                          </NavItem>
                        </div>
                      </div>
                    </div>
                    <div className="footer-copyright-wrap">
                      <div className="footer-copyright-text">
                        {"© 2026 Copyright - "}
                        <NavItem to="/" className="footer-copyright-link">
                          Apnar
                        </NavItem>
                        {" | "}
                        <NavItem to="/utility-pages/license" className="footer-copyright-link">
                          License
                        </NavItem>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bg-wrap">
            <img sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e140e93bcbaf708bdd2958_Footer-Bg-p-500.jpg 500w, /assets/69e140e93bcbaf708bdd2958_Footer-Bg-p-800.jpg 800w, /assets/69e140e93bcbaf708bdd2958_Footer-Bg-p-1080.jpg 1080w, /assets/69e140e93bcbaf708bdd2958_Footer-Bg.jpg 1440w" alt="Gradient background fading from dark blue at the bottom to black at the top." src="/assets/69e140e93bcbaf708bdd2958_Footer-Bg.jpg" loading="lazy" className="footer-bg" />
          </div>
        </footer>
  );
}
