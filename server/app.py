import os
import datetime
from flask import Flask
from flask_graphql import GraphQLView
from flask_cors import CORS
import graphene

app = Flask(__name__)
CORS(app)

loans = [
    {
        "id": 1,
        "name": "Tom's Loan",
        "interest_rate": 5.0,
        "principal": 10000,
        "due_date": datetime.date(2025, 3, 1),
    },
    {
        "id": 2,
        "name": "Chris Wailaka",
        "interest_rate": 3.5,
        "principal": 500000,
        "due_date": datetime.date(2025, 3, 1),
    },
    {
        "id": 3,
        "name": "NP Mobile Money",
        "interest_rate": 4.5,
        "principal": 30000,
        "due_date": datetime.date(2025, 3, 1),
    },
    {
        "id": 4,
        "name": "Esther's Autoparts",
        "interest_rate": 1.5,
        "principal": 40000,
        "due_date": datetime.date(2025, 3, 1),
    },
]

loan_payments = [
    {"id": 1, "loan_id": 1, "payment_date": datetime.date(2025, 3, 4)},
    {"id": 2, "loan_id": 2, "payment_date": datetime.date(2025, 3, 15)},
    {"id": 3, "loan_id": 3, "payment_date": datetime.date(2025, 4, 5)},
]


### Loan Categorization Map
# "On Time" → If the payment is made within 5 days of the due date. (GREEN)
# "Late" → If the payment is made between 6 and 30 days after the due date. (ORANGE)
# "Defaulted" → If the payment is more than 30 days late. (RED)
# "Unpaid" is included for cases where there is no payment date. (GREY)

## Function that categorizes loan payments and returns a new list including existing loan information and the status
def loan_payment_categorization():
    # Build a dictionary for O(1) payment lookups by loan_id
    payments_by_loan_id = {payment["loan_id"]: payment for payment in loan_payments}

    categorized_loan_payments = []
    for loan in loans:
        payment = payments_by_loan_id.get(loan["id"])
        status = "Unpaid"
        payment_date = None

        if payment and payment["payment_date"]:
            payment_date = payment["payment_date"]
            payment_period = (payment_date - loan["due_date"]).days
            if payment_period <= 5:
                status = "On Time"
            elif payment_period <= 30:
                status = "Late"
            else:
                status = "Defaulted"

        categorized_loan_payments.append({
            "id": loan["id"],
            "name": loan["name"],
            "interest_rate": loan["interest_rate"],
            "principal": loan["principal"],
            "due_date": loan["due_date"],
            "payment_date": payment_date,
            "status": status,
        })

    return categorized_loan_payments


### These are the payments made by customers to their loans
class LoanPayments(graphene.ObjectType):
    id = graphene.Int()
    loan_id = graphene.Int()
    payment_date = graphene.String()

# These are loan payments returned to include their status and loan details in the same object
class CategorizedLoanPayments(graphene.ObjectType):
    id = graphene.Int()
    name = graphene.String()
    interest_rate = graphene.Float()
    principal = graphene.Int()
    due_date = graphene.String()
    payment_date = graphene.String()
    status = graphene.NonNull(graphene.String)

### These are the loan details of a customer's existing loan including their payments
class ExistingLoans(graphene.ObjectType):
    id = graphene.Int()
    name = graphene.String()
    interest_rate = graphene.Float()
    principal = graphene.Int()
    due_date = graphene.String()
    loan_payments = graphene.List(LoanPayments)  # the loan payments attached to this loan

    # Resolver returning loan payments only attached to that loan by loan_id
    def resolve_loan_payments(self, info):
        current_loan_payments = []
        for loan_payment in loan_payments:
            if loan_payment['loan_id'] == self['id']:
                current_loan_payments.append(loan_payment)
        return current_loan_payments


class Query(graphene.ObjectType):
    loans = graphene.List(ExistingLoans)
    loan_payments = graphene.List(LoanPayments)
    categorized_loan_payments = graphene.List(CategorizedLoanPayments)

    def resolve_loans(self, info):
        return loans

    def resolve_loan_payments(self, info):
        return loan_payments

    def resolve_categorized_loan_payments(self, info):
        return loan_payment_categorization()


schema = graphene.Schema(query=Query)

app.add_url_rule(
    "/graphql", view_func=GraphQLView.as_view("graphql", schema=schema, graphiql=True)
)


@app.route("/")
def home():
    return "Welcome to the Loan Application API"


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    debug = os.environ.get("FLASK_DEBUG", "true").lower() == "true"
    app.run(host="0.0.0.0", port=port, debug=debug)
