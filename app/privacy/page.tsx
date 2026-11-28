import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ClearContract collects, uses, and protects your personal information and contract data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#05080E]">
      <Navbar />
      <main className="flex-1 py-20 px-5">
        <article className="max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-zinc-500 text-sm mb-12">Last updated: November 28, 2026</p>

          <div className="space-y-10 text-zinc-300 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">1. Overview</h2>
              <p className="text-zinc-400">
                ClearContract (&quot;we&quot;, &quot;us&quot;) is an AI contract analysis
                service. This policy explains what data we collect, how we use it, and
                the rights you have over your information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">2. Data we collect</h2>
              <p className="text-zinc-400">We collect only what we need to run the service:</p>
              <ul className="list-disc pl-6 space-y-2 text-zinc-400">
                <li>
                  <strong className="text-zinc-300">Contracts you submit</strong>: pasted
                  text, PDFs, and photos, used only to produce your analysis.
                </li>
                <li>
                  <strong className="text-zinc-300">Account email</strong>, only if you
                  choose to sign in. Accounts are managed by Clerk, our authentication
                  provider. You can use ClearContract without an account.
                </li>
                <li>
                  <strong className="text-zinc-300">Usage counts</strong>: for signed-in
                  users, the number of analyses run each month.
                </li>
                <li>
                  <strong className="text-zinc-300">Basic server logs</strong>: request
                  times, status codes, and error messages. These do not include your
                  contract text.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">3. How we use it</h2>
              <p className="text-zinc-400">
                Your contract is sent to Anthropic&apos;s Claude API, which reads it and
                returns the analysis to you. Text from PDFs is extracted on our server
                first; photos are sent as images. Your email is used only to sign you in.
                We do not use your contracts to train AI models.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">4. Retention</h2>
              <ul className="list-disc pl-6 space-y-2 text-zinc-400">
                <li>
                  <strong className="text-zinc-300">Contracts</strong>: processed during
                  the request and not saved by ClearContract. The analysis lives in your
                  browser tab until you close it or download it as a PDF.
                </li>
                <li>
                  <strong className="text-zinc-300">Accounts</strong>: your email and
                  usage counts are kept while your account exists. Email us and we will
                  delete them.
                </li>
                <li>
                  <strong className="text-zinc-300">Server logs</strong>: kept by our
                  hosting provider for a short period, then deleted automatically.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">5. We never sell your data</h2>
              <p className="text-zinc-400">
                We do not sell, rent, or share your personal information or contract
                content with advertisers or data brokers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">6. Subprocessors</h2>
              <p className="text-zinc-400">
                We rely on these third-party services: Anthropic (AI analysis), Clerk
                (sign-in), Vercel (hosting), and a managed database provider (account
                records only). Each has its own privacy policy and security commitments.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">7. Your rights (GDPR &amp; CCPA)</h2>
              <p className="text-zinc-400">
                You have the right to access, correct, export, or delete your personal
                data, and to opt out of any sale of personal information (we do not sell
                it). To exercise any of these rights, email{" "}
                <a
                  href="mailto:support@clrct.com"
                  className="text-zinc-200 hover:text-white"
                >
                  support@clrct.com
                </a>
                .
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">8. Security</h2>
              <p className="text-zinc-400">
                Data is transmitted over TLS. Authentication tokens are managed by
                Clerk. We follow industry-standard practices for production access
                control. No system is perfectly secure; if you discover a vulnerability,
                please report it to{" "}
                <a
                  href="mailto:support@clrct.com"
                  className="text-zinc-200 hover:text-white"
                >
                  support@clrct.com
                </a>
                .
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-white">9. Contact</h2>
              <p className="text-zinc-400">
                Privacy questions or data requests:{" "}
                <a
                  href="mailto:support@clrct.com"
                  className="text-zinc-200 hover:text-white"
                >
                  support@clrct.com
                </a>
                . We respond within 48 hours.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
