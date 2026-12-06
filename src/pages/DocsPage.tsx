import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Code2 } from "lucide-react";
import { pages } from "../data/docs";
import EndpointReference from "../components/EndpointReference";

export default function DocsPage() {
  const { slug = "overview" } = useParams();
  const page = pages.find((item) => item.slug === slug) ?? pages[0];
  const index = pages.findIndex((item) => item.slug === page.slug);
  const previous = pages[index - 1];
  const next = pages[index + 1];

  return <main className="mx-auto w-full max-w-[1180px] px-5 py-10 sm:px-8 lg:px-12">
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_220px]">
      <article className="min-w-0">
        <div className="mb-5 flex items-center gap-2 text-xs text-slate-400"><span>Documentation</span><span>/</span><span>{page.group.toLowerCase()}</span></div>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand"><BookOpen size={13} /> {page.group}</div>
        <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{page.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-500">{page.description}</p>

        {page.slug === "overview" && <div className="mt-8 rounded-2xl bg-navy p-6 text-white sm:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-200"><Code2 size={17} /> BNWPay API</div>
          <h2 className="mt-4 max-w-xl text-2xl font-bold leading-tight sm:text-3xl">Build, integrate and launch with confidence.</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">A practical reference for connecting your application to BNWPay services.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/docs/introduction" className="rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500">Get started <ArrowRight size={15} className="ml-1 inline" /></Link>
            <Link to="/docs/authentication" className="rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">Authentication</Link>
          </div>
        </div>}

        <div className="mt-8 space-y-5">
          {page.content?.map((paragraph, i) => <p key={i} className="text-sm leading-7 text-slate-600">{paragraph}</p>)}
        </div>

        {page.slug === "introduction" && <div className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-ink">Base URLs</h2>
          <div className="overflow-hidden rounded-xl border border-line">
            <div className="grid gap-2 border-b border-line p-4 sm:grid-cols-[110px_1fr]">
              <span className="text-xs font-semibold text-slate-500">Development</span>
              <code className="break-all text-xs text-brand">
                http://localhost:3003/api/v1
              </code>
            </div>
            <div className="grid gap-2 p-4 sm:grid-cols-[110px_1fr]">
              <span className="text-xs font-semibold text-slate-500">Production</span>
              <code className="break-all text-xs text-brand">
                https://test-api.smart-business.wiventory.com/ap1/v1
              </code>
            </div>
          </div>
          {/* <p className="mt-2 text-xs text-slate-400">Replace these placeholders with the actual environment URLs before sharing.</p> */}
        </div>}

        {page.endpoint && <EndpointReference endpoint={page.endpoint} />}

        {page.slug === "errors" && <div className="mt-8 overflow-hidden rounded-xl border border-line">
          {[{ code: "400", name: "Bad Request", detail: "The request is invalid or incomplete." }, { code: "401", name: "Unauthorized", detail: "Authentication is missing or invalid." }, { code: "403", name: "Forbidden", detail: "The authenticated user cannot perform this action." }, { code: "404", name: "Not Found", detail: "The requested resource does not exist." }, { code: "409", name: "Conflict", detail: "The request conflicts with the current resource state." }, { code: "422", name: "Unprocessable Entity", detail: "The request is syntactically valid but fails validation." }, { code: "429", name: "Too Many Requests", detail: "The request rate limit has been exceeded." }, { code: "500", name: "Internal Server Error", detail: "An unexpected server error occurred." }].map((item) => <div key={item.code} className="grid gap-1 border-b border-line p-4 last:border-0 sm:grid-cols-[55px_170px_1fr]"><code className="text-xs font-bold text-rose-600">{item.code}</code><span className="text-sm font-semibold text-ink">{item.name}</span><span className="text-sm text-slate-500">{item.detail}</span></div>)}
        </div>}

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6">
          {previous ? <Link to={`/docs/${previous.slug}`} className="group flex min-w-0 items-center gap-2 text-left"><ArrowLeft size={16} className="shrink-0 text-slate-400 group-hover:text-brand" /><span><span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">Previous</span><span className="text-sm font-semibold text-ink group-hover:text-brand">{previous.title}</span></span></Link> : <span />}
          {next ? <Link to={`/docs/${next.slug}`} className="group flex min-w-0 items-center gap-2 text-right"><span><span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">Next</span><span className="text-sm font-semibold text-ink group-hover:text-brand">{next.title}</span></span><ArrowRight size={16} className="shrink-0 text-slate-400 group-hover:text-brand" /></Link> : <span />}
        </div>
      </article>

      <aside className="hidden xl:block">
        <div className="sticky top-28 border-l border-line pl-5">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">On this page</p>
          <a href="#" className="block border-l-2 border-brand py-1 pl-3 text-xs font-semibold text-brand">Overview</a>
          {page.endpoint && <a href="#endpoint" className="mt-2 block py-1 pl-3 text-xs text-slate-500 hover:text-brand">Endpoint reference</a>}
          <div className="mt-7 rounded-xl bg-canvas p-4">
            <CheckCircle2 size={17} className="text-emerald-600" />
            <p className="mt-2 text-xs font-semibold text-navy">Need access?</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Speak with the BNWPay team to obtain your development credentials.</p>
            <a href="mailto:developers@bnwpay.com" className="mt-3 inline-block text-xs font-semibold text-brand hover:underline">Contact us</a>
          </div>
        </div>
      </aside>
    </div>
  </main>;
}