import React from 'react';

export default function Button({
    children,
    type = "button",
    onClick,
    className = "",
    fullWidth = false
}) {
    const baseClasses = "px-4 py-2 text-xs font-bold uppercase transition-all duration-150 rounded outline-none text-nord1 bg-nord14 elevation-1 hover:bg-nord7 hover:elevation-2";
    const widthClass = fullWidth ? "block w-full" : "inline-block";

    return (
        <button
            type={type}
            className={`${widthClass} ${baseClasses} ${className}`}
            onClick={onClick}
            style={{ transition: 'all .15s ease' }}
        >
            {children}
        </button>
    );
}
