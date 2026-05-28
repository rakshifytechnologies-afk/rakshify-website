import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Terms() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <button
          onClick={() => setLocation('/')}
          className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors mb-10"
          data-testid="back-home-btn"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <h1 className="text-4xl font-bold mb-4 text-white font-display">Terms & Conditions</h1>
        <p className="text-gray-400 mb-12 text-sm">Last updated: May 23, 2026</p>

        <div className="prose prose-invert max-w-none space-y-10 text-gray-300 leading-relaxed">

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the services of Rakshify Technologies ("Rakshify", "we", "us"), you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Services</h2>
            <p>Rakshify Technologies provides the following digital services:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Website Design and Development</li>
              <li>Real Estate Website Development</li>
              <li>HRMS Software Solutions</li>
              <li>GPS Child Safety Solutions</li>
              <li>Mobile Application Development</li>
              <li>Business Branding</li>
              <li>Meta Ads Management</li>
              <li>Custom Software Development</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Project Terms</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All projects require a written agreement or purchase order before commencement</li>
              <li>A minimum advance payment of 50% is required before project initiation</li>
              <li>Final payment is due upon project completion before delivery</li>
              <li>Project timelines begin after receipt of all required content and materials from the client</li>
              <li>Revisions are limited to the scope defined in the project agreement</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Intellectual Property</h2>
            <p>
              Upon full payment, clients receive full ownership of all custom-designed deliverables. Rakshify retains the right to display completed projects in our portfolio unless explicitly agreed otherwise. Third-party tools, plugins, and frameworks used remain under their respective licenses.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Refund Policy</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Advance payments are non-refundable once work has commenced</li>
              <li>Refunds may be considered if Rakshify is unable to deliver the agreed scope of work</li>
              <li>No refunds after final delivery and client approval</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Limitation of Liability</h2>
            <p>
              Rakshify Technologies shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific service in question.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Confidentiality</h2>
            <p>
              Both parties agree to maintain confidentiality of proprietary information shared during the course of the project. Rakshify will not disclose client business information to third parties without written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Surat, Gujarat, India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Changes to Terms</h2>
            <p>
              Rakshify reserves the right to modify these Terms at any time. Changes will be effective immediately upon posting to our website. Continued use of our services constitutes acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Contact</h2>
            <div className="mt-4 p-6 bg-white/5 rounded-xl border border-white/10">
              <p><strong>Rakshify Technologies</strong></p>
              <p>32, 4th Floor, Madhuram Arcade 1, Dindoli, Surat – 394210, Gujarat, India</p>
              <p>Phone: <a href="tel:+918460564996" className="text-primary hover:underline">+91 8460564996</a></p>
              <p>Email: <a href="mailto:info@rakshify.in" className="text-primary hover:underline">info@rakshify.in</a></p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
