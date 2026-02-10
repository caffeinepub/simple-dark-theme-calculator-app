import { useEffect } from 'react';

type OperatorType = '+' | '-' | '×' | '÷' | null;

interface UseCalculatorKeyboardProps {
  onDigit: (digit: string) => void;
  onDecimal: () => void;
  onOperator: (operator: OperatorType) => void;
  onEquals: () => void;
  onClear: () => void;
  disabled: boolean;
}

export function useCalculatorKeyboard({
  onDigit,
  onDecimal,
  onOperator,
  onEquals,
  onClear,
  disabled,
}: UseCalculatorKeyboardProps) {
  useEffect(() => {
    if (disabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      // Prevent default for calculator keys to avoid unwanted browser behavior
      if (
        /^[0-9.]$/.test(key) ||
        ['+', '-', '*', '/', 'Enter', 'Escape', 'Backspace', '='].includes(key)
      ) {
        event.preventDefault();
      }

      // Digits
      if (/^[0-9]$/.test(key)) {
        onDigit(key);
        return;
      }

      // Decimal point
      if (key === '.') {
        onDecimal();
        return;
      }

      // Operators
      if (key === '+') {
        onOperator('+');
        return;
      }
      if (key === '-') {
        onOperator('-');
        return;
      }
      if (key === '*') {
        onOperator('×');
        return;
      }
      if (key === '/') {
        onOperator('÷');
        return;
      }

      // Equals
      if (key === 'Enter' || key === '=') {
        onEquals();
        return;
      }

      // Clear
      if (key === 'Escape' || key === 'Backspace') {
        onClear();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onDigit, onDecimal, onOperator, onEquals, onClear, disabled]);
}
