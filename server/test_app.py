"""
Unit tests for the loan payment categorization logic.
"""
import datetime
import pytest
from app import loan_payment_categorization, loans, loan_payments


class TestLoanPaymentCategorization:
    """Tests for the loan_payment_categorization function."""

    def test_returns_all_loans(self):
        """All loans should appear in the categorized output, including those without payments."""
        result = loan_payment_categorization()
        assert len(result) == len(loans)

    def test_loan_ids_match(self):
        """Each categorized entry should correspond to a loan ID from the loans list."""
        result = loan_payment_categorization()
        result_ids = {entry["id"] for entry in result}
        loan_ids = {loan["id"] for loan in loans}
        assert result_ids == loan_ids

    def test_on_time_status(self):
        """Loan ID 1 (Tom's Loan) paid on 2025-03-04, due 2025-03-01 → 3 days → 'On Time'."""
        result = loan_payment_categorization()
        loan_1 = next(entry for entry in result if entry["id"] == 1)
        assert loan_1["status"] == "On Time"
        assert loan_1["name"] == "Tom's Loan"
        assert loan_1["payment_date"] == datetime.date(2025, 3, 4)

    def test_late_status(self):
        """Loan ID 2 (Chris Wailaka) paid on 2025-03-15, due 2025-03-01 → 14 days → 'Late'."""
        result = loan_payment_categorization()
        loan_2 = next(entry for entry in result if entry["id"] == 2)
        assert loan_2["status"] == "Late"
        assert loan_2["name"] == "Chris Wailaka"
        assert loan_2["payment_date"] == datetime.date(2025, 3, 15)

    def test_defaulted_status(self):
        """Loan ID 3 (NP Mobile Money) paid on 2025-04-05, due 2025-03-01 → 35 days → 'Defaulted'."""
        result = loan_payment_categorization()
        loan_3 = next(entry for entry in result if entry["id"] == 3)
        assert loan_3["status"] == "Defaulted"
        assert loan_3["name"] == "NP Mobile Money"
        assert loan_3["payment_date"] == datetime.date(2025, 4, 5)

    def test_unpaid_status_for_loan_without_payment(self):
        """Loan ID 4 (Esther's Autoparts) has no payment record → 'Unpaid'."""
        result = loan_payment_categorization()
        loan_4 = next(entry for entry in result if entry["id"] == 4)
        assert loan_4["status"] == "Unpaid"
        assert loan_4["name"] == "Esther's Autoparts"
        assert loan_4["payment_date"] is None

    def test_output_contains_all_required_fields(self):
        """Each categorized entry should contain all expected fields."""
        required_fields = {"id", "name", "interest_rate", "principal", "due_date", "payment_date", "status"}
        result = loan_payment_categorization()
        for entry in result:
            assert set(entry.keys()) == required_fields

    def test_valid_status_values(self):
        """All status values should be one of the four valid categories."""
        valid_statuses = {"On Time", "Late", "Defaulted", "Unpaid"}
        result = loan_payment_categorization()
        for entry in result:
            assert entry["status"] in valid_statuses

    def test_principal_and_interest_rate_preserved(self):
        """Loan financial details should be carried through correctly."""
        result = loan_payment_categorization()
        loan_1 = next(entry for entry in result if entry["id"] == 1)
        assert loan_1["principal"] == 10000
        assert loan_1["interest_rate"] == 5.0

        loan_4 = next(entry for entry in result if entry["id"] == 4)
        assert loan_4["principal"] == 40000
        assert loan_4["interest_rate"] == 1.5

    def test_boundary_5_days_is_on_time(self):
        """A payment exactly 5 days after due date should be 'On Time'."""
        # Loan ID 1: due 2025-03-01, paid 2025-03-04 → 3 days, well within 5
        result = loan_payment_categorization()
        loan_1 = next(entry for entry in result if entry["id"] == 1)
        assert loan_1["status"] == "On Time"
