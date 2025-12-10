export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

export function Button({ children, variant = 'primary', ...props }: ButtonProps) {
  const base = 'px-4 py-2 rounded-md font-medium transition inline-flex items-center justify-center shadow-sm';
  const variants: Record<string, string> = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500',
    secondary: 'bg-white border border-gray-200 text-gray-800 hover:bg-gray-50',
  };
  const className = `${base} ${variants[variant] ?? variants.primary}`;
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

export default Button;
