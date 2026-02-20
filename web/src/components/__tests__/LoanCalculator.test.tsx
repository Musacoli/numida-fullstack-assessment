import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { LoanCalculator } from '../LoanCalculator'

describe('LoanCalculator', () => {
  it('renders the calculated interest correctly', () => {
    render(<LoanCalculator principal={10000} rate={5} months={12} />)
    // (10000 * 5 * 12) / 100 = 6000
    expect(screen.getByText('Loan Interest: 6000')).toBeInTheDocument()
  })

  it('renders zero interest when principal is zero', () => {
    render(<LoanCalculator principal={0} rate={5} months={12} />)
    expect(screen.getByText('Loan Interest: 0')).toBeInTheDocument()
  })

  it('renders zero interest when rate is zero', () => {
    render(<LoanCalculator principal={10000} rate={0} months={12} />)
    expect(screen.getByText('Loan Interest: 0')).toBeInTheDocument()
  })

  it('renders zero interest when months is zero', () => {
    render(<LoanCalculator principal={10000} rate={5} months={0} />)
    expect(screen.getByText('Loan Interest: 0')).toBeInTheDocument()
  })

  it('calculates interest with decimal rate correctly', () => {
    render(<LoanCalculator principal={500000} rate={3.5} months={6} />)
    // (500000 * 3.5 * 6) / 100 = 105000
    expect(screen.getByText('Loan Interest: 105000')).toBeInTheDocument()
  })
})
