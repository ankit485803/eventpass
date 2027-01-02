
import { Link } from "react-router-dom";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white shadow-sm rounded-xl p-8 border border-gray-100">
        <div className="mb-8 border-b pb-4">
          <Link to="/" className="text-sm text-indigo-600 hover:underline">
            &larr; Back to EventPass
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-3">Terms of Service</h1>
          <p className="text-sm text-gray-500 mt-1">
            Last updated: January 2, 2027 &bull; EventPass (eventpass.researchkart.in)
          </p>
        </div>

        <div className="space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using <strong>EventPass</strong> at{" "}
              <code>https://eventpass.researchkart.in</code>, you agree to comply with these Terms of
              Service and use the platform responsibly.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">2. User Accounts</h2>
            <p>
              You are responsible for maintaining the security of your account credentials and for
              all activity occurring under your account. Organizers and admins are expected to post
              accurate event information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Acceptable Use</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Do not submit spam, fraudulent events, or unlawful content.</li>
              <li>Do not attempt to bypass role-based access controls or disrupt server availability.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Contact</h2>
            <p>
              For any questions regarding these terms, contact{" "}
              <a
                href="mailto:officialresearchkart@gmail.com"
                className="text-indigo-600 hover:underline"
              >
                officialresearchkart@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
