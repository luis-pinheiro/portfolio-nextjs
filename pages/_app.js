import React, { useState } from 'react';
import { DefaultSeo } from 'next-seo';
import Switch from './../components/Switch2';
import 'tailwindcss/tailwind.css';
import '../styles/globals.css';
import SpeechNavigation from './../components/SpeechNavigation';
import SwitchToEn from '../components/SwitchToEn';
import SwitchToPt from '../components/SwitchToPt';
import SwitchToNl from '../components/SwitchToNl';
import FloatingButton from './../components/FloatingButton';
import { AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }) {
  const [isToggled, setIsToggled] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [firstShowNav, setFirstShowNav] = useState(false);
  const router = useRouter();

  if (!firstShowNav) {
    setTimeout(() => {
      setShowNav(false);
      setFirstShowNav(true);
    }, 2000);
  }

  function handleExitComplete() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0 });
    }
  }

  return (
    <div
      className={`relative flex flex-col justify-center min-h-screen align-middle
       ${isToggled ? 'dark' : ''} bg-premium-gradient`}
    >
      {/* Floating Orbs Background */}
      <div className="floating-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="orb orb-4"></div>
      </div>
      {/* Grid Pattern Overlay */}
      <div className="grid-pattern"></div>
      <DefaultSeo
        titleTemplate="%s | Luis Pinheiro"
        defaultTitle="Luis Pinheiro | E-commerce Developer"
        description="Expert E-commerce Developer specializing in Shopify, Next.js, and Headless Commerce solutions."
        openGraph={{
          type: 'website',
          locale: 'en_US',
          url: 'https://luispinheiro.dev/',
          site_name: 'Luis Pinheiro Portfolio',
        }}
        twitter={{
          handle: '@luispinheiro',
          site: '@luispinheiro',
          cardType: 'summary_large_image',
        }}
      />
      <div>
        <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
          <Component {...pageProps} key={router.route} />
        </AnimatePresence>
        {showNav && (
          <div>
            <Switch isToggled={isToggled} onToggle={() => setIsToggled(!isToggled)} setShowNav={setShowNav} />

            <SwitchToPt setShowNav={setShowNav} />
            <SwitchToNl setShowNav={setShowNav} />
            <SwitchToEn setShowNav={setShowNav} />
            <SpeechNavigation setShowNav={setShowNav} />
          </div>
        )}

        <FloatingButton showNav={showNav} setShowNav={setShowNav} />
      </div>
    </div>
  );
}

export default MyApp;
