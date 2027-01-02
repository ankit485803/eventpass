import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white shadow-sm rounded-xl p-8 border border-gray-100">
        <div className="mb-8 border-b pb-4">
          <Link to="/" className="text-sm text-indigo-600 hover:underline">
            &larr; Back to EventPass
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-3">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mt-1">
            Last updated: January 2, 2027 &bull; EventPass (eventpass.researchkart.in)
          </p>
        </div>

        <div className="space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Information We Collect</h2>
            <p>
              When you register or sign in to <strong>EventPass</strong> (including via Google OAuth
              2.0), we collect only the basic profile information necessary to create and manage your
              account: your <strong>name</strong>, <strong>email address</strong>, selected{" "}
              <strong>role</strong> (Student or Organizer), and optional event{" "}
              <strong>interests</strong> used to personalize event recommendations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">2. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To authenticate your account securely using JWT or Google Sign-In.</li>
              <li>To display and manage your event bookings and organizer listings.</li>
              <li>To power personalized content-based event recommendations inside EventPass.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Data Sharing & Protection</h2>
            <p>
              We do <strong>not</strong> sell, rent, or transfer your Google user data or personal
              information to third parties, data brokers, or advertisers. Account data is stored
              securely in MongoDB Atlas with role-based access controls and HTTPS encryption in
              transit.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Account Deletion & Contact</h2>
            <p>
              If you would like to request deletion of your account or have questions about this
              Privacy Policy, please contact us at{" "}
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
