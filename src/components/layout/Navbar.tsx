import { NavItem } from './NavItem';

export function Navbar() {
  return (
        <div className="navbar w-nav" role="banner">
          <div className="container">
            <div className="nav-bg-wrap">
              <div className="nav-flex-wrap">
                <NavItem to="/" end className="main-logo-wrap w-nav-brand">
                  <img loading="lazy" src="/assets/69bbc62634bfe644c8a93779_Main-Logo.svg" alt="Apnar" className="main-logo" />
                </NavItem>
                <div className="navbar-links-wraper">
                  <div className="navbar-links-wrap">
                    <div className="nav-links-flex">
                      <NavItem to="/about-me" className="single-nav-link w-inline-block">
                        <div>
                          About
                        </div>
                      </NavItem>
                      <NavItem to="/service" className="single-nav-link w-inline-block">
                        <div>
                          Services
                        </div>
                      </NavItem>
                      <NavItem to="/projects" className="single-nav-link w-inline-block">
                        <div>
                          Works
                        </div>
                      </NavItem>
                      <NavItem to="/blogs" className="single-nav-link w-inline-block">
                        <div>
                          Blogs
                        </div>
                      </NavItem>
                      <NavItem to="/contact" className="single-nav-link w-inline-block">
                        <div>
                          Contact
                        </div>
                      </NavItem>
                    </div>
                  </div>
                </div>
                <div className="navbar-right-wrap">
                  <NavItem to="/about-me" className="primary-button w-inline-block">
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
                  </NavItem>
                  <div className="hamburger-menu-wrapper w-nav-button" role="button" tabIndex={0} aria-label="Open menu" aria-expanded="false">
                    <div className="hamburger-menu-icon"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
}
