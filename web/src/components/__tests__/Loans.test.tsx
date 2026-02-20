import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MockedProvider } from '@apollo/client/testing'
import { Loans } from '../Loans'
import { GET_CATEGORIZED_LOAN_PAYMENTS } from '../../graphql/queries'

const mockData = {
  categorizedLoanPayments: [
    {
      __typename: 'CategorizedLoanPayments' as const,
      id: 1,
      name: "Tom's Loan",
      interestRate: 5.0,
      principal: 10000,
      dueDate: '2025-03-01',
      paymentDate: '2025-03-04',
      status: 'On Time',
    },
    {
      __typename: 'CategorizedLoanPayments' as const,
      id: 2,
      name: 'Chris Wailaka',
      interestRate: 3.5,
      principal: 500000,
      dueDate: '2025-03-01',
      paymentDate: '2025-03-15',
      status: 'Late',
    },
    {
      __typename: 'CategorizedLoanPayments' as const,
      id: 4,
      name: "Esther's Autoparts",
      interestRate: 1.5,
      principal: 40000,
      dueDate: '2025-03-01',
      paymentDate: null,
      status: 'Unpaid',
    },
  ],
}

const mocks = [
  {
    request: { query: GET_CATEGORIZED_LOAN_PAYMENTS },
    result: { data: mockData },
  },
]

const errorMocks = [
  {
    request: { query: GET_CATEGORIZED_LOAN_PAYMENTS },
    error: new Error('Network error'),
  },
]

describe('Loans', () => {
  it('shows loading state initially', () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Loans />
      </MockedProvider>
    )
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders loan data in a table after loading', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Loans />
      </MockedProvider>
    )

    await waitFor(() => {
      expect(screen.getByText("Tom's Loan")).toBeInTheDocument()
    })

    expect(screen.getByText('Chris Wailaka')).toBeInTheDocument()
    expect(screen.getByText("Esther's Autoparts")).toBeInTheDocument()
    expect(screen.getByText('On Time')).toBeInTheDocument()
    expect(screen.getByText('Late')).toBeInTheDocument()
    expect(screen.getByText('Unpaid')).toBeInTheDocument()
  })

  it('renders table headers correctly', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Loans />
      </MockedProvider>
    )

    await waitFor(() => {
      expect(screen.getByText("Tom's Loan")).toBeInTheDocument()
    })

    expect(screen.getByText('ID')).toBeInTheDocument()
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Interest Rate')).toBeInTheDocument()
    expect(screen.getByText('Principal')).toBeInTheDocument()
    expect(screen.getByText('Due Date')).toBeInTheDocument()
    expect(screen.getByText('Payment Date')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
  })

  it('displays dash for null payment dates', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Loans />
      </MockedProvider>
    )

    await waitFor(() => {
      expect(screen.getByText("Esther's Autoparts")).toBeInTheDocument()
    })

    // Esther's Autoparts has null paymentDate, should display "—"
    expect(screen.getByText('—')).toBeInTheDocument()
  })

  it('shows error message on query failure', async () => {
    render(
      <MockedProvider mocks={errorMocks} addTypename={false}>
        <Loans />
      </MockedProvider>
    )

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument()
    })
  })
})
