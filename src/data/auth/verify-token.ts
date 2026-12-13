
import { DocPage } from "../../types/docs";

export const VerifyToken: DocPage = {
  slug: "verify-token",
  title: "Verify Token",
  group: "AUTHENTICATION",
  description: "Verify a verification token and generate an authentication token for the specified purpose.",

  content: [
    "The Verify Token endpoint validates a supplied verification token and generates a JWT authentication token based on the requested purpose.",
    "The endpoint supports numeric and JWT token types.",
    "For registration, a successful verification generates a JWT containing the supplied email address.",
    "For password reset, the customer must provide a valid email address. The system checks whether the user exists before generating a JWT containing the user's ID.",
    "The generated JWT can subsequently be used to authorize the next step in the relevant authentication workflow."
  ],

  endpoint: {
    id: "verify-token",
    title: "Verify Token",
    method: "POST",
    path: "/auth/verify-token",
    summary: "Verify a token and generate an authentication token.",
    description: "Validates a verification token for registration or password reset and returns a JWT upon successful verification.",

    auth: false,

    headers: [
      {
        name: "Content-Type",
        value: "application/json",
        description: "Indicates that the request body is JSON."
      }
    ],

    body: `{
  "token": "123456",
  "type": "numeric",
  "purpose": "reset-password",
  "metadata": {
    "email": "john@example.com"
  }
}`,

    response: `{
  "success": true,
  "message": "Token is valids",
  "data": {
    "authToken": "<generated-jwt-token>"
  }
}`,

    errors: [
      {
        code: 400,
        description: "Required fields are missing, the email address is invalid or missing for password reset, or an invalid purpose was supplied."
      },
      {
        code: 401,
        description: "The supplied verification token is invalid or expired."
      },
      {
        code: 404,
        description: "The customer associated with the supplied email address was not found."
      },
      {
        code: 500,
        description: "An unexpected server error occurred while verifying the token."
      }
    ],

    notes: [
      "Authentication is not required to access this endpoint.",
      "The token, type, and purpose fields are required.",
      "Supported token types are numeric and jwt.",
      "Supported purposes are registration and reset-password.",
      "An email address is required when the purpose is reset-password.",
      "For registration, the generated JWT contains the supplied email address.",
      "For password reset, the generated JWT contains the corresponding user ID.",
      "The generated JWT should be used in the subsequent authenticated workflow.",
      "The token expiration is controlled by JWT_TOKEN_EXPIRATION_TIME."
    ]
  }
};
