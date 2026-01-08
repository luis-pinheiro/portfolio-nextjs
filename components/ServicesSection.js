import React from 'react';
import useTranslation from 'next-translate/useTranslation';
import ServiceCard from './ServiceCard';

// Simple SVG Icons
const Icons = {
    Shopify: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
    ),
    Next: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
    ),
    WordPress: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
    )
};

export default function ServicesSection() {
    const { t } = useTranslation('common');

    const services = [
        {
            key: 'shopify',
            icon: Icons.Shopify
        },
        {
            key: 'headless',
            icon: Icons.Next
        },
        {
            key: 'wordpress',
            icon: Icons.WordPress
        }
    ];

    return (
        <section
            className="section-padding"
            id="services"
            style={{
                background: 'var(--bg-tertiary)'
            }}
        >
            <div className="container px-4 mx-auto">
                <div className="mb-12 text-center">
                    <span
                        className="text-overline inline-block mb-4"
                        style={{ color: 'var(--color-primary-500)' }}
                    >
                        {t('common:whatIOffer') || 'What I Offer'}
                    </span>
                    <h2
                        className="h2"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        {t('servicesSection.title')}
                    </h2>
                    <p
                        className="text-lead mt-4 max-w-2xl mx-auto"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        {t('servicesSection.description')}
                    </p>
                </div>
                <div
                    className="grid md:grid-cols-2 lg:grid-cols-3"
                    style={{ gap: 'var(--space-8)' }}
                >
                    {services.map((service) => (
                        <ServiceCard
                            key={service.key}
                            title={t(`serviceList.${service.key}.title`)}
                            description={t(`serviceList.${service.key}.description`)}
                            icon={service.icon}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
