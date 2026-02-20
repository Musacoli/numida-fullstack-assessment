 ![Numida](../logo.numida.png)

# What are we looking for in an engineer?

We are looking for an full stack engineer who is familiar with contemporary Native & Server landscape and can contribute to the evolution of our codebase.

Now, before we start. Let's apply the algorithm of success:

```js
while(noSuccess) {
    tryAgain();
    if(Dead) {
        break;
    }
}
```

## What are we testing for in this assessment?

- Your skill as a frontend & backend developer.
- Your ability to structure your code.
- Your ability to refactor efficient data relationships & endpoints
- Your ability to write well-typed code.
- Your ability to write reusable components.
- Your ability to write readable and extendable code by following the right design principles.
- Your familiarity with contemporary frameworks and libraries.

## Expectations

- Although we strive for perfection we don't expect everything to be perfect, **just do you**.
- Given the size of the assignment we don't expect everything to be done, **do what you can given the time**.

> The assignment should take about a maximum of **3 hours** to complete.

# Assessment:

## Objective:

Update a basic server & web app to display some loan statuses.

## Setting Up Local Server

Please refer to the server [README](server/README.md) file in the root directory of the project to set up the local server.

## Requirements

1. **Data Refactor & Fetching with GraphQL**:
   1. [x] Update the Graphql schema to expose loan_payments.
2. [x] Fetch a list of loans & their related loan_payments using a GraphQL query.

2. **Web App**:
   1. [x] Display the loans and payments in a user-friendly format.
2. [x] Style loan payment status based on criteria.

## Instructions:

1. **Setup**: All the resources you require to do this assessment will be provided along with this README.

2. **GraphQL Data Refactor & Fetching**:
   1. [x] Update GraphQL Schema to expose loan_payments
     - (Note the GraphIQL tool can be useful for debugging by visiting localhost:2024/grqphql in your browser)
2. [x] Consume the updated graphql schema from the web app

3. **Web App Fetch & Render**:
   1. [x] Update the web app to consume the loan and loanPayment data from the server
2. [x] Display this data together using well-designed components & conditional styling
3. [x] Note that `npm run compile` will update the generated typescript types within the `__generated__` folder.

4. **Problem Solving**:

   1. [x] Problem Statement:
        - A borrower repays a loan in monthly installments. Each installment falls into one of three categories:
            - `"On Time"` → If the payment is made within 5 days of the due date. (GREEN)
            - `"Late"` → If the payment is made between 6 and 30 days after the due date. (ORANGE)
            - `"Defaulted"` → If the payment is more than 30 days late. (RED)
            - `"Unpaid"` is included for cases where there is no payment date. (GREY)
2. [x] Task:
        - Write a function that categorizes loan payments and returns a new list/array where each payment including existing loan  information is combined & categorized as "On Time", "Late", "Defaulted" or "Unpaid".
        - You should not use any external libraries.
        - NOTE: When displaying these on the UI - use the colors next to each status as a visual indication.


    **Expected Output**:

    ```tsx
    [
        { id: 1, name: "Tom's Loan", interest_rate: 5.0, principal: 10000, dueDate: '2025-03-01', paymentDate: '2025-03-04', status: 'On Time' },
        { id: 2, name: "Chris Wailaka", interest_rate: 3.5, principal: 500000, dueDate: '2025-03-01', dueDate: '2025-03-01', paymentDate: '2025-03-15', status: 'Late' },
        { id: 3, name: "NP Mobile Money", interest_rate: 4.5, principal: 30000, dueDate: '2025-03-01', dueDate: '2025-03-01', paymentDate: '2025-04-05', status: 'Defaulted'},
        { id: 4, name: "Esther's Autoparts", interest_rate: 1.5, principal: 40000, dueDate: '2025-03-01', dueDate: '2025-03-01', paymentDate: null, status: 'Unpaid'},
    ]
    ```

5. **Debugging & Code Refactoring**:

   1. [x] Based on this project, demonstrate your ability in refactoring this component `LoanCalculator.tsx`.

