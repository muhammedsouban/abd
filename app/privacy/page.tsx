export default function PrivacyPage() {
  return (
    <main className="pt-20">
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">Privacy Policy</h1>
            <p className="text-steel text-lg">
              Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">1. Introduction</h2>
              <p className="text-steel leading-relaxed">
                Acme Global ("we", "our", or "us") operates the acmeglobal.com website and platform. This page informs
                you of our policies regarding the collection, use, and disclosure of personal data when you use our
                Service and the choices you have associated with that data.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">2. Information Collection and Use</h2>
              <p className="text-steel leading-relaxed">
                We collect several different types of information for various purposes to provide and improve our
                Service to you.
              </p>

              <h3 className="text-2xl font-bold text-navy mt-6 mb-3">2.1 Personal Data</h3>
              <p className="text-steel leading-relaxed">
                While using our Service, we may ask you to provide us with certain personally identifiable information
                that can be used to contact or identify you ("Personal Data"). This may include, but is not limited to:
              </p>
              <ul className="list-disc list-inside text-steel space-y-2 mt-3">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Phone number</li>
                <li>Address, State, Province, ZIP/Postal code, City</li>
                <li>Cookies and Usage Data</li>
              </ul>

              <h3 className="text-2xl font-bold text-navy mt-6 mb-3">2.2 Usage Data</h3>
              <p className="text-steel leading-relaxed">
                We may also collect information on how the Service is accessed and used ("Usage Data"). This may include
                information such as your computer's Internet Protocol address (e.g. IP address), browser type, browser
                version, the pages you visit, the time and date of your visit, and other diagnostic data.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">3. Use of Data</h2>
              <p className="text-steel leading-relaxed">Acme Global uses the collected data for various purposes:</p>
              <ul className="list-disc list-inside text-steel space-y-2 mt-3">
                <li>To provide and maintain our Service</li>
                <li>To notify you about changes to our Service</li>
                <li>To allow you to participate in interactive features of our Service</li>
                <li>To provide customer support</li>
                <li>To gather analysis or valuable information so we can improve our Service</li>
                <li>To monitor the usage of our Service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">4. Security of Data</h2>
              <p className="text-steel leading-relaxed">
                The security of your data is important to us, but remember that no method of transmission over the
                Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable
                means to protect your Personal Data, we cannot guarantee its absolute security. We implement industry
                standard encryption, secure data centers, and regular security audits to protect your information.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">5. Contact Us</h2>
              <p className="text-steel leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                <p className="text-navy font-semibold">Email: privacy@acmeglobal.com</p>
                <p className="text-navy font-semibold">Phone: +1 (202) 555-0123</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}
