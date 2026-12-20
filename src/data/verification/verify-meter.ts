import { DocPage } from "../../types/docs";

export const VerifyElectricityMeter: DocPage = {
  slug: "verify-electricity-meter",
  title: "Verify Electricity Meter",
  group: "VERIFICATION",
  description:
    "Verify a customer's electricity meter details before purchasing electricity tokens.",

  content: [
    "The endpoint retrieves the customer's registered name, meter address, outstanding arrears, minimum purchase amount, and vending eligibility.",
    "Supported electricity distribution companies include Ikeja Electric, Yola Electric, Eko Electric, Kano Electric, Port Harcourt Electric, Jos Electric, Ibadan Electric, Kaduna Electric, Abuja Electric, Enugu Electric, Benin Electric, and Aba Electric.",
    "A successful verification is cached against the authenticated customer for 24 hours. This cached verification can subsequently be used when purchasing electricity."
  ],

  endpoint: {
    id: "verify-electricity-meter",
    title: "Verify Electricity Meter",
    method: "POST",
    path: "/electricity/verify",
    summary: "Verify an electricity meter before purchasing electricity.",
    description:
      "Validates an electricity meter through VTPass and caches the verification details for subsequent electricity purchases.",
    auth: true,

    headers: [
      {
        name: "Content-Type",
        value: "application/json",
        description: "Indicates that the request body contains JSON data."
      },
      {
        name: "Authorization",
        value: "Bearer <your-auth-token>",
        description:
          "A valid access token belonging to the authenticated customer."
      }
    ],

    body: `{
  "meterNumber": "12345678901",
  "serviceId": "ikeja-electric",
  "meterType": "prepaid" | "postpaid"
}`,

    response: `{
  "success": true,
  "message": "Meter verified successfully.",
  "data": {
    "customerName": "John Doe",
    "address": "123 Example Street, Lagos",
    "meterNumber": "12345678901",
    "meterType": "prepaid" | "postpaid",
    "minimumPurchaseAmount": "1000",
    "canVend": "yes",
    "customerArrears": "0"
  }
}`,

    errors: [
      {
        code: 400,
        description:
          "Required fields are missing, the electricity distribution company is unsupported, the meter details are invalid, or the meter verification failed."
      },
      {
        code: 401,
        description:
          "Authentication is required or the supplied access token is invalid."
      },
      {
        code: 500,
        description:
          "An unexpected server error occurred while verifying the electricity meter."
      }
    ],

    notes: [
      "Authentication is required. The customer ID is obtained from the Bearer token.",
      "The meterNumber field must contain a valid electricity meter number.",
      "The serviceId field identifies the electricity distribution company (DISCO) supported by VTPass.",
      "Supported serviceId values are: ikeja-electric, yola-electric, eko-electric, kano-electric, portharcourt-electric, jos-electric, ibadan-electric, kaduna-electric, abuja-electric, enugu-electric, benin-electric, and aba-electric.",
      "The meterType field specifies the meter category. Supported values are prepaid and postpaid.",
      "A successful verification returns the registered customer name and meter address.",
      "The response may include outstanding customer arrears and the minimum purchase amount.",
      "The canVend field indicates whether electricity can be purchased for the meter.",
      "Successful verification details are cached for 24 hours.",
      "The verification cache is associated with the authenticated customer using their user ID.",
      "Each customer has one active cached electricity meter verification. Verifying another meter replaces the previously cached verification.",
      "The cached verification can be used during the subsequent electricity purchase process.",
      "A meter verification must be successful before proceeding with electricity purchase.",
      "A failed verification is not cached.",
      "The response examples are illustrative; actual values depend on the electricity distribution company and VTPass response."
    ]
  }
}