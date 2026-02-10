import { useState } from 'react';
import CalculatorButton from './components/CalculatorButton';
import { evaluate, formatDisplay } from './calcEngine';
import { useCalculatorKeyboard } from './useCalculatorKeyboard';

type OperatorType = '+' | '-' | '×' | '÷' | null;

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<OperatorType>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [error, setError] = useState(false);

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setError(false);
  };

  const handleDigit = (digit: string) => {
    if (error) return;

    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const handleDecimal = () => {
    if (error) return;

    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (nextOperator: OperatorType) => {
    if (error) return;

    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const result = evaluate(previousValue, inputValue, operator);
      
      if (result === null) {
        setDisplay('Error');
        setError(true);
        setPreviousValue(null);
        setOperator(null);
        return;
      }

      setDisplay(formatDisplay(result));
      setPreviousValue(result);
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const handleEquals = () => {
    if (error) return;

    const inputValue = parseFloat(display);

    if (previousValue !== null && operator) {
      const result = evaluate(previousValue, inputValue, operator);
      
      if (result === null) {
        setDisplay('Error');
        setError(true);
        setPreviousValue(null);
        setOperator(null);
        return;
      }

      setDisplay(formatDisplay(result));
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  };

  // Keyboard support
  useCalculatorKeyboard({
    onDigit: handleDigit,
    onDecimal: handleDecimal,
    onOperator: handleOperator,
    onEquals: handleEquals,
    onClear: handleClear,
    disabled: false,
  });

  return (
    <div className="w-full max-w-sm">
      <div className="bg-card rounded-2xl shadow-2xl p-6 space-y-6">
        {/* Display */}
        <div
          className="bg-accent/50 rounded-xl p-6 min-h-[100px] flex items-end justify-end"
          role="region"
          aria-label="Calculator display"
        >
          <div className="text-right w-full overflow-hidden">
            <div className="text-5xl font-display font-semibold text-foreground break-all">
              {display}
            </div>
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-3" role="group" aria-label="Calculator buttons">
          {/* Row 1 */}
          <CalculatorButton
            onClick={handleClear}
            variant="secondary"
            className="col-span-3"
            aria-label="Clear"
          >
            C
          </CalculatorButton>
          <CalculatorButton
            onClick={() => handleOperator('÷')}
            variant="operator"
            aria-label="Divide"
          >
            ÷
          </CalculatorButton>

          {/* Row 2 */}
          <CalculatorButton onClick={() => handleDigit('7')}>7</CalculatorButton>
          <CalculatorButton onClick={() => handleDigit('8')}>8</CalculatorButton>
          <CalculatorButton onClick={() => handleDigit('9')}>9</CalculatorButton>
          <CalculatorButton
            onClick={() => handleOperator('×')}
            variant="operator"
            aria-label="Multiply"
          >
            ×
          </CalculatorButton>

          {/* Row 3 */}
          <CalculatorButton onClick={() => handleDigit('4')}>4</CalculatorButton>
          <CalculatorButton onClick={() => handleDigit('5')}>5</CalculatorButton>
          <CalculatorButton onClick={() => handleDigit('6')}>6</CalculatorButton>
          <CalculatorButton
            onClick={() => handleOperator('-')}
            variant="operator"
            aria-label="Subtract"
          >
            −
          </CalculatorButton>

          {/* Row 4 */}
          <CalculatorButton onClick={() => handleDigit('1')}>1</CalculatorButton>
          <CalculatorButton onClick={() => handleDigit('2')}>2</CalculatorButton>
          <CalculatorButton onClick={() => handleDigit('3')}>3</CalculatorButton>
          <CalculatorButton
            onClick={() => handleOperator('+')}
            variant="operator"
            aria-label="Add"
          >
            +
          </CalculatorButton>

          {/* Row 5 */}
          <CalculatorButton onClick={() => handleDigit('0')} className="col-span-2">
            0
          </CalculatorButton>
          <CalculatorButton onClick={handleDecimal} aria-label="Decimal point">
            .
          </CalculatorButton>
          <CalculatorButton
            onClick={handleEquals}
            variant="equals"
            aria-label="Equals"
          >
            =
          </CalculatorButton>
        </div>
      </div>
    </div>
  );
}
