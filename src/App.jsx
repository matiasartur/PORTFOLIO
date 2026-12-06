import { useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Highlights from './components/Highlights.jsx';
import About from './components/About.jsx';
import Studio from './components/Studio.jsx';
import Stack from './components/Stack.jsx';
import Repos from './components/Repos.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ContactModal from './components/ContactModal.jsx';
import { useGithubRepos } from './hooks/useGithubRepos.js';
import { useSpotlight } from './hooks/useSpotlight.js';

export default function App() {
  const repos = useGithubRepos();
  const [contactOpen, setContactOpen] = useState(false);
  useSpotlight('.tile, .repo');

  const openContact = () => setContactOpen(true);

  return (
    <>
      <Nav onHire={openContact} />
      <Hero />
      <Highlights />
      <About repoCount={repos.length} />
      <Studio />
      <Stack />
      <Repos repos={repos} />
      <Contact onHire={openContact} />
      <Footer />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
