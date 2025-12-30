import { gql } from "@apollo/client";

export const GET_CATEGORIZED_LOAN_PAYMENTS = gql`
  query CATEGORIZED_LOAN_PAYMENTS {
      categorizedLoanPayments {
          id
          name
          principal
          interestRate
          dueDate
          paymentDate
          status
      }
  }
`

export const  GET_LOANS = gql`
  query GET_LOANS {
      loans {
          id
          name
          principal
          interestRate
          dueDate
          loanPayments {
              id
              loanId
              paymentDate
          }
      }
  }
`

export const GET_LOAN_PAYMENTS = gql`
  query GET_LOAN_PAYMENTS {
      loanPayments {
          id
          loanId
          paymentDate
      }
  }
`
