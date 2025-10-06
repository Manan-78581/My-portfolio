import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Contact from '../components/Contact'; // Ensure this is imported
import Footer from '../components/Footer';   // Ensure this is imported

export default function Home() {
  return (
    <>
      <Head>
        <title>Manan kathuria | Full-Stack Developer Portfolio</title>
        <meta name="description" content="Alex Johnson's professional portfolio showcasing full-stack development skills and projects." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />
      <main>
        {/* All your main sections go inside the <main> tag */}
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact /> {/* Render the Contact component here */}
      </main>
      {/* The Footer is typically outside the <main> tag for full-width styling */}
      <Footer /> {/* Render the Footer component here */}
    </>
  );
}
