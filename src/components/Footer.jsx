import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import TechLogo from '../assets/Tech Logo.png';
import './Footer.css';

const YEAR = new Date().getFullYear();

const DEMO_MAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=hello.tech@studiomh02.com&su=MH02%20Dashboard%20demo&body=Hi%20there%2C%0A%0AI%20would%20like%20to%20get%20a%20demo%20of%20the%20MH02%20Dashboard.%20Please%20let%20me%20know%20what%20the%20next%20steps%20are%20to%20set%20this%20up.%0A%0AThanks!';

const Footer = () => {
  const [footerHeight, setFooterHeight] = useState(0);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      setFooterHeight(entries[0].contentRect.height);
    });
    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Spacer so the fixed footer is revealed as the page scrolls away */}
      <div className="foot-spacer" style={{ height: footerHeight }} aria-hidden="true" />
      <footer className="foot" ref={footerRef}>
        <div className="foot__inner">
          {/* Top band: the one thing to do */}
          <a href={DEMO_MAIL} className="foot__cta" target="_blank" rel="noopener noreferrer">
            <span className="foot__cta-lead mono">Talk to us</span>
            <span className="foot__cta-line">
              <span className="foot__cta-mail">hello.tech@studiomh02.com</span>
              <span className="foot__cta-arrow" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </a>

          {/* Identity */}
          <div className="foot__ident">
            <div className="foot__brand">
              <img src={TechLogo} alt="MH02 Dashboard" className="foot__logo" />
              <span className="foot__ident-name">MH02 Dashboard</span>
            </div>
            <span className="foot__status"><i /> Onboarding new teams</span>
          </div>

          {/* Navigation */}
          <nav className="foot__grid" aria-label="Footer">
            <div className="foot__col">
              <span className="foot__col-h mono">Product</span>
              <a href="/#platform">Platform</a>
              <a href="/#tour">Live tour</a>
              <Link to="/product">Deep dive</Link>
            </div>
            <div className="foot__col">
              <span className="foot__col-h mono">Sales</span>
              <a href={DEMO_MAIL} target="_blank" rel="noopener noreferrer">Book a demo</a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hello.tech@studiomh02.com&su=MH02%20Dashboard%20pricing" target="_blank" rel="noopener noreferrer">Pricing enquiry</a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hello.tech@studiomh02.com&su=MH02%20Dashboard%20support" target="_blank" rel="noopener noreferrer">Support</a>
            </div>
            <div className="foot__col">
              <span className="foot__col-h mono">Company</span>
              <span>Built by STUDIOMH02</span>
              <Link to="/contact">Contact us</Link>
            </div>
          </nav>

          {/* Fine print */}
          <div className="foot__fine mono">
            <span>© {YEAR} STUDIOMH02 · All rights reserved</span>
            <span>MH02 Dashboard · V2</span>
          </div>
        </div>

        {/* Full-width wordmark, cropped by the bottom edge */}
        <div className="foot__ghost" aria-hidden="true">MH02</div>
      </footer>
    </>
  );
};

export default Footer;
