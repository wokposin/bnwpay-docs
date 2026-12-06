
import { DocPage } from "../../types/docs";

export const CreateWallet: DocPage = {
  slug: "create-wallet",
  title: "Create Wallet",
  group: "WALLETS",
  description: "Create a BNWPay wallet and provision a virtual bank account for an eligible customer.",

  content: [
    "The Create Wallet endpoint allows authenticated customers to create a BNWPay wallet.",
    "The customer's account must be active and have a registered phone number.",
    "Customers must complete at least Tier 1 identity verification by successfully verifying either their BVN or NIN.",
    "If both BVN and NIN have been verified, their registered names and dates of birth must match.",
    "Wallet account provisioning is handled through Monnify using the customer's verified BVN and identity information.",
    "Each customer can create a maximum of three wallets.",
    "The endpoint returns the created wallet information, including the assigned virtual account details."
  ],

  endpoint: {
    id: "create-wallet",
    title: "Create Wallet",
    method: "POST",
    path: "/wallets",
    summary: "Create a wallet and provision a virtual bank account.",
    description: "Creates a BNWPay wallet for an authenticated customer who meets the identity verification requirements. The wallet and virtual account are provisioned through Monnify.",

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
        description: "A valid Bearer Token is required."
      }
    ],

    body: `No request body is required.`,

    response: `{
  "success": true,
  "message": "Wallet created successfully.",
  "data": {
    "id": "<wallet-id>",
    "userId": "<customer-id>",
    "walletReference": "BNWpay-<unique-reference>",
    "provider": "MONNIFY",
    "bankName": "Moniepoint Microfinance Bank",
    "accountNumber": "1234567890",
    "sortCode": "50515",
    "providerRef": "<reservation-reference>",
    "walletName": "BNWPAY WALLET",
    "accountName": "JOHN DOE",
    "currency": "NGN",
    "status": "ACTIVE"
  }
}`,

    errors: [
      {
        code: 400,
        description: "Customer phone email is missing, the verified identity number is invalid, or the BVN and NIN registered names or dates of birth do not match."
      },
      {
        code: 403,
        description: "Customer account is inactive or the customer has not completed at least Tier 1 identity verification."
      },
      {
        code: 404,
        description: "Customer account was not found."
      },
      {
        code: 409,
        // description: "The customer has reached the maximum limit of three wallets."
        description: "The customer has existing wallet."
      },
      {
        code: 500,
        description: "An unexpected server error or wallet provisioning provider error occurred."
      }
    ],

    notes: [
      "Authentication is required.",
      "The customer ID is extracted from the authenticated request.",
      "No request body is required.",
      "The customer account must be active.",
      "A registered phone number is required.",
      "At least one verified identity (BVN or NIN) is required.",
      "If both BVN and NIN are verified, their registered names and dates of birth must match.",
      "The customer can have a maximum of three wallets.",
      "Wallet provisioning is handled through Monnify.",
      "The wallet provider is recorded as MONNIFY.",
      "A successful response returns the wallet and virtual account details.",
      "The wallet reference is generated uniquely for each wallet creation request."
    ]
  }
};
