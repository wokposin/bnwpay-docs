
import { DocPage } from "../../types/docs";

export const VerifyBankAccount: DocPage = {
  slug: "verify-bank-account",
  title: "Verify Bank Account",
  group: "TRANSFERS",
  description:
    "Verify a Nigerian bank account and retrieve the account holder's name before initiating a transfer.",

  content: [
    "This endpoint verifies a bank account using its account number and bank code.",
    "BNWPay sends the verification request to Monnify and retrieves the registered account name and bank details.",
    "This endpoint is useful for confirming beneficiary information before initiating a bank transfer.",
  ],

  endpoint: {
    id: "verify-bank-account",
    title: "Verify Bank Account",
    method: "GET",
    path: "/transfers/name-enquiry",
    summary: "Verify a beneficiary's bank account details.",
    description:
      "Validates a Nigerian bank account through Monnify and returns the registered account name, account number, bank code, and bank name.",
    auth: true,

    headers: [
      {
        name: "Authorization",
        value: "Bearer <your-auth-token>",
        description:
          "A valid access token belonging to the authenticated customer.",
      },
    ],

    body: `No request body required. Parameters are supplied as query strings.`,

      queryParams: [
    {
      name: "bankCode",
      value: "058",
      required: true,
      description: "The numeric code identifying the beneficiary's bank.",
    },
    {
      name: "accountNumber",
      value: "1030909652",
      required: true,
      description: "The beneficiary's 10-digit bank account number.",
    },
  ],

    response: `{
  "success": true,
  "status": 200,
  "message": "Bank account verified successfully.",
  "data": {
    "accountNumber": "1030909652",
    "accountName": "JOHN DOE",
    "bankCode": "058",
    "bankName": "Guaranty Trust Bank"
  }
}`,

    errors: [
      {
        code: 400,
        description:
          "Required query parameters are missing, the account number is invalid, the bank code is invalid, or Monnify could not verify the supplied bank account.",
      },
      {
        code: 401,
        description:
          "Authentication is required or the supplied access token is invalid.",
      },
      {
        code: 404,
        description:
          "The bank account could not be verified. Check the account number and bank details.",
      },
      {
        code: 429,
        description:
          "Too many bank verification requests. Please try again shortly.",
      },
      {
        code: 502,
        description:
          "The bank verification service authentication failed.",
      },
      {
        code: 503,
        description:
          "Unable to reach Monnify. Please try again.",
      },
    ],

    notes: [
      "Authentication is required. The customer ID is obtained from the Bearer token.",
      "The bankCode and accountNumber parameters are required.",
      "The account number must contain exactly 10 digits.",
      "The bank code must contain numeric characters only.",
      "Both parameters must be supplied as query parameters.",
      "Account verification is processed through Monnify.",
      "A successful response returns the verified account name, account number, bank code, and bank name.",
      "Use the returned accountName and bankName to display beneficiary details before initiating a transfer.",
      "A successful verification does not initiate a transfer or debit the customer's wallet.",
      "Monnify authentication credentials are managed securely on the backend and are not supplied by the customer.",
    ],
  },
};
