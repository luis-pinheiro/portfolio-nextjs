import React from 'react';

export default function ServiceCard({ title, description, icon }) {
    return (
        <div className="p-6 transition-all duration-300 bg-white rounded-lg shadow-md hover:shadow-2xl hover:-translate-y-2 dark:bg-nord1">
            <div className="flex items-center justify-center w-12 h-12 mb-4 text-white rounded-full bg-nord14">
                {icon}
            </div>
            <h3 className="mb-2 text-xl font-bold text-nord0 dark:text-nord6">{title}</h3>
            <p className="text-nord3 dark:text-nord4">{description}</p>
        </div>
    );
}
