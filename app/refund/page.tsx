export default function RefundPage() {
  return (
    <main className="pt-20">
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">Refund Policy</h1>
            <p className="text-steel text-lg">
              Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">1. Refund Eligibility</h2>
              <p className="text-steel leading-relaxed">
                Acme Global offers a 30-day money-back guarantee for eligible customers. If you are not satisfied with
                your purchase within 30 days of your initial payment, you may request a full refund of your service
                fees.
              </p>

              <h3 className="text-2xl font-bold text-navy mt-6 mb-3">Eligible Refunds:</h3>
              <ul className="list-disc list-inside text-steel space-y-2">
                <li>Requests made within 30 days of initial purchase</li>
                <li>Monthly and annual subscription plans</li>
                <li>Unused service credits</li>
              </ul>

              <h3 className="text-2xl font-bold text-navy mt-6 mb-3">Non-Eligible for Refund:</h3>
              <ul className="list-disc list-inside text-steel space-y-2">
                <li>Custom implementation and professional services</li>
                <li>Requests made more than 30 days after purchase</li>
                <li>Refunded amounts previously claimed</li>
                <li>Fraudulent or abusive accounts</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">2. How to Request a Refund</h2>
              <p className="text-steel leading-relaxed">
                To request a refund, please contact our support team at refunds@acmeglobal.com with:
              </p>
              <ul className="list-disc list-inside text-steel space-y-2 mt-3">
                <li>Your account email address</li>
                <li>Order number or subscription ID</li>
                <li>Reason for requesting a refund</li>
              </ul>
              <p className="text-steel leading-relaxed mt-4">
                Our team will review your request and process eligible refunds within 5-10 business days.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">3. Refund Processing</h2>
              <p className="text-steel leading-relaxed">
                Once approved, refunds will be processed back to your original payment method. Please allow 5-10
                business days for the refund to appear in your account, depending on your financial institution's
                processing time.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">4. Cancellation Policy</h2>
              <p className="text-steel leading-relaxed">
                You may cancel your subscription at any time through your account dashboard. Cancellations take effect
                at the end of your current billing cycle. No refunds will be issued for partially used billing periods.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">5. Exceptions and Special Cases</h2>
              <p className="text-steel leading-relaxed">
                We understand that special circumstances may arise. For enterprise customers or cases not covered by
                this policy, please contact our sales team at sales@acmeglobal.com for consideration.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">6. Contact Us</h2>
              <p className="text-steel leading-relaxed">
                If you have questions about our refund policy, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                <p className="text-navy font-semibold">Email: refunds@acmeglobal.com</p>
                <p className="text-navy font-semibold">Phone: +1 (202) 555-0123</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}
