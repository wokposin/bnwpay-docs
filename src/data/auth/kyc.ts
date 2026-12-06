
import { DocPage } from "../../types/docs";

export const VerifyIdentity: DocPage = {
  slug: "verify-identity",
  title: "Verify Identity",
  group: "KYC",
  description: "Verify a customer's Bank Verification Number (BVN) or National Identification Number (NIN).",

  content: [
    "The Verify Identity endpoint allows authenticated customers to submit their BVN or NIN for identity verification.",
    "The supplied identity information is verified through Monnify using the customer's registered personal information, including name, date of birth, and phone number.",
    "Customers must have a date of birth on their BNWPay profile before identity verification can proceed.",
    "If the submitted identity information matches the customer's profile, the identity is marked as VERIFIED.",
    "If the information does not match, the verification is marked as MISMATCH and submitted for manual review.",
    "The system automatically synchronizes the customer's KYC level based on successful BVN and NIN verification."
  ],

  endpoint: {
    id: "verify-identity",
    title: "Verify Identity",
    method: "POST",
    path: "/kyc/verify-identity",
    summary: "Submit BVN or NIN for identity verification.",
    description: "Verifies a customer's BVN or NIN through Monnify and updates their KYC verification status.",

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

    body: `{
  "identityType": "BVN",
  "identityNumber": "12345678901"
}`,

    response: `{
  "success": true,
  "message": "BVN verified successfully.",
  "data": {
    "success": true,
    "skipped": false,
    "message": "BVN verified successfully.",
    "status": "VERIFIED"
  }
}`,

    errors: [
      {
        code: 400,
        description: "Identity type or identity number is missing, invalid, or does not meet the required format. Supported identity types are BVN and NIN."
      },
      {
        code: 404,
        description: "The authenticated customer was not found."
      },
      {
        code: 409,
        description: "The customer has no date of birth on their profile, or a different identity number has already been verified for this identity type."
      },
      {
        code: 500,
        description: "An unexpected server error or identity verification provider error occurred."
      }
    ],

    notes: [
      "Authentication is required.",
      "The user ID is extracted from the authenticated request.",
      "Supported identity types are BVN and NIN.",
      "Identity numbers must contain exactly 11 digits.",
      "The customer's date of birth must be available on their profile.",
      "Identity verification is performed through Monnify.",
      "A successful match updates the identity status to VERIFIED.",
      "A mismatch updates the identity status to MISMATCH for manual review.",
      "Verification failures from the provider update the identity status to FAILED.",
      "Repeated submissions of an already verified identity number are skipped.",
      "A different identity number cannot replace an already verified identity through this endpoint.",
      "An identity verification already marked PENDING or UNDER_REVIEW is not submitted again when the same identity number is provided.",
      "KYC level is synchronized based on verified identities: one verified identity qualifies for TIER1, while both BVN and NIN verified qualify for TIER2."
    ]
  }
};