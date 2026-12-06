export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface Endpoint {
  id: string;
  title: string;
  method: HttpMethod;
  path: string;
  summary: string;
  description: string;
  auth: boolean;
  headers?: { name: string; value: string; description: string }[];
  body?: string;
  response: string;
  errors?: { code: number; description: string }[];
  notes?: string[];
}

export interface DocPage {
  slug: string;
  title: string;
  group: string;
  description: string;
  content?: string[];
  endpoint?: Endpoint;
}