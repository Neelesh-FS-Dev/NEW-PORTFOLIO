import { Link } from 'react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export default function ContactMe() {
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
                    <Link to="/contact" aria-current="page" className="secondary-button w-inline-block w--current">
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
                  Ready To Collaborate? Tell Me About Your Project!
                </h2>
              </div>
            </div>
            <div data-reveal="bottom" className="contact-us-wrapper">
              <div className="contact-us-contents">
                <div className="contact-title-wrap">
                  <h3 className="contact-title">
                    Reach Out To Me!
                  </h3>
                </div>
                <div className="contact-form-wrap">
                  <form id="email-form" name="email-form" data-name="Email Form" method="get" className="contact-form-contents" onSubmit={event => event.preventDefault()}>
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
                    <input type="submit" className="submit-button w-button" defaultValue="Send Your Message" />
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
          <div className="inner-banner-bg-wrap">
            <img src="/assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg.jpg" loading="lazy" sizes="(max-width: 1440px) 100vw, 1440px" srcSet="/assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-500.jpg 500w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-800.jpg 800w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg-p-1080.jpg 1080w, /assets/69e1425c5a560e6c2d9e34e9_Inner-Banner-Bg.jpg 1440w" alt="Gradient background transitioning from deep black to dark blue." className="inner-banner-bg-image" />
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
