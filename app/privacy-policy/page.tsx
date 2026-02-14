'use client'

import { motion } from 'framer-motion'

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-white/50">
            Last updated: February 14, 2026
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="prose prose-invert prose-lg max-w-none"
        >
          <div className="space-y-12">
            {/* Introduction */}
            <section>
              <p className="text-white/70 leading-relaxed">
                KYR Scaling (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our AI automation services, including SMS messaging services.
              </p>
              <p className="text-white/70 leading-relaxed">
                Please read this Privacy Policy carefully. By accessing or using our services, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.
              </p>
            </section>

            {/* 1. Information We Collect */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                We may collect the following types of information:
              </p>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside text-white/60 space-y-1">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Phone number (including mobile phone number)</li>
                    <li>Business name and information</li>
                    <li>Any other information you voluntarily provide through forms or communications</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-2">Automatically Collected Information</h3>
                  <ul className="list-disc list-inside text-white/60 space-y-1">
                    <li>IP address</li>
                    <li>Browser type and version</li>
                    <li>Device information</li>
                    <li>Pages visited and time spent on pages</li>
                    <li>Referring website addresses</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 2. How We Use Information */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                We use the information we collect for the following purposes:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-2">
                <li>To provide and deliver the services you request, including AI automation, appointment scheduling, and business communication solutions</li>
                <li>To communicate with you regarding appointments, service updates, and requested information via email, phone, or SMS</li>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To improve our website, services, and user experience</li>
                <li>To send administrative information, such as updates to our terms and policies</li>
                <li>To comply with legal obligations and enforce our terms</li>
                <li>To protect against fraudulent, unauthorized, or illegal activity</li>
              </ul>
            </section>

            {/* 3. SMS Communication & Consent */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. SMS Communication & Consent</h2>
              <div className="p-6 rounded-xl bg-blue-500/10 border border-blue-500/20 mb-6">
                <p className="text-white leading-relaxed">
                  By providing your phone number and opting in via our website forms, you consent to receive SMS messages from KYR Scaling related to appointments, service updates, and requested information. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time. Reply HELP for assistance.
                </p>
              </div>
              <p className="text-white/70 leading-relaxed mb-4">
                SMS messages may include:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-2">
                <li>Appointment confirmations and reminders</li>
                <li>Service-related notifications and updates</li>
                <li>Responses to your inquiries</li>
                <li>Follow-up communications related to our AI automation services</li>
              </ul>
              <p className="text-white/70 leading-relaxed mt-4">
                You may opt out of receiving SMS messages at any time by replying STOP to any message. After opting out, you will receive a confirmation message and will no longer receive SMS communications from us unless you opt in again.
              </p>
            </section>

            {/* 4. Mobile Information Sharing Statement */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Mobile Information Sharing</h2>
              <div className="p-6 rounded-xl bg-green-500/10 border border-green-500/20">
                <p className="text-white leading-relaxed font-medium">
                  We do not sell, rent, or share mobile phone numbers or SMS consent data with third parties for marketing purposes.
                </p>
              </div>
              <p className="text-white/70 leading-relaxed mt-4">
                Your mobile information may only be shared with service providers who assist us in delivering SMS messages (such as SMS gateway providers), and such providers are contractually obligated to use your information solely for the purpose of providing services to us and to maintain the confidentiality of your information.
              </p>
            </section>

            {/* 5. Data Security */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                We implement reasonable administrative, technical, and physical security measures to protect your personal information from unauthorized access, use, alteration, or disclosure. These measures include:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-2">
                <li>Encryption of data in transit using SSL/TLS protocols</li>
                <li>Secure storage of personal information with access controls</li>
                <li>Regular security assessments and updates</li>
                <li>Employee training on data protection practices</li>
                <li>Limited access to personal information on a need-to-know basis</li>
              </ul>
              <p className="text-white/70 leading-relaxed mt-4">
                While we strive to protect your personal information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security, but we are committed to maintaining appropriate safeguards.
              </p>
            </section>

            {/* 6. Cookies & Tracking */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Cookies & Tracking Technologies</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                We use cookies and similar tracking technologies to enhance your experience on our website. These technologies help us:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-2">
                <li>Remember your preferences and settings</li>
                <li>Understand how you interact with our website</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Improve our website and services</li>
              </ul>
              <p className="text-white/70 leading-relaxed mt-4">
                We may use third-party analytics services, such as Google Analytics, to collect and analyze information about website usage. These services may use cookies and other tracking technologies to collect information about your use of our website.
              </p>
              <p className="text-white/70 leading-relaxed mt-4">
                You can control cookies through your browser settings. However, disabling cookies may limit your ability to use certain features of our website.
              </p>
            </section>

            {/* 7. User Rights */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Your Rights</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-2">
                <li><strong className="text-white">Right to Access:</strong> You may request a copy of the personal information we hold about you.</li>
                <li><strong className="text-white">Right to Correction:</strong> You may request that we correct any inaccurate or incomplete personal information.</li>
                <li><strong className="text-white">Right to Deletion:</strong> You may request that we delete your personal information, subject to certain legal exceptions.</li>
                <li><strong className="text-white">Right to Opt-Out:</strong> You may opt out of receiving marketing communications or SMS messages at any time.</li>
                <li><strong className="text-white">Right to Data Portability:</strong> You may request a copy of your data in a portable format.</li>
              </ul>
              <p className="text-white/70 leading-relaxed mt-4">
                To exercise any of these rights, please contact us using the information provided below. We will respond to your request within a reasonable timeframe and in accordance with applicable law.
              </p>
            </section>

            {/* 8. Third-Party Links */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Third-Party Links</h2>
              <p className="text-white/70 leading-relaxed">
                Our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </section>

            {/* 9. Children&apos;s Privacy */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Children&apos;s Privacy</h2>
              <p className="text-white/70 leading-relaxed">
                Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately so we can delete such information.
              </p>
            </section>

            {/* 10. Changes to This Policy */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Changes to This Privacy Policy</h2>
              <p className="text-white/70 leading-relaxed">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated &quot;Last updated&quot; date. We encourage you to review this Privacy Policy periodically. Your continued use of our services after any changes constitutes your acceptance of the updated Privacy Policy.
              </p>
            </section>

            {/* 11. Contact Information */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">11. Contact Information</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
                <p className="text-white font-semibold mb-2">KYR Scaling</p>
                <p className="text-white/60">Email: <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a></p>
                <p className="text-white/60">Website: <a href="https://kyrscaling.com" className="text-blue-400 hover:underline">kyrscaling.com</a></p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
