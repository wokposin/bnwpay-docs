import { DocPage } from "../types/docs";

export const Introduction: DocPage = {
    slug: "introduction",
    title: "Introduction",
    group: "GETTING STARTED",
    description: "Understand the API conventions before making your first request.",
    content: [
        "All API requests should be made over HTTPS. Send JSON request bodies with the Content-Type header set to application/json.",
        "The API uses conventional HTTP status codes. A 2xx response indicates success; 4xx responses indicate a request or authorization issue; 5xx responses indicate a server-side failure.",
        // "Replace the example base URL with the development or production URL supplied by the backend team."
    ]
};