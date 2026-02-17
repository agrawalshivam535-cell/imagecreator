import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3 text-xs font-bold tracking-[0.2em] transition-all duration-500 uppercase font-sans focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed rounded-full overflow-hidden group";
  
  const variants = {
    // Elegant Gold Fill with a subtle inner light
    primary: `
      bg-gold-500 text-dark-950 
      shadow-[0_0_20px_rgba(198,156,80,0.2)] 
      hover:shadow-[0_0_30px_rgba(198,156,80,0.4)] 
      hover:bg-gold-400
      border border-transparent
    `,
    // Dark Minimalist
    secondary: `
      bg-dark-800 text-gray-300 
      border border-dark-600 
      hover:border-gold-500/50 hover:text-white hover:bg-dark-700
    `,
    // Gold Outline
    outline: `
      bg-transparent text-gold-500 
      border border-gold-500/40 
      hover:bg-gold-500/10 hover:border-gold-400
    `,
    // Ghost
    ghost: "bg-transparent text-gray-500 hover:text-gold-400 hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {/* Shine Effect on Hover for Primary */}
      {variant === 'primary' && (
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      )}

      <span className="relative z-20 flex items-center gap-2">
        {isLoading ? (
          <>
            <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing
          </>
        ) : children}
      </span>
    </button>
  );
};