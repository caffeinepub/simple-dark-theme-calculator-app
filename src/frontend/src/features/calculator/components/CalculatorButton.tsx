import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface CalculatorButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'operator' | 'equals' | 'secondary';
}

const CalculatorButton = forwardRef<HTMLButtonElement, CalculatorButtonProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'h-16 rounded-xl font-semibold text-xl transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-secondary text-secondary-foreground hover:bg-secondary/80':
              variant === 'default',
            'bg-whatsapp/20 text-whatsapp hover:bg-whatsapp/30 font-bold border border-whatsapp/30':
              variant === 'operator',
            'bg-whatsapp text-white hover:bg-whatsapp-dark font-bold':
              variant === 'equals',
            'bg-muted text-muted-foreground hover:bg-muted/80':
              variant === 'secondary',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

CalculatorButton.displayName = 'CalculatorButton';

export default CalculatorButton;
