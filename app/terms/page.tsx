export default function TermsPage() {
  return (
    <main className="pt-20">
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">Terms of Service</h1>
            <p className="text-steel text-lg">
              Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">1. Agreement to Terms</h2>
              <p className="text-steel leading-relaxed">
                By accessing and using this website and platform, you accept and agree to be bound by the terms and
                provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">2. Use License</h2>
              <p className="text-steel leading-relaxed">
                Permission is granted to temporarily download one copy of the materials (information or software) on
                Acme Global's website and platform for personal, non-commercial transitory viewing only. This is the
                grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside text-steel space-y-2 mt-3">
                <li>Modifying or copying the materials</li>
                <li>Using the materials for any commercial purpose or for any public display</li>
                <li>
                  Attempting to decompile, reverse engineer, disassemble, or otherwise discovering any source code
                </li>
                <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">3. Disclaimer</h2>
              <p className="text-steel leading-relaxed">
                The materials on Acme Global's website and platform are provided on an "as is" basis. Acme Global makes
                no warranties, expressed or implied, and hereby disclaims and negates all other warranties including,
                without limitation, implied warranties or conditions of merchantability, fitness for a particular
                purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">4. Limitations</h2>
              <p className="text-steel leading-relaxed">
                In no event shall Acme Global or its suppliers be liable for any damages (including, without limitation,
                damages for loss of data or profit, or due to business interruption) arising out of the use or inability
                to use the materials on Acme Global's website or platform, even if Acme Global or an authorized
                representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">5. Accuracy of Materials</h2>
              <p className="text-steel leading-relaxed">
                The materials appearing on Acme Global's website and platform could include technical, typographical, or
                photographic errors. Acme Global does not warrant that any of the materials on its website or platform
                are accurate, complete, or current. Acme Global may make changes to the materials contained on its
                website and platform at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">6. Links</h2>
              <p className="text-steel leading-relaxed">
                Acme Global has not reviewed all of the sites linked to its website and platform and is not responsible
                for the contents of any such linked site. The inclusion of any link does not imply endorsement by Acme
                Global of the site. Use of any such linked website is at the user's own risk.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">7. Modifications</h2>
              <p className="text-steel leading-relaxed">
                Acme Global may revise these terms of service for its website and platform at any time without notice.
                By using this website and platform, you are agreeing to be bound by the then current version of these
                terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-navy mb-4">8. Contact Us</h2>
              <p className="text-steel leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                <p className="text-navy font-semibold">Email: legal@acmeglobal.com</p>
                <p className="text-navy font-semibold">Phone: +1 (202) 555-0123</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}
