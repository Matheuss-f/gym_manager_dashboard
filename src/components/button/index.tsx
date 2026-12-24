import type { ReactNode } from 'react';

interface ButtonProps {
  text: string;
  onClick: () => void;
  icon?: ReactNode;
  size?: 'small' | 'medium' | 'large';
  variant?: 'contained' | 'outlined' | 'text';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

function Button({
  text,
  onClick,
  icon,
  size = 'medium',
  variant = 'contained',
  disabled = false,
  type = 'button',
}: ButtonProps) {
  const baseStyles =
    'flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50';

  const variants = {
    contained: 'bg-primary text-white hover:bg-primary-hover',
    outlined:
      'border border-primary bg-transparent text-primary hover:bg-primary/10',
    text: 'bg-transparent text-primary hover:bg-primary/10',
  };

  const sizes = {
    small: 'px-3 py-2 text-xs',
    medium: 'px-4 py-2.5 text-sm',
    large: 'px-6 py-3 text-sm',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]}`}
    >
      {icon}
      {text}
    </button>
  );
}

export default Button;
