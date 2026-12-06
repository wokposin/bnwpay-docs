
import { DocPage } from "../../types/docs";

export const GetServiceVariations: DocPage = {
  slug: "service-variations",
  title: "Get Service Variations",
  group: "BILL PAYMENTS",
  description:
    "Retrieve available mobile data plans and television subscription packages from supported service providers.",

  content: [
    "This endpoint retrieves available service variations from VTPass based on the supplied serviceId.",
    "It supports mobile data subscriptions and television subscriptions, including DStv, GOtv, Startimes, and Showmax.",
    "Each variation provides information about an available subscription plan, including its variation code, name, and price.",
    "Service variations are cached for 24 hours to reduce repeated requests to VTPass and improve response time.",
  ],

  endpoint: {
    id: "get-service-variations",
    title: "Get Service Variations",
    method: "GET",
    path: "/services/variation",
    summary: "Retrieve available data and TV subscription plans.",
    description:
      "Returns available subscription plans for the specified mobile network or television service provider.",
    auth: true,

    headers: [
      {
        name: "Authorization",
        value: "Bearer <your-auth-token>",
        description: "A valid access token belonging to the authenticated customer.",
      },
    ],

    body: `No request body required.`,

    response: `{
  "success": true,
  "message": "Data plan variations retrieved successfully.",
  "data": {
    "ServiceName": "MTN DATA",
    "serviceID": "mtn-data",
    "convinience_fee": "0",
    "variations": [
      {
        "variation_code": "mtn-10gb-30",
        "name": "10GB Data - 30 Days",
        "variation_amount": "5000"
      },
      {
        "variation_code": "mtn-20gb-30",
        "name": "20GB Data - 30 Days",
        "variation_amount": "7500"
      }
    ]
  }
}`,

    errors: [
      {
        code: 400,
        description: "The serviceId query parameter is missing.",
      },
      {
        code: 401,
        description:
          "Authentication is required or the supplied access token is invalid.",
      },
      {
        code: 500,
        description:
          "An unexpected server error occurred while retrieving service variations.",
      },
    ],

    notes: [
      "Authentication is required. The customer ID is obtained from the Bearer token.",
      "The serviceId query parameter determines the type of subscription plans to retrieve.",
      "Supported mobile data service IDs include mtn-data, glo-data, airtel-data, and 9mobile-data.",
      "Supported television service IDs include gotv, dstv, startimes, and showmax.",
      "Example: GET /services/variation?serviceId=mtn-data retrieves MTN data plans.",
      "Example: GET /services/variation?serviceId=gotv retrieves GOtv subscription packages.",
      "The service checks Redis cache before requesting variations from VTPass.",
      "Cached variations are valid for 24 hours.",
      "If cached data is unavailable, fresh variations are retrieved from VTPass and stored in Redis.",
      "Each available plan includes a variation_code, name, and variation_amount.",
      "Use the returned variation_code when submitting the corresponding subscription purchase.",
      "The variation_amount represents the price returned by VTPass.",
      "The service normalizes the variations property to support both variations and the provider's misspelled varations property.",
    ],
  },
};
