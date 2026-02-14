'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function TermsOfServicePage() {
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
            Terms of Service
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
                Welcome to KYR Scaling. These Terms of Service (&quot;Terms&quot;) govern your access to and use of our website, services, and AI automation solutions, including SMS messaging services. By accessing or using our services, you agree to be bound by these Terms.
              </p>
              <p className="text-white/70 leading-relaxed">
                Please read these Terms carefully before using our services. If you do not agree to these Terms, you may not access or use our services.
              </p>
            </section>

            {/* 1. Services Overview */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Services Overview</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                KYR Scaling provides AI-powered automation services for businesses, including but not limited to:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-2">
                <li>AI receptionist and virtual assistant solutions</li>
                <li>Appointment scheduling and management automation</li>
                <li>Customer communication automation via SMS, email, and other channels</li>
                <li>Lead qualification and follow-up automation</li>
                <li>Website development and optimization</li>
                <li>Email campaign management and automation</li>
                <li>Business process automation and workflow optimization</li>
              </ul>
              <p className="text-white/70 leading-relaxed mt-4">
                Our services are designed to help businesses automate routine tasks, improve customer communication, and grow efficiently through AI-powered solutions.
              </p>
            </section>

            {/* 2. SMS Terms & Conditions */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. SMS Terms & Conditions</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                By opting in to receive SMS messages from KYR Scaling, you agree to the following terms:
              </p>

              <div className="space-y-6">
                {/* SMS Use Cases */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-3">SMS Use Cases</h3>
                  <p className="text-white/60 mb-2">SMS messages from KYR Scaling may include:</p>
                  <ul className="list-disc list-inside text-white/60 space-y-1">
                    <li>Appointment confirmations, reminders, and updates</li>
                    <li>Service notifications and status updates</li>
                    <li>Automation follow-up messages</li>
                    <li>Responses to your inquiries and support requests</li>
                    <li>Important account and service-related information</li>
                  </ul>
                </div>

                {/* Message Frequency */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-3">Message Frequency</h3>
                  <p className="text-white/60">
                    Message frequency varies based on your interactions with our services and the specific automation workflows configured for your account. You may receive multiple messages per week depending on your service usage and appointment schedule.
                  </p>
                </div>

                {/* Costs */}
                <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                  <h3 className="text-lg font-semibold text-white mb-3">Message and Data Rates</h3>
                  <p className="text-white/70">
                    <strong>Message and data rates may apply.</strong> Please consult your mobile carrier&apos;s pricing plan for details on any charges that may apply to SMS messages you receive.
                  </p>
                </div>

                {/* Opt-Out Instructions */}
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <h3 className="text-lg font-semibold text-white mb-3">How to Opt Out</h3>
                  <p className="text-white/70 mb-2">
                    You may opt out of receiving SMS messages at any time by:
                  </p>
                  <ul className="list-disc list-inside text-white/70 space-y-1">
                    <li><strong>Reply STOP</strong> to any SMS message you receive from us</li>
                    <li>Contact us at <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a></li>
                  </ul>
                  <p className="text-white/70 mt-2">
                    After opting out, you will receive a one-time confirmation message. You will not receive any further SMS messages unless you opt in again.
                  </p>
                </div>

                {/* Help Instructions */}
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                  <h3 className="text-lg font-semibold text-white mb-3">How to Get Help</h3>
                  <p className="text-white/70 mb-2">
                    For assistance with SMS messages:
                  </p>
                  <ul className="list-disc list-inside text-white/70 space-y-1">
                    <li><strong>Reply HELP</strong> to any SMS message for assistance</li>
                    <li>Email us at <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a></li>
                  </ul>
                </div>

                {/* Carrier Disclaimer */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-3">Carrier Disclaimer</h3>
                  <p className="text-white/60">
                    Carriers (including but not limited to AT&T, Verizon, T-Mobile, Sprint, and other mobile carriers) are not liable for delayed or undelivered messages. Message delivery is subject to effective transmission from your mobile carrier and is outside of our control.
                  </p>
                </div>

                {/* Age Restriction */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-3">Age Requirement</h3>
                  <p className="text-white/60">
                    You must be at least 18 years of age to use our SMS services. By opting in to receive SMS messages, you confirm that you are at least 18 years old.
                  </p>
                </div>

                {/* Privacy Policy Link */}
                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <h3 className="text-lg font-semibold text-white mb-3">Privacy Policy</h3>
                  <p className="text-white/70">
                    Your privacy is important to us. Please review our{' '}
                    <Link href="/privacy-policy" className="text-purple-400 hover:underline">
                      Privacy Policy
                    </Link>{' '}
                    to understand how we collect, use, and protect your personal information, including your mobile phone number and SMS consent data.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. User Responsibilities */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. User Responsibilities</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                By using our services, you agree to:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-2">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Use our services only for lawful purposes</li>
                <li>Not interfere with or disrupt our services or systems</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Not use our services to send spam, harass others, or engage in fraudulent activity</li>
              </ul>
            </section>

            {/* 4. Intellectual Property */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Intellectual Property</h2>
              <p className="text-white/70 leading-relaxed">
                All content, features, and functionality of our website and services, including but not limited to text, graphics, logos, icons, images, software, and the compilation thereof, are the exclusive property of KYR Scaling or its licensors and are protected by copyright, trademark, and other intellectual property laws.
              </p>
              <p className="text-white/70 leading-relaxed mt-4">
                You may not reproduce, distribute, modify, create derivative works from, publicly display, or exploit any of our content without our prior written consent.
              </p>
            </section>

            {/* 5. Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Limitation of Liability</h2>
              <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
                <p className="text-white/70 leading-relaxed mb-4">
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, KYR SCALING AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, AND AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:
                </p>
                <ul className="list-disc list-inside text-white/60 space-y-2">
                  <li>Loss of profits, revenue, or business opportunities</li>
                  <li>Loss of data or information</li>
                  <li>Business interruption</li>
                  <li>Personal injury or property damage</li>
                  <li>Any damages resulting from delayed or undelivered SMS messages</li>
                </ul>
                <p className="text-white/70 leading-relaxed mt-4">
                  IN NO EVENT SHALL OUR TOTAL LIABILITY TO YOU EXCEED THE AMOUNT YOU HAVE PAID TO US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
                </p>
              </div>
            </section>

            {/* 6. Disclaimer of Warranties */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Disclaimer of Warranties</h2>
              <p className="text-white/70 leading-relaxed">
                OUR SERVICES ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT OUR SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
              </p>
            </section>

            {/* 7. Indemnification */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Indemnification</h2>
              <p className="text-white/70 leading-relaxed">
                You agree to indemnify, defend, and hold harmless KYR Scaling and its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, losses, costs, or expenses (including reasonable attorneys&apos; fees) arising out of or related to your use of our services, your violation of these Terms, or your violation of any rights of a third party.
              </p>
            </section>

            {/* 8. Termination */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Termination</h2>
              <p className="text-white/70 leading-relaxed">
                We reserve the right to suspend or terminate your access to our services at any time, with or without cause, and with or without notice. Upon termination, your right to use our services will immediately cease.
              </p>
              <p className="text-white/70 leading-relaxed mt-4">
                You may terminate your use of our services at any time by discontinuing use and contacting us to close your account.
              </p>
            </section>

            {/* 9. Governing Law */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Governing Law</h2>
              <p className="text-white/70 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be resolved in the state or federal courts located in Texas.
              </p>
            </section>

            {/* 10. Modifications to Terms */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Modifications to Terms</h2>
              <p className="text-white/70 leading-relaxed">
                We reserve the right to modify these Terms at any time. Any changes will be posted on this page with an updated &quot;Last updated&quot; date. Your continued use of our services after any modifications constitutes your acceptance of the revised Terms.
              </p>
              <p className="text-white/70 leading-relaxed mt-4">
                We encourage you to review these Terms periodically to stay informed of any updates.
              </p>
            </section>

            {/* 11. Severability */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">11. Severability</h2>
              <p className="text-white/70 leading-relaxed">
                If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
              </p>
            </section>

            {/* 12. Contact Information */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">12. Contact Information</h2>
              <p className="text-white/70 leading-relaxed mb-4">
                If you have any questions about these Terms of Service, please contact us at:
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
