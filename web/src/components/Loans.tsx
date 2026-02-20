import { GET_CATEGORIZED_LOAN_PAYMENTS } from "../graphql/queries.ts";
import { useQuery } from "@apollo/client/react";
import { CategorizedLoanPayments } from "../__generated__/graphql.ts";
import { statusMap } from "../utils";


export const Loans = () => {
  const { loading, error, data } = useQuery(GET_CATEGORIZED_LOAN_PAYMENTS);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className='loans-container'>
      <h2>Loans</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Interest Rate</th>
            <th>Principal</th>
            <th>Due Date</th>
            <th>Payment Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data?.categorizedLoanPayments?.map((loan: CategorizedLoanPayments) => (
            <tr key={loan.id}>
              <td>{loan.id}</td>
              <td>{loan.name}</td>
              <td>{loan.interestRate}</td>
              <td>{loan.principal}</td>
              <td>{loan.dueDate}</td>
              <td>{loan.paymentDate ?? "—"}</td>
              <td style={{ color: statusMap[loan.status] }}>{loan.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
