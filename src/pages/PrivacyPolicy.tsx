import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';

export default function PrivacyPolicy() {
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

        <h1 className="text-4xl font-bold mb-4 text-white font-display">Privacy Policy</h1>
        <p className="text-gray-400 mb-12 text-sm">Last updated: May 23, 2026</p>

        <div className="prose prose-invert max-w-none space-y-10 text-gray-300 leading-relaxed">

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
            <p>
              Rakshify Technologies ("Rakshify", "we", "our", or "us"), located at 32, 4th Floor, Madhuram Arcade 1, Dindoli, Surat – 394210, Gujarat, India, is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>rakshify.in</strong> or contact us for our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>
            <p>We may collect the following types of personal information:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li><strong>Contact Information:</strong> Name, mobile number, email address</li>
              <li><strong>Business Information:</strong> Business name, city, project requirements</li>
              <li><strong>Usage Data:</strong> IP address, browser type, pages visited, time spent on pages</li>
              <li><strong>Communication Data:</strong> Messages and inquiries you send us</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Respond to your inquiries and provide requested services</li>
              <li>Send project proposals and service-related communications</li>
              <li>Improve our website and customer experience</li>
              <li>Comply with legal obligations</li>
              <li>Send promotional communications (with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share your information only with:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Service providers who assist in our operations (under strict confidentiality)</li>
              <li>Law enforcement or regulatory authorities when required by law</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Cookies</h2>
            <p>
              Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect some website functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review their privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your personal data</li>
              <li>Withdraw consent at any time</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at:</p>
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
