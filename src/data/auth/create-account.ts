import { DocPage } from "../../types/docs";

export const CreateAccount: DocPage = {
  slug: "accounts",
  title: "Create Account",
  group: "AUTHENTICATION",
  description: "Register new customers and create their BNWPay accounts.",

  content: [
    "The Create Account endpoint allows new customers to register on the BNWPay platform.",
    "Customer information is submitted through the userData object, while transaction security information, including the transaction PIN, is submitted through transactionData.",
    "Passwords and transaction PINs are hashed before being stored. Sensitive customer information is encrypted before persistence.",
    "Account creation is performed within a database transaction to ensure that the customer record and transaction PIN are created together."
  ],

  endpoint: {
    id: "create-account",
    title: "Create Account",
    method: "POST",
    path: "/auth/register",
    summary: "Register a new BNWPay customer account.",
    description: "Creates a customer account using the supplied personal information and transaction PIN. A valid Bearer Token is required.",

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
  "userData": {
    "firstName": "John",
    "middleName": "Michael",
    "lastName": "Doe",
    "phone": "08012345678",
    "email": "john@example.com",
    "userName": "johndoe",
    "password": "YourStrongPassword123!",
    "dob": "1998-05-15",
    "gender": "MALE",
    "address": "12 Example Street, Lagos",
    "state": "Lagos",
    "nationality": "Nigerian",
    "nokName": "Jane Doe",
    "nokRelation": "Sister",
    "nokPhone": "08098765432",
    "nokEmail": "jane@example.com",
    "nokAddress": "15 Example Street, Lagos"
  },
  "transactionData": {
    "pin": "1234"
  }
}`,

    response: `{
  "message": "Account created successfully.",
  "success": true,
  "data": {
    "firstName": "John",
    "middleName": "Michael",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "08012345678",
    "userName": "johndoe"
  }
}`,

    errors: [
      {
        code: 400,
        description: "Required registration fields are missing, password does not meet the security requirements, or supplied information is invalid."
      },
      {
        code: 409,
        description: "An account with the supplied email, username, or other unique information already exists, depending on database constraints."
      },
      {
        code: 500,
        description: "An unexpected server error occurred while creating the account."
      }
    ],

    notes: [
      "Authentication is required to register an account.",
      "Include a valid Bearer Token in the Authorization header.",
      "The userData object contains the customer's personal and account information.",
      "The transactionData object contains the transaction PIN.",
      "Password and transaction PIN are hashed before storage.",
      "Sensitive customer information is encrypted before storage.",
      "The transaction PIN must not be included in logs or exposed in API responses.",
      "The response does not return the customer's password or transaction PIN.",
      "Successful registration does not automatically create a wallet or return an authentication token."
    ]
  }
};
