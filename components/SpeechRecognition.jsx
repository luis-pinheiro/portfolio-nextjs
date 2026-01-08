import React, { useState, useEffect } from 'react';
import regeneratorRuntime from 'regenerator-runtime';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import Router, { useRouter } from 'next/router';
import '@fortawesome/fontawesome-free/css/all.css';
import { motion, AnimatePresence } from 'framer-motion';

const locales = {
    en: {
        start: 'en-US',
        listening: 'Listening...',
        howItWorks: 'How it works?',
        justSay: 'Just say:',
        commands: '"Go to [page]" or "Open [page]"',
        example: 'Example:',
        exampleCommand: '"Go to work"',
        or: 'or',
        exampleCommand2: '"Open services"',
        commandList: ['Open *', 'Go to *'],
        pages: ['home', 'about', 'work', 'services', 'contact'],
        urls: {
            home: '/',
            about: '/about',
            work: '/work',
            services: '/services',
            contact: '/contact',
        }
    },
    pt: {
        start: 'pt-PT',
        listening: 'A escutar em português.',
        howItWorks: 'Como funciona?',
        justSay: 'Diz:',
        commands: '"Vai para [pagina]" ou "Abre [pagina]"',
        example: 'Exemplo:',
        exampleCommand: ' "Abre trabalhos"',
        or: 'ou',
        exampleCommand2: ' "Vai para trabalhos"',
        commandList: ['Abre *', 'Vai para *'],
        pages: ['casa', 'sobre', 'trabalhos', 'serviços', 'contacto'],
        urls: {
            casa: '/',
            sobre: '/about',
            trabalhos: '/work',
            serviços: '/services',
            contacto: '/contact',
        }
    },
    nl: {
        start: 'nl-NL',
        listening: 'Ik luister...',
        howItWorks: 'Hoe werkt het?',
        justSay: 'Zeg gewoon:',
        commands: '"Ga naar [pagina]" of "Open [pagina]"',
        example: 'Voorbeeld:',
        exampleCommand: '"Ga naar werk"',
        or: 'of',
        exampleCommand2: '"Open diensten"',
        commandList: ['Open *', 'Ga naar *'],
        pages: ['huis', 'over', 'werk', 'diensten', 'contact'],
        urls: {
            huis: '/',
            over: '/about',
            werk: '/work',
            diensten: '/services',
            contact: '/contact',
        }
    }
};

const SpeechNavigation = () => {
    const router = useRouter();
    const currentLocale = router.locale || 'en';
    const t = locales[currentLocale] || locales['en'];

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line
        setMounted(true);
    }, []);

    const commands = [
        {
            command: t.commandList,
            callback: (redirectPage) => redirectToPage(redirectPage),
        },
    ];

    const { transcript, listening } = useSpeechRecognition({ commands });

    if (!mounted || !SpeechRecognition.browserSupportsSpeechRecognition()) {
        return null;
    }

    function redirectToPage(redirectPage) {
        const page = redirectPage.toLowerCase();
        if (t.pages.includes(page)) {
            return Router.push(t.urls[page]);
        } else {
            return alert(`Could not find page ${page}`);
        }
    }

    const variants = {
        initial: { y: 200, opacity: 0, scale: 0 },
        animate: { y: 0, opacity: 1, scale: 1, transition: { stiffness: 1000 } },
        hover: { scale: 1.3 },
        exit: { y: 200, opacity: 0, transition: { duration: 2 } },
    };

    return (
        <div id="speech" className="">
            {listening && (
                <div
                    className="fixed top-0 flex flex-col items-center justify-around w-screen h-screen bg-center bg-no-repeat bg-contain bg-opacity-90 dark:bg-nord3 bg-nord4 z-60"
                    style={{ backgroundBlendMode: 'hue' }}
                >
                    <div className="flex flex-col items-center justify-around w-screen h-screen bg-center bg-no-repeat ">
                        <h4 className="font-semibold text-7xl tangerine text-nord3 dark:text-nord5 dark:text-shadow text-center">
                            {t.listening}
                        </h4>
                        <p className={`${!listening ? 'hidden' : ''} text-4xl font-medium dark:text-shadow text-nord3 dark:text-nord6`}>
                            {' '}
                            {transcript}
                        </p>
                        <div className="items-center justify-center p-5 rounded bg-nord7 elevation-2">
                            <h5 className="text-2xl text-center text-nord2">{t.howItWorks}</h5>
                            <p className="text-center text-nord2">{t.justSay}</p>
                            <p className="text-center text-nord2">{t.commands}</p>
                            <p className="mt-2 text-xl text-center text-nord2">{t.example}</p>
                            <p className="text-center text-nord2">{t.exampleCommand}</p>
                            <p className="text-center text-nord2">{t.or}</p>
                            <p className="text-center text-nord2">{t.exampleCommand2}</p>
                        </div>
                    </div>
                </div>
            )}

            <AnimatePresence>
                <motion.button
                    onClick={() => {
                        SpeechRecognition.startListening({ language: t.start });
                    }}
                    className={`fixed flex items-center justify-center w-8 h-8  border-2 rounded-full ${!listening ? 'bg-nord3 dark:bg-nord4' : 'bg-nord11'
                        }   elevation-5 z-70   right-7 dark:text-nord3 border-nord4  text-nord4 dark:border-nord3`}
                    style={{ bottom: '274px' }}
                    variants={variants}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    transition={{ type: 'spring', stiffness: 500 }}
                    exit="exit"
                >
                    <i className="fas fa-microphone"></i>
                </motion.button>
            </AnimatePresence>

            {listening && (
                <span
                    className="fixed flex w-8 h-8 rounded-full animate-ping z-60 right-7 bg-nord11"
                    style={{ bottom: '274px' }}
                ></span>
            )}
        </div>
    );
};

export default SpeechNavigation;
