import React from 'react';

export default function Input({
    label,
    name,
    type = "text",
    id,
    placeholder,
    required = false,
    className = "",
    error = "",
    size = "md",
    ...props
}) {
    const inputId = id || name;

    // Size classes
    const sizeClasses = {
        sm: "input-sm",
        md: "",
        lg: "input-lg"
    };

    // Error state
    const errorClass = error ? "input-error" : "";

    return (
        <div className={`block ${className}`}>
            {label && (
                <label
                    htmlFor={inputId}
                    className="label"
                    style={{ color: 'var(--text-primary)' }}
                >
                    {label}
                </label>
            )}
            <input
                type={type}
                name={name}
                id={inputId}
                required={required}
                placeholder={placeholder}
                className={`input ${sizeClasses[size]} ${errorClass}`}
                {...props}
            />
            {error && (
                <p className="helper-text helper-text-error">{error}</p>
            )}
        </div>
    );
}
