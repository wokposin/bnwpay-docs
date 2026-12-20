import { DocPage } from "../../types/docs";

export const RequeryTransaction: DocPage = {
  slug: "requery-transaction",
  title: "Requery Transaction",
  group: "BILL PAYMENTS",
  description:
    "Check the latest status of a previously initiated VTPass bill payment transaction.",

  content: [
    "The Requery Transaction endpoint allows authenticated customers to check the latest status of an existing bill payment transaction.",
    "The endpoint retrieves the transaction using its transaction ID and sends the original transaction reference to VTPass to obtain its current status.",
    "This endpoint is useful when a previous transaction remains in PROCESSING or when the initial provider response did not confirm the final transaction outcome.",
    "Requerying a transaction does not initiate a new payment or create another transaction.",
  ],

  endpoint: {
    id: "requery-transaction",
    title: "Requery Transaction",
    method: "POST",
    path: "/requery",
    summary: "Check the status of an existing bill payment transaction.",
    description:
      "Retrieves an existing BNWPay transaction using its transaction ID and queries VTPass with the transaction's original reference.",

    auth: true,

    headers: [
      {
        name: "Content-Type",
        value: "application/json",
        description: "Indicates that the request body contains JSON data.",
      },
      {
        name: "Authorization",
        value: "Bearer <your-auth-token>",
        description: "A valid access token belonging to the authenticated customer.",
      },
    ],

    body: `{
  "transactionId": "your-transaction-id"
}`,

    response: `{
  "message": "Transaction requery successfully.",
  "success": true,
  "data": {
    "response_description": "TRANSACTION SUCCESSFUL",
    "content": {
      "transactions": {
        "status": "delivered",
        "product_name": "MTN Airtime",
        "unique_element": "08012345678",
        "unit_price": "500",
        "transactionId": "1234567890",
        "total_amount": 500,
        "transaction_date": "2026-12-21T00:00:00"
      }
    }
  }
}`,

    errors: [
      {
        code: 400,
        description:
          "The transactionId field is missing or invalid.",
      },
      {
        code: 401,
        description:
          "Authentication is required or the supplied access token is invalid.",
      },
      {
        code: 404,
        description:
          "The specified transaction could not be found.",
      },
      {
        code: 500,
        description:
          "An unexpected server error occurred while checking the transaction status.",
      },
    ],

    notes: [
      "Authentication is required. The customer ID is obtained from the Bearer token.",
      "The transactionId must identify an existing BNWPay transaction.",
      "The transaction reference is automatically retrieved from the existing transaction record and used as the VTPass request_id.",
      "The endpoint checks the transaction status with VTPass; it does not initiate a new payment.",
      "Requerying a transaction does not create another transaction or directly debit the customer's wallet.",
      "The returned data contains the status information received from VTPass.",
      "The response structure and available fields may vary depending on the bill payment category and provider response.",
      "A transaction that is still being processed by VTPass may not yet have a confirmed final outcome.",
      "Transactions with unresolved outcomes may require further reconciliation.",
      "Do not initiate another payment simply because an earlier transaction remains in PROCESSING. Requery the original transaction instead.",
    ],
  },
};