import React from 'react';

// Define types for props
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  loading?: boolean;
  children: React.ReactNode;
}

// Object with CSS classes for each variant
const variantClasses = {
  primary:
    'bg-primary-600 text-white hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed',
  secondary:
    'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:bg-gray-100 disabled:text-gray-400',
  outline:
    'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:border-gray-200 disabled:text-gray-400',
  ghost:
    'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:text-gray-400',
  destructive:
    'bg-red-600 text-white hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:bg-red-300',
  link: 'bg-transparent text-primary-600 hover:text-primary-800 hover:underline focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:text-gray-400',
};

// Object with CSS classes for each size
const sizeClasses = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-6 text-base',
  xl: 'h-12 px-8 text-lg',
  icon: 'h-10 w-10 p-0',
};

// Simplified Button component
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      loading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    // Base classes that are always applied
    const baseClasses =
      'inline-flex items-center justify-center rounded-md font-medium transition-colors duration-200 focus:outline-none disabled:cursor-not-allowed';

    // Combine all classes
    const buttonClasses = [baseClasses, variantClasses[variant], sizeClasses[size], className]
      .filter(Boolean)
      .join(' ');

    return (
      <button className={buttonClasses} ref={ref} disabled={disabled || loading} {...props}>
        {loading ? (
          <div className='flex items-center gap-2'>
            {/* Simple CSS spinner */}
            <div className='animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent' />
            <span className='opacity-70'>Loading...</span>
          </div>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
