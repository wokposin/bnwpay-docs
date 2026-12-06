
import { DocPage } from "../../types/docs";

export const ResetPassword: DocPage = {
  slug: "reset-password",
  title: "Reset Password",
  group: "AUTHENTICATION",
  description: "Update the password of an authenticated BNWPay customer.",

  content: [
    "The Reset Password endpoint allows authenticated customers to update their account password.",
    "The user's identity is obtained from the Bearer Token, so a user ID is not required in the request body.",
    "The new password is validated against the platform's password security requirements before being processed.",
    "Passwords are hashed before being stored in the database."
  ],

  endpoint: {
    id: "reset-password",
    title: "Reset Password",
    method: "PATCH",
    path: "/auth/reset-password",
    summary: "Update the authenticated customer's password.",
    description: "Allows an authenticated customer to change their password. The user's identity is obtained from the Bearer Token.",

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
  "password": "YourNewStrongPassword123!"
}`,

    response: `{
  "message": "Password updated successfully."
}`,

    errors: [
      {
        code: 400,
        description: "Password is missing or does not meet the password security requirements."
      },
      {
        code: 404,
        description: "The authenticated user was not found."
      },
      {
        code: 500,
        description: "An unexpected server error occurred while updating the password."
      }
    ],

    notes: [
      "Authentication is required to access this endpoint.",
      "Include a valid Bearer Token in the Authorization header.",
      "The user ID is extracted from the authenticated request.",
      "Only the new password is required in the request body.",
      "The password must satisfy the platform's password security requirements.",
      "The password is hashed before being stored.",
      "The endpoint does not return the password or its hash.",
      "A successful request returns a confirmation message."
    ]
  }
};