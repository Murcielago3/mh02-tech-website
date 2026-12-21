import { useEffect, useRef, useState } from 'react';
import './LiveDemo.css';

export const DEMO_ORIGIN = import.meta.env.VITE_DEMO_ORIGIN || 'https://demo-dashboard.studiomh02.com';
/* `?as=admin` signs the visitor straight in as the seeded admin (see the
   demo repo's router), so nobody has to type credentials. */
export const DEMO_URL = `${DEMO_ORIGIN}/#/login?as=admin`;

/* The app's sidebar layout needs a desktop-width viewport, so the iframe is
   always rendered at this size and scaled down to fit the column. */
const APP_W = 1280;
const APP_H = 800;

/**
 * The real, standalone demo app (all data in the visitor's localStorage),
 * embedded in browser chrome that matches the AppFrame preview.
 */
const LiveDemo = ({ onClose }) => {
  const boxRef = useRef(null);
  const [scale, setScale] = useState(0.85);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / APP_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="live">
      <div className="live__chrome">
        <span className="live__lights" aria-hidden="true"><i /><i /><i /></span>
        <span className="live__url">
          <span className="live__url-lock" aria-hidden="true">🔒</span>
          <span className="live__url-txt mono">demo-dashboard.studiomh02.com</span>
        </span>
        <div className="live__actions">
          <a className="live__btn mono" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
            Open in new tab ↗
          </a>
          <button type="button" className="live__btn live__btn--dark mono" onClick={onClose}>
            Back to tour
          </button>
        </div>
      </div>

      {/* data-lenis-prevent: let wheel/touch scroll the app, not the page */}
      <div
        className="live__viewport"
        ref={boxRef}
        style={{ height: APP_H * scale }}
        data-lenis-prevent
      >
        {!loaded && (
          <div className="live__loading mono" aria-live="polite">
            <span className="live__spinner" aria-hidden="true" /> Loading the demo…
          </div>
        )}
        <iframe
          className="live__frame"
          src={DEMO_URL}
          title="MH02 Dashboard live demo"
          width={APP_W}
          height={APP_H}
          style={{ transform: `scale(${scale})`, opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          allow="clipboard-write"
        />
      </div>
    </div>
  );
};

export default LiveDemo;
