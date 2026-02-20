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
