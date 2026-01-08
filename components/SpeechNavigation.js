import React, { useState, useEffect } from 'react';
import SpeechRecognitionComponent from './SpeechRecognition';
import { useRouter } from 'next/router';

const SpeechNavigation = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return <SpeechRecognitionComponent />;
};

export default SpeechNavigation;
