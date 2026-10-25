import { Link } from 'react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export default function UiUxTrends() {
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
              <div data-reveal="bottom" className="blog-single-title-wrapper">
                <div className="blog-info-wrapper">
                  <div className="blog-info-flex">
                    <div className="blog-info-text">
                      Technology
                    </div>
                    <div className="blog-info-dot"></div>
                    <div className="blog-info-text">
                      Apr 10, 2026
                    </div>
                  </div>
                </div>
                <div className="blog-single-title-wrap">
                  <h1 className="blog-single-title">
                    UI/UX Trends That Will Shape the Future.
                  </h1>
                </div>
              </div>
            </div>
            <div data-reveal="bottom" className="blog-single-image-wrap">
              <img src="/assets/69e3edd01e5d0c716b77bb8f_Blog-Single-Image-2.jpg" loading="lazy" alt="" sizes="100vw" srcSet="/assets/69e3edd01e5d0c716b77bb8f_Blog-Single-Image-2-p-500.jpg 500w, /assets/69e3edd01e5d0c716b77bb8f_Blog-Single-Image-2-p-800.jpg 800w, /assets/69e3edd01e5d0c716b77bb8f_Blog-Single-Image-2-p-1080.jpg 1080w, /assets/69e3edd01e5d0c716b77bb8f_Blog-Single-Image-2.jpg 1296w" className="blog-single-image" />
            </div>
            <div data-reveal="bottom" className="blog-single-details-wrap">
              <div className="blog-single-details w-richtext">
                <h4>
                  {"Manage Agency Easily & Smartly"}
                </h4>
                <p>
                  Bigger is better, especially when it come roi. we find the best opportunity to make sure you getting mush of the marketing.sustainable solutions, creating timeless structures that harmonize. Bigger better, especially roi. we find the best opportunityto make sureyou getting the most your next marketing. sustainable timeless structures that harmonize. Egestas dictum lectus diam commodo.Et tristique nunc faucibus commodo aliquet commo do quam. Id suspendisse vel in non arcu, interdum quis placerat.
                </p>
                <ul role="list">
                  <li>
                    Our Sub Brand Logos Should Exist As All Black Or All White. The Logos Should Never Be Altered.
                  </li>
                  <li>
                    Different Typeface, Or Scaled Improperly. They Should Always Maintain Their Integrity Based On The.
                  </li>
                  <li>
                    Our Photography Features The Diversity Of Our Customers We Want Them To See Themselves.
                  </li>
                  <li>
                    We Represent Our Product Functionality In Metaphorical And Beautiful Another Distinct Change Set.
                  </li>
                  <li>
                    Your Online Presence Is Often The First Impression Make Web Development And Design Services.
                  </li>
                </ul>
                <p>
                  In the ever-evolving landscape of digital design, staying ahead of trends is not just a luxury but a necessity. At [Agency Name], we pride ourselves on not just following design trends but setting them. In this blog post, we explore the emerging trends that are shaping the future of user experience (UX) design. Dark mode isn't just a fad; it's a design choice that prioritizes user comfort.
                </p>
                <figure className="w-richtext-align-floatleft w-richtext-figure-type-image">
                  <div>
                    <img alt="" src="/assets/69d7fbf2ae0e2d5c916aecdc_Post-Single-Image-1.jpg" loading="lazy" />
                  </div>
                </figure>
                <figure className="w-richtext-align-floatleft w-richtext-figure-type-image">
                  <div>
                    <img alt="" src="/assets/69d7fc07583caff4bf4320ea_Post-Single-Image-2.jpg" loading="lazy" />
                  </div>
                </figure>
                <h4>
                  Storytelling Is the Heart of Branding
                </h4>
                <p>
                  Bigger is better, especially when it come roi. we find the best opportunity to make sure you getting mush of the marketing. sustainable solutions, creating timeless structures that harmonize. Bigger better, especially roi. we find the best opportunityto make sure you getting the most your next marketing. sustainable timeless structures that harmonize. Egestas dictum lectus diam commodo.
                </p>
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
