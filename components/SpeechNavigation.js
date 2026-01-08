import React, { useState, useEffect } from 'react';
import Pt from './SpeechRecognitionPt';
import Nl from './SpeechRecognitionNl';
import En from './SpeechRecognitionEn';
import { useRouter } from 'next/router';

const SpeechNavigation = () => {
  let locale = useRouter().locale;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return <>{locale === 'en' ? <En /> : locale === 'pt' ? <Pt /> : <Nl />}</>;
};

export default SpeechNavigation;
