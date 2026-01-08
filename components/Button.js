import React from 'react';

export default function Button({
    children,
    type = "button",
    onClick,
    className = "",
    fullWidth = false,
    variant = "primary",
    size = "md"
}) {
    // Using design system classes
    const baseClasses = "btn";
    const sizeClasses = {
        sm: "btn-sm",
        md: "btn-md",
        lg: "btn-lg"
    };
    const variantClasses = {
        primary: "btn-primary",
        secondary: "btn-secondary",
        outline: "btn-outline",
        ghost: "btn-ghost",
        accent: "btn-accent"
    };
    const widthClass = fullWidth ? "w-full" : "";

    return (
        <button
            type={type}
            className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
