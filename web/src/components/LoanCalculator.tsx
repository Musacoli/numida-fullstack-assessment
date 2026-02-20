import { useMemo } from 'react'

// SECTION 4 Debugging & Code Refactoring
interface LoanCalculatorProps {
  principal: number;
  rate: number;
  months: number;
}

export const LoanCalculator = ({ principal, rate, months }: LoanCalculatorProps) => {
    const interest = useMemo(
        () => (principal * rate * months) / 100,
        [principal, rate, months]
    );

    return (
        <div>
            <h3>Loan Interest: {interest}</h3>
        </div>
    )
}
