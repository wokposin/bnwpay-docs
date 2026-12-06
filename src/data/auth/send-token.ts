
import { DocPage } from "../../types/docs";

export const SendToken: DocPage = {
  slug: "send-token",
  title: "Send Verification Token",
  group: "AUTHENTICATION",
  description: "Generate and send a verification token to a customer's email address.",

  content: [
    "The Send Verification Token endpoint generates a six-digit numeric verification token for an email address.",
    "The generated token is stored in the cache with an expiration time defined by TOKEN_EXPIRATION_TIME.",
    "The endpoint checks whether a customer account exists with the supplied email address.",
    "The response includes the generated token and an isExist flag indicating whether the email address is associated with an existing account.",
    "The verification token is intended to be used with the Verify Token endpoint."
  ],

  endpoint: {
    id: "send-token",
    title: "Send Verification Token",
    method: "POST",
    path: "/auth/send-token",
    summary: "Generate a verification token for an email address.",
    description: "Generates a six-digit numeric verification token, stores it in the cache with an expiration time, and checks whether the supplied email address belongs to an existing customer.",

    auth: false,

    headers: [
      {
        name: "Content-Type",
        value: "application/json",
        description: "Indicates that the request body is JSON."
      }
    ],

    body: `{
  "email": "john@example.com"
}`,

    response: `{
  "success": true,
  "message": "Token sent successfully.",
  "data": {
    "token": "123456",
    "isExist": true
  }
}`,

    errors: [
      {
        code: 400,
        description: "Email address is missing or invalid."
      },
      {
        code: 500,
        description: "The ZOHO_MAIL_PASSWORD environment variable is missing or an unexpected server error occurred."
      }
    ],

    notes: [
      "Authentication is not required to access this endpoint.",
      "A valid email address is required.",
      "A six-digit numeric verification token is generated.",
      "The token is stored in the cache until its configured expiration time.",
      "The isExist field indicates whether an account associated with the supplied email address exists.",
      "The generated token is intended for verification through the Verify Token endpoint.",
      "The current implementation returns the token directly in the API response.",
      "The current email delivery function is commented out, so the token is not actually sent to the customer's email address yet."
    ]
  }
};
