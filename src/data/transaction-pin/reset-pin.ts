
import { DocPage } from "../../types/docs";

export const ResetPin: DocPage = {
  slug: "reset-pin",
  title: "Reset Transaction PIN",
  group: "WALLETS",
  description:
    "Update an existing transaction PIN with a new four-digit PIN.",

  content: [
    "The Reset Transaction PIN endpoint allows authenticated customers to change their existing transaction PIN.",
    "The customer's identity is obtained from the Bearer Token supplied in the Authorization header. Therefore, the user ID does not need to be included in the request body.",
    "Customers must provide a new four-digit numeric PIN. The new PIN cannot be the same as their existing transaction PIN.",
    "The new transaction PIN is hashed before being stored in the database. The endpoint does not return the PIN or its hashed value.",
    "A successful request updates the customer's existing transaction PIN and returns a confirmation message."
  ],

  endpoint: {
    id: "reset-pin",
    title: "Reset Transaction PIN",
    method: "PATCH",
    path: "/transaction-pin/change",
    summary: "Change an existing customer's transaction PIN.",
    description:
      "Updates the authenticated customer's transaction PIN after validating the new PIN and ensuring it is different from the existing PIN.",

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
  "newPin": "5678"
}`,

    response: `{
  "success": true,
  "message": "Pin updated successfully."
}`,

    errors: [
      {
        code: 400,
        description:
          "The newPin field is missing or the transaction PIN is not exactly four numeric digits."
      },
      {
        code: 404,
        description:
          "The authenticated customer does not exist."
      },
      {
        code: 409,
        description:
          "The new transaction PIN cannot be the same as the existing PIN."
      },
      {
        code: 500,
        description:
          "An unexpected server error occurred while updating the transaction PIN."
      }
    ],

    notes: [
      "Authentication is required to access this endpoint.",
      "Include a valid Bearer Token in the Authorization header.",
      "The user ID is extracted from the authenticated request.",
      "The request body must contain the newPin field.",
      "The transaction PIN must contain exactly four numeric digits.",
      "A customer cannot reuse their existing transaction PIN.",
      "The new PIN is hashed before being stored.",
      "The endpoint updates the existing transaction PIN rather than creating a new one.",
      "The transaction PIN is never returned in the API response."
    ]
  }
};
