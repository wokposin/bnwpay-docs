import type { DocPage } from "../types/docs";
import { CreateAccount } from "./auth/create-account";
import { VerifyIdentity } from "./auth/kyc";
import { AuthPages } from "./auth/login";
import { ResetPassword } from "./auth/reset-password";
import { SendToken } from "./auth/send-token";
import { VerifyToken } from "./auth/verify-token";
import { Introduction } from "./introduction";
import { PurchaseAirtime } from "./service/purchase-airtime";
import { PurchaseData } from "./service/purchase-data";
import { PurchaseElectricity } from "./service/purchase-electricity";
import { RequeryTransaction } from "./service/retry";
import { GetServiceVariations } from "./service/variation";
import { ResetPin } from "./transaction-pin/reset-pin";
import { VerifyPin } from "./transaction-pin/verify-pin";
import { VerifyBankAccount } from "./transfer/verify-bank";
import { VerifyElectricityMeter } from "./verification/verify-meter";
import { CreateWallet } from "./wallet/create-wallet";

export const pages: DocPage[] = [
  Introduction,

  ResetPassword,
  AuthPages,
  CreateAccount,
  VerifyToken,
  SendToken,

  VerifyIdentity,

  CreateWallet,

  VerifyPin,
  ResetPin,

  PurchaseAirtime,
  PurchaseData,
  GetServiceVariations,
  RequeryTransaction,

  VerifyBankAccount,

  VerifyElectricityMeter,
  PurchaseElectricity,
  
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
  { label: "KYC", items: ["verify-identity"] },
  {
    label: "WALLET",
    items: [
      "create-wallet",
    ]
  },
  {
    label: "TRANSACTION PIN",
    items: [
      "verify-pin", "reset-pin"
    ]
  },
   {
    label: "BILL PAYMENTS",
    items: [
      "purchase-airtime",
       "purchase-data",
       "service-variations",
       "requery-transaction",
       "purchase-electricity",
    ]
  },
   {
    label: "TRANSFERS",
    items: [
      "verify-bank-account",
    ]
  },
   {
    label: "VERIFICATION",
    items: [
      "verify-electricity-meter",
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