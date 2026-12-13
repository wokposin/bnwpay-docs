import { DocPage } from "../../types/docs";

export const AuthPages: DocPage = {
  slug: "signin",
  title: "Login",
  group: "AUTHENTICATION",
  description: "Authenticate requests using your BNWPay access token.",
  content: [
    "After a successful login, the API returns authentication credentials. Include the access token in the Authorization header when calling protected endpoints.",
    "Do not hard-code credentials or expose secrets in source control. Follow the backend team's token storage and refresh-token policy."
  ],
  endpoint: {
    id: "login",
    title: "Login",
    method: "POST",
    path: "/auth/login",
    summary: "Authenticate a registered user.",
    description: "Submit the user's login credentials. The example fields and response must be checked against the current backend implementation.",
    auth: false,
    headers: [{ name: "Content-Type", value: "application/json", description: "Indicates that the request body is JSON." }],
    body: `{
  "email": "user@example.com",
  "password": "your-password",
  export interface LoginInput {
  identifier: string;
  password: string;

  device: {
    deviceId: string;
    deviceName?: string;
    deviceModel?: string;
    platform: string;
    osVersion?: string;
  }
}`,
    response: `{
  "success": true,
  "message": "Login successfully.",
  "data": {
    "authToken": "<access-token>",
    "transactions": [],
    "wallet": {
      "walletReference": "BNWpay-<unique-reference>",
      "accountNumber": "<account-number>",
      "accountName": "<account-name>",
      "walletName": "BNWPAY WALLET",
      "bankName": "<bank-name>",
      "provider": "MONNIFY",
      "sortCode": "<bank-code>",
      "currency": "NGN",
      "availableBalance": 0,
      "ledgerBalance": 0,
      "status": "ACTIVE"
    },
    "user": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "user@example.com"
    }
  }
}`,
    errors: [
      { code: 400, description: "Missing or invalid request fields." },
      { code: 401, description: "The supplied credentials are invalid." },
      { code: 423, description: "The account is locked or restricted, if supported by the backend." }
    ],
    notes: [
      "The wallet field returns null if the customer has not created a wallet.",
      "If a wallet exists, the wallet field contains the customer's wallet and funding account details.",
      "The transactions field returns an empty array when no transactions are available."
    ]
  }
};