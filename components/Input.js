import React from 'react';

export default function Input({
    label,
    name,
    type = "text",
    id,
    placeholder,
    required = false,
    className = "",
    ...props
}) {
    const inputId = id || name;

    return (
        <div className={`block ${className}`}>
            {label && (
                <>
                    <label htmlFor={inputId} className="capitalize text-nord6 dark:text-shadow">
                        {label}
                    </label>
                    <br />
                </>
            )}
            <input
                type={type}
                name={name}
                id={inputId}
                required={required}
                placeholder={placeholder}
                className="block w-full mt-1 border-gray-200 rounded-md shadow-sm text-nord1 bg-nord6 focus:border-gray-400 focus:ring focus:ring-nord5 focus:ring-opacity-50"
                {...props}
            />
        </div>
    );
}
