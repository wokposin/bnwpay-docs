
import { DocPage } from "../../types/docs";

export const VerifyPin: DocPage = {
  slug: "verify-pin",
  title: "Verify Transaction PIN",
  group: "WALLETS",
  description:
    "Verify a customer's transaction PIN before authorising a sensitive financial operation.",

  content: [
    "The Verify Transaction PIN endpoint allows authenticated customers to verify their transaction PIN before proceeding with sensitive financial operations.",
    "The customer's identity is obtained from the Bearer Token supplied in the Authorization header. Therefore, the user ID does not need to be included in the request body.",
    "For security, the endpoint allows a maximum of five consecutive failed PIN verification attempts. After the fifth failed attempt, the transaction PIN is locked for 15 minutes.",
    "If the PIN is successfully verified, the failed attempt counter is reset and any active PIN lock is cleared.",
    "The endpoint returns a confirmation message when the transaction PIN is successfully verified."
  ],

  endpoint: {
    id: "verify-pin",
    title: "Verify Transaction PIN",
    method: "POST",
    path: "/transaction-pin/verify",
    summary: "Verify a customer's transaction PIN.",
    description:
      "Verifies the authenticated customer's transaction PIN and enforces temporary protection after repeated failed attempts.",

    auth: true,

    headers: [
      {
        name: "Content-Type",
        value: "application/json",
        description: "Indicates that the request body is JSON."
      },
      {
        name: "Authorization",
        value: "Bearer <your-auth-token>",
        description: "A valid Bearer Token is required to access this endpoint."
      }
    ],

    body: `{
  "pin": "1234"
}`,

    response: `{
  "success": true,
  "message": "PIN verified successfully."
}`,

    errors: [
      {
        code: 400,
        description:
          "The PIN field is missing or the request body is invalid."
      },
      {
        code: 401,
        description:
          "The transaction PIN is incorrect, or the customer does not have a transaction PIN configured."
      },
      {
        code: 423,
        description:
          "The transaction PIN is locked because of five consecutive failed attempts. The lock lasts for 15 minutes."
      },
      {
        code: 500,
        description:
          "An unexpected server error occurred while verifying the transaction PIN."
      }
    ],

    notes: [
      "Authentication is required to access this endpoint.",
      "Include a valid Bearer Token in the Authorization header.",
      "The user ID is extracted from the authenticated request.",
      "The PIN must be supplied in the request body.",
      "A maximum of five consecutive failed verification attempts is allowed.",
      "After five failed attempts, the transaction PIN is locked for 15 minutes.",
      "While the PIN is locked, further verification attempts are rejected.",
      "Successful verification resets the failed attempt counter and clears the lock.",
      "The endpoint does not return the transaction PIN or its hashed value."
    ]
  }
};
