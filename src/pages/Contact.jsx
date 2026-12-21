import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { IconMail, IconPhone } from '../components/Icons.jsx';
import Folder from '../components/reactbits/Folder.jsx';
import TechLogo from '../assets/Tech Logo.png';
import useSeo from '../hooks/useSeo.js';
import './Contact.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const ENQUIRY_MAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=hello.tech@studiomh02.com&su=MH02%20Dashboard%20Enquiry';

const PEOPLE = [
  { name: 'Srujan Gadgil', tel: '+919769911588', phone: '+91 97699 11588' },
  { name: 'Jaiwardhan Panwar', tel: '+919372441598', phone: '+91 93724 41598' },
];

/* A business card that slides out of the folder */
const Card = ({ name, tel, phone }) => (
  <div className="contact-paper">
    <div className="cp-top">
      <img src={TechLogo} alt="" className="cp-logo" />
      <span className="cp-brand mono">MH02 Tech</span>
    </div>
    <h4 className="cp-name">{name}</h4>
    <div className="cp-links">
      <a href={`tel:${tel}`} onClick={(e) => e.stopPropagation()}>
        <IconPhone strokeWidth={1.5} width={15} height={15} /> {phone}
      </a>
      <a href={ENQUIRY_MAIL} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
        <IconMail strokeWidth={1.5} width={15} height={15} /> hello.tech@studiomh02.com
      </a>
    </div>
  </div>
);

export default function Contact() {
  const lenis = useLenis();

  useSeo({
    title: 'Contact Us - MH02 Dashboard',
    description: "Get in touch with the MH02 Dashboard team. Call or email to book a demo and see how our studio operations platform fits your agency's workflows.",
    path: '/contact',
  });

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
  }, [lenis]);

  return (
    <main className="contact-page">
      <div className="container">
        <motion.header className="cpage__head" {...fadeUp}>
          <h1 className="contact-page__title">Talk to <em>the team.</em></h1>
          <div className="cpage__aside">
            <p className="contact-page__lead">
              Give us a call. We're happy to walk you through the platform or discuss how it can fit your studio's workflows.
            </p>
            <a className="cpage__mail mono" href={ENQUIRY_MAIL} target="_blank" rel="noopener noreferrer">
              <IconMail strokeWidth={1.5} width={15} height={15} /> hello.tech@studiomh02.com
            </a>
          </div>
        </motion.header>

        <motion.section
          className="desk"
          aria-label="Team contact cards"
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.12 }}
        >
          <div className="desk__grid" aria-hidden="true" />
          <span className="desk__ghost" aria-hidden="true">MH02</span>
          <span className="desk__hint mono"><i /> Click the folder to pull out a card</span>

          <div className="desk__folder">
            <Folder
              color="#2c9663"
              size={1}
              label={
                <span className="folder-label">
                  <span className="folder-label__title">Studio MH02</span>
                  <span className="folder-label__sub mono">Team contacts</span>
                </span>
              }
              items={PEOPLE.map((p) => <Card key={p.name} {...p} />)}
            />
          </div>
        </motion.section>
      </div>
    </main>
  );
}
