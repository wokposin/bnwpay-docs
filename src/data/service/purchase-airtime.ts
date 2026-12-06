
import { DocPage } from "../../types/docs";

export const PurchaseAirtime: DocPage = {
  slug: "purchase-airtime",
  title: "Purchase Airtime",
  group: "BILL PAYMENTS",
  description:
    "Purchase airtime for supported Nigerian mobile networks directly from a customer's BNWPay wallet.",

  content: [
    "The Purchase Airtime endpoint allows authenticated customers to buy airtime using their BNWPay wallet.",
    "The customer's wallet balance is reserved before the transaction is processed. Transactions may be completed immediately or remain in PROCESSING while the provider's response is being reconciled.",
    "Supported networks include MTN, Airtel, Glo, and 9mobile. The minimum airtime purchase amount is ₦50.",
  ],

  endpoint: {
    id: "purchase-airtime",
    title: "Purchase Airtime",
    method: "POST",
    path: "/airtime/purchase",
    summary: "Purchase airtime from a BNWPay wallet.",
    description:
      "Initiates an airtime purchase using the customer's selected wallet and sends the transaction to the VTPass provider for processing.",
    auth: true,

    headers: [
      {
        name: "Content-Type",
        value: "application/json",
        description: "Indicates that the request body contains JSON data.",
      },
      {
        name: "Authorization",
        value: "Bearer <your-auth-token>",
        description: "A valid access token belonging to the authenticated customer.",
      },
    ],

    body: `{
  "phone": "08012345678",
  "serviceId": "mtn",
  "amount": 500,
  "walletId": "your-wallet-id"
}`,
response: `{
  "message": "Airtime purchase successful.",
  "status": "SUCCESSFUL",
  "reference": "202612061234567890"
}`,

    errors: [
      {
        code: 400,
        description:
          "Required fields are missing, the network is unsupported, the phone number or amount is invalid, the wallet is inactive, the wallet has insufficient balance, or the airtime purchase failed.",
      },
      {
        code: 401,
        description:
          "Authentication is required or the supplied access token is invalid.",
      },
      {
        code: 404,
        description:
          "The specified wallet could not be found or does not belong to the authenticated customer.",
      },
      {
        code: 500,
        description:
          "An unexpected server error occurred while processing the airtime purchase.",
      },
    ],

    notes: [
      "Authentication is required. The customer ID is obtained from the Bearer token.",
      "The phone field must contain a valid Nigerian mobile number.",
      "Supported serviceId values are mtn, airtel, glo, and 9mobile.",
      "The minimum purchase amount is ₦50.",
      "The walletId must belong to the authenticated customer.",
      "The wallet must have ACTIVE status.",
      "The customer's available wallet balance is reserved before the provider processes the transaction.",
      "A successful transaction returns status SUCCESSFUL.",
      "A transaction awaiting provider confirmation may return status PROCESSING.",
      "A failed transaction returns an error and the reserved wallet balance is restored.",
      "The transaction reference can be used to track the purchase.",
      "The service checks for possible duplicate purchases within a 30-second window.",
      "A duplicate-purchase response may return POSSIBLE_DUPLICATE and request confirmation. Ensure the controller exposes requiresConfirmation if the frontend needs this information.",
      "Transactions that remain unresolved are subject to background reconciliation.",
      "The response examples are illustrative; use the actual service response structure.",
    ],
  },
};
