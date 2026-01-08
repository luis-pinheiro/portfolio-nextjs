import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import SpeechRecognitionComponent from './SpeechRecognition';
import * as router from 'next/router';
import SpeechRecognition from 'react-speech-recognition';

// Mock Next.js router
vi.mock('next/router', () => ({
    useRouter: vi.fn(),
    default: { push: vi.fn() }
}));

// Mock react-speech-recognition
vi.mock('react-speech-recognition', () => ({
    __esModule: true,
    default: {
        startListening: vi.fn(),
        stopListening: vi.fn(),
        browserSupportsSpeechRecognition: vi.fn().mockReturnValue(true)
    },
    useSpeechRecognition: vi.fn().mockReturnValue({
        transcript: '',
        listening: false,
        resetTranscript: vi.fn()
    })
}));

// Mock framer-motion
vi.mock('framer-motion', () => ({
    motion: {
        button: ({ children, onClick, className, style }) => (
            <button onClick={onClick} className={className} style={style}>{children}</button>
        ),
        div: ({ children, className }) => <div className={className}>{children}</div>
    },
    AnimatePresence: ({ children }) => <>{children}</>
}));

describe('SpeechRecognition Component', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders microphone button', () => {
        router.useRouter.mockReturnValue({ locale: 'en' });
        render(<SpeechRecognitionComponent />);

        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
    });

    it('starts listening when button is clicked', () => {
        router.useRouter.mockReturnValue({ locale: 'en' });
        render(<SpeechRecognitionComponent />);

        const button = screen.getByRole('button');
        fireEvent.click(button);

        expect(SpeechRecognition.startListening).toHaveBeenCalledWith({ language: 'en-US' });
    });

    it('uses correct language for PT locale', () => {
        router.useRouter.mockReturnValue({ locale: 'pt' });
        render(<SpeechRecognitionComponent />);

        const button = screen.getByRole('button');
        fireEvent.click(button);

        expect(SpeechRecognition.startListening).toHaveBeenCalledWith({ language: 'pt-PT' });
    });

    it('uses correct language for NL locale', () => {
        router.useRouter.mockReturnValue({ locale: 'nl' });
        render(<SpeechRecognitionComponent />);

        const button = screen.getByRole('button');
        fireEvent.click(button);

        expect(SpeechRecognition.startListening).toHaveBeenCalledWith({ language: 'nl-NL' });
    });
});
