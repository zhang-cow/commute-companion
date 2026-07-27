import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' && 'bg-orange-400 text-white shadow-[0_18px_60px_-30px_rgba(249,115,22,0.7)]',
        variant === 'secondary' && 'border border-pink-200 bg-white text-pink-600 hover:bg-pink-50',
        variant === 'ghost' && 'bg-pink-50 text-pink-600 hover:bg-pink-100',
        className
      )}
      {...props}
    />
  );
}
