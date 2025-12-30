import './App.css'
import { useQuery } from "@apollo/client/react";
import { GET_CATEGORIZED_LOAN_PAYMENTS } from "./graphql/queries.ts";
import {Loans} from "./components/Loans.tsx";



const AddNewPayment = () => {

    const { loading, error, data } = useQuery(GET_CATEGORIZED_LOAN_PAYMENTS);

    if (loading) {
      return <div>Loading...</div>;
    }

    if  (error) {
      return <div>Error: {error.message}</div>;
    }

    if (data) console.log(data);

    return (
        <div>
            <form
                onSubmit={(e) => {
                    e.preventDefault()
                }}
            >
                <p>
                    <label>Payment Loan Id</label>
                    <input name="loan-id" onChange={() => {}} />
                </p>

                <p>
                    <label>Payment Amount</label>
                    <input
                        name="payment-amount"
                        type="number"
                        onChange={() => {}}
                    />
                </p>
                <p>
                    <button type="submit">Add Payment</button>
                </p>
            </form>
        </div>
    )
}

function App() {
    return (
        <>
            <div>
                <h1>Existing Loans & Payments</h1>
                <ul></ul>

                <h1>Add New Payment</h1>
                <AddNewPayment />

            </div>
           <Loans />
        </>
    )
}

export default App
