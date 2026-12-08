
import { LockKeyhole } from "lucide-react";
import type { Endpoint } from "../types/docs";
import MethodBadge from "./MethodBadge";
import CodeBlock from "./CodeBlock";

export default function EndpointReference({ endpoint }: { endpoint: Endpoint }) {
  return (
    <section className="mt-9 border-t border-line pt-8">
      <div className="flex flex-wrap items-center gap-3">
        <MethodBadge method={endpoint.method} />

        <code className="break-all text-sm font-semibold text-ink">
          {endpoint.path}
        </code>

        {endpoint.auth && (
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <LockKeyhole size={13} /> Bearer token
          </span>
        )}

        {!endpoint.auth && (
          <span className="text-xs text-slate-500">Public endpoint</span>
        )}
      </div>

      <h2 className="mt-5 text-xl font-bold text-ink">{endpoint.title}</h2>

      <p className="mt-2 text-sm leading-7 text-slate-600">
        {endpoint.summary} {endpoint.description}
      </p>

      {/* Headers */}
      {endpoint.headers?.length ? (
        <>
          <h3 className="mb-3 mt-7 text-sm font-semibold text-ink">
            Headers
          </h3>

          <div className="overflow-hidden rounded-xl border border-line">
            {endpoint.headers.map((header) => (
              <div
                key={header.name}
                className="grid gap-1 border-b border-line p-3 last:border-0 sm:grid-cols-[150px_1fr]"
              >
                <code className="text-xs font-semibold text-brand">
                  {header.name}
                </code>

                <div>
                  <code className="text-xs text-ink">{header.value}</code>
                  <p className="mt-1 text-xs text-slate-500">
                    {header.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {/* Query Parameters */}
      {endpoint.queryParams?.length ? (
        <>
          <h3 className="mb-3 mt-7 text-sm font-semibold text-ink">
            Query Parameters
          </h3>

          <p className="mb-3 text-xs text-slate-500">
            Parameters passed through the request URL.
          </p>

          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-canvas">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500">
                    Parameter
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500">
                    Example
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500">
                    Required
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500">
                    Description
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-line">
                {endpoint.queryParams.map((param) => (
                  <tr key={param.name}>
                    <td className="px-4 py-3">
                      <code className="font-semibold text-brand">
                        {param.name}
                      </code>
                    </td>

                    <td className="px-4 py-3">
                      <code className="text-xs text-slate-600">
                        {param.value}
                      </code>
                    </td>

                    <td className="px-4 py-3">
                      {param.required ? (
                        <span className="rounded-md bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-600">
                          Required
                        </span>
                      ) : (
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-500">
                          Optional
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 text-slate-500">
                      {param.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      {/* Request Body */}
      {endpoint.body && (
        <>
          <h3 className="mb-3 mt-7 text-sm font-semibold text-ink">
            Request body
          </h3>
          <CodeBlock code={endpoint.body} />
        </>
      )}

      {/* Response */}
      <h3 className="mb-3 mt-7 text-sm font-semibold text-ink">
        Example response
      </h3>

      <CodeBlock code={endpoint.response} />

      {/* Errors */}
      {endpoint.errors?.length ? (
        <>
          <h3 className="mb-3 mt-7 text-sm font-semibold text-ink">
            Possible responses
          </h3>

          <div className="overflow-hidden rounded-xl border border-line">
            {endpoint.errors.map((error) => (
              <div
                key={error.code}
                className="grid gap-1 border-b border-line p-3 last:border-0 sm:grid-cols-[70px_1fr]"
              >
                <code className="text-xs font-bold text-rose-600">
                  {error.code}
                </code>

                <span className="text-sm text-slate-600">
                  {error.description}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {/* Integration Notes */}
      {endpoint.notes?.length ? (
        <>
          <h3 className="mb-2 mt-7 text-sm font-semibold text-ink">
            Integration notes
          </h3>

          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
            {endpoint.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
