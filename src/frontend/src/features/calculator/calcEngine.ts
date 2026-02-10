type OperatorType = '+' | '-' | '×' | '÷';

export function evaluate(
  firstOperand: number,
  secondOperand: number,
  operator: OperatorType
): number | null {
  switch (operator) {
    case '+':
      return firstOperand + secondOperand;
    case '-':
      return firstOperand - secondOperand;
    case '×':
      return firstOperand * secondOperand;
    case '÷':
      if (secondOperand === 0) {
        return null; // Division by zero
      }
      return firstOperand / secondOperand;
    default:
      return secondOperand;
  }
}

export function formatDisplay(value: number): string {
  // Handle very large or very small numbers
  if (Math.abs(value) > 999999999999 || (Math.abs(value) < 0.000001 && value !== 0)) {
    return value.toExponential(6);
  }

  // Format with appropriate decimal places
  const formatted = value.toString();
  
  // Limit display length
  if (formatted.length > 12) {
    return parseFloat(value.toPrecision(10)).toString();
  }

  return formatted;
}
