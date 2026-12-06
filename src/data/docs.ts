import type { DocPage } from "../types/docs";
import { CreateAccount } from "./auth/create-account";
import { VerifyIdentity } from "./auth/kyc";
import { AuthPages } from "./auth/login";
import { ResetPassword } from "./auth/reset-password";
import { SendToken } from "./auth/send-token";
import { VerifyToken } from "./auth/verify-token";
import { VerifyPin } from "./transaction-pin/verify-pin";
import { CreateWallet } from "./wallet/create-wallet";

export const pages: DocPage[] = [
  {
    slug: "introduction",
    title: "Introduction",
    group: "GETTING STARTED",
    description: "Understand the API conventions before making your first request.",
    content: [
      "All API requests should be made over HTTPS. Send JSON request bodies with the Content-Type header set to application/json.",
      "The API uses conventional HTTP status codes. A 2xx response indicates success; 4xx responses indicate a request or authorization issue; 5xx responses indicate a server-side failure.",
      "Replace the example base URL with the development or production URL supplied by the backend team."
    ]
  },
  ResetPassword,
  AuthPages,
  CreateAccount,
  VerifyToken,
  SendToken,

  VerifyIdentity,

  CreateWallet,

  VerifyPin,

  {
    slug: "banks",
    title: "Banks",
    group: "API REFERENCE",
    description: "Retrieve supported banks and resolve beneficiary accounts.",
    content: ["Use bank-list and account-resolution endpoints before presenting a transfer confirmation. Always display the resolved beneficiary name for user confirmation."]
  },
  {
    slug: "transfers",
    title: "Transfers",
    group: "API REFERENCE",
    description: "Initiate and track supported transfers.",
    content: ["A transfer request should be protected against accidental duplicate submission in the UI. Show a clear pending state while the backend processes the request.", "Do not assume that a timeout means a transfer failed. Re-query transaction status before inviting the user to retry."]
  },
  {
    slug: "transactions",
    title: "Transactions",
    group: "API REFERENCE",
    description: "Display transaction history and individual transaction details.",
    content: ["Use server-side pagination for transaction history. Render transaction status exactly as returned by the API and provide a detail view for each transaction."]
  },
  {
    slug: "airtime",
    title: "Airtime",
    group: "API REFERENCE",
    description: "Retrieve supported networks and purchase airtime.",
    content: ["Validate the phone number, network and amount before submitting a purchase. Prevent repeated submissions while a request is processing."]
  },
  {
    slug: "data",
    title: "Data",
    group: "API REFERENCE",
    description: "Retrieve data plans and purchase data bundles.",
    content: ["Load available plans from the backend rather than hard-coding provider plan identifiers. Revalidate the selected plan before purchase."]
  },
  {
    slug: "bills",
    title: "Bills",
    group: "API REFERENCE",
    description: "Integrate supported bill payment services.",
    content: ["Bill-payment flows typically require customer validation before payment. Follow the backend's validation and fulfilment sequence."]
  },
  {
    slug: "webhooks",
    title: "Webhooks",
    group: "MORE",
    description: "Understand asynchronous event notifications.",
    content: ["Webhook delivery is a backend-to-backend integration. The frontend should normally read resulting transaction status from BNWPay rather than receiving provider webhook credentials."]
  },
  {
    slug: "errors",
    title: "Errors",
    group: "MORE",
    description: "Handle API errors consistently in your application.",
    content: ["Handle errors using both the HTTP status code and the response body. Show users actionable messages without exposing stack traces, provider credentials or internal implementation details."]
  },
  {
    slug: "changelog",
    title: "Changelog",
    group: "MORE",
    description: "Track documentation and API changes.",
    content: ["Version 1.0.0 — Initial developer portal foundation. Endpoint examples are placeholders and must be reconciled with the live backend before external distribution."]
  }
];


export const navigation = [
  { label: "GETTING STARTED", items: ["overview", "introduction",] },
  {
    label: "AUTHENTICATION",
    items: [
      "accounts", "signin", "send-token",
      "verify-token", "reset-password",
    ]
  },
  {label: "KYC", items: ["verify-identity"]},
    {
      label: "WALLET", 
      items: [
        "create-wallet", "verify-pin"
      ]
    },
  // { 
  //   label: "API REFERENCE", 
  //   items: [
  //     // "users", "kyc", "wallets",
  //     // "banks", "transfers", "transactions", 
  //     // "airtime", "data", "bills"
  //   ],
  // },
  { label: "MORE", items: ["webhooks", "errors", "changelog"] }
];