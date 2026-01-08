import React from 'react';

export default function ServiceCard({ title, description, icon }) {
    return (
        <div className="card card-elevated group cursor-pointer" style={{
            background: 'var(--bg-secondary)',
            borderColor: 'var(--border-subtle)'
        }}>
            <div
                className="flex items-center justify-center w-12 h-12 mb-4 text-white rounded-xl transition-all duration-300 group-hover:scale-110"
                style={{
                    background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-500))',
                    boxShadow: 'var(--shadow-glow-primary)'
                }}
            >
                {icon}
            </div>
            <h3
                className="h5 mb-2"
                style={{ color: 'var(--text-primary)' }}
            >
                {title}
            </h3>
            <p
                className="text-body-sm"
                style={{ color: 'var(--text-secondary)' }}
            >
                {description}
            </p>
        </div>
    );
}