6. **Bonus**:

   1. [ ] Build a REST Endpoint on the server that adds payments to the payments list. Use this endpoint in the web application's AddPayment component to make the call.
2. [x] Implement a loading spinner or some form of feedback while data is being fetched or the form is being submitted.
3. [x] Add error handling for both the GraphQL query and the REST API call.
4. [x] Any form of tests (unit/functional)
5. [x] Note down additional suggestions, given more time
6. [x] Recording of your project

5. **Submission**:
   1. [x] Ensure your code is well-documented and formatted.
2. [x] Push your code to your GitHub repository.
3. [x] Provide a link to your repository and a brief description of your approach.

6. **Follow-Up Questions**:
   - Be prepared to explain your code, discuss your approach, and suggest improvements during a follow-up session.
   - You may be asked to extend the functionality of your application during the follow-up.

## Evaluation Criteria:

- Correctness and completeness of the implementation.
- Code quality and organization.
- User experience and interface design.
- Ability to handle errors and edge cases.
- Explanation and understanding of your approach during the follow-up session.

## Resources:

- [GraphQL Documentation](https://graphql.org/learn/)
- [Vite Scaffolding](https://vite.dev/guide/#scaffolding-your-first-vite-project)
- [Vite React TS Template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)
- [Apollo Client](https://www.apollographql.com/docs/react/get-started)

## Hints

- Clear and easy to understand setup instructions.
- Keep it simple...
- Have fun!

Good luck! We look forward to reviewing your application.

---

## Additional Suggestions — Given More Time

The following improvements would bring this application closer to production-readiness:

### Database & Persistence
- **Replace in-memory data with a relational database** (e.g., PostgreSQL with SQLAlchemy ORM). The current hardcoded Python lists do not support persistence, concurrent access, or data integrity constraints. A proper database would enable schema migrations, indexing, and transactional guarantees — critical for a fintech application handling loan data.

### API Design
- **Implement the REST endpoint for adding payments.** This would complete the `AddNewPayment` component and demonstrate full CRUD capability. The endpoint should include input validation (e.g., verifying the loan ID exists, payment amount is positive) and return appropriate HTTP status codes.
- **Nest the loan object within the payment type** in the GraphQL schema rather than flattening all fields. This leverages GraphQL's graph-like nature and avoids field duplication (e.g., `categorizedLoanPayment { loan { name, principal } }`).

### Authentication & Authorization
- **Add user authentication** (e.g., JWT-based or session-based auth) to protect endpoints. In a real loan management system, access control is essential — different users should only see their own loans and payments.

### Frontend Improvements
- **Enhance the UI with a component library** (e.g., Ant Design, Chakra UI, or Tailwind CSS) for a more polished, accessible, and responsive interface. The current raw HTML table with basic borders does not reflect production-quality design.
- **Add pagination and sorting** to the loans table. With a growing dataset, rendering all loans at once becomes impractical.
- **Implement optimistic UI updates** for mutations (e.g., adding a payment) so the interface feels responsive without waiting for server round-trips.
- **Add form validation** with a library like Zod or Yup for client-side input validation before submission.

### Testing
- **Expand test coverage** to include integration tests (e.g., testing the full GraphQL query resolution), end-to-end tests (e.g., Cypress or Playwright), and edge case tests for boundary conditions in the categorization logic.
- **Add CI/CD pipeline** (e.g., GitHub Actions) to run tests automatically on every push and pull request.

### DevOps & Configuration
- **Containerize the frontend** alongside the backend in the Docker Compose setup for a single-command development environment.
- **Add health check endpoints** for monitoring in production deployments.
- **Implement structured logging** (e.g., Python's `logging` module with JSON output) for observability.

### Code Quality
- **Add ESLint and Prettier configurations** with pre-commit hooks (e.g., Husky + lint-staged) to enforce consistent code style across the team.
- **Set up GraphQL schema validation** in CI to catch breaking changes before deployment.
