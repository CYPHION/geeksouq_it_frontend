import BottomSection from "../base/bottomSection"
import Seo from "../base/seo"

function PrivicyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        path="/privacy-policy"
        description="Learn how GeekSouq handles your personal information, and review our refund and revision policies."
      />
      <div className="privicy d-flex flex-column align-items-center">
        <div className="privicy-heading w-100">
          <p className="privcy-text">Privacy Policy</p>
          <p className="privcy-full">Privacy Policy</p>
        </div>
        <p className="para-privicy fs-18">
          At GeekSouq, we respect your privacy and are committed to handling your personal information responsibly. This Privacy Policy explains what information we collect, how we use it, and the steps we take to protect it.
        </p>
        <div className="rows">
          <p className="heading-privcy">Information We Collect</p>
          <p className="text-justify">
            We may collect personal information that you provide directly to us, including your name, email address, phone number, company name, project requirements, and billing details when you contact us, request a quote, subscribe to our newsletter, or use our services. We may also collect technical information such as browser type, device information, IP address, and website usage data through cookies and analytics tools.
          </p>

          <p className="heading-privcy">How We Use Your Information</p>
          <p className="text-justify">
            We use the information we collect to communicate with you, respond to inquiries, manage project requests, provide and improve our services, process payments where applicable, maintain account records, send service-related updates, and comply with legal or contractual obligations. We do not sell your personal information.
          </p>

          <p className="heading-privcy">Cookies and Website Analytics</p>
          <p className="text-justify">
            Our website may use cookies and similar tracking technologies to improve usability, remember your preferences, analyze traffic, and understand how visitors interact with our site. You can manage cookie settings through your browser preferences.
          </p>

          <p className="heading-privcy">Data Sharing and Third Parties</p>
          <p className="text-justify">
            We may share your information with trusted service providers who assist us with hosting, communications, analytics, customer support, and payment processing, only to the extent necessary to deliver our services. We may also disclose information when required by law or to protect the rights, safety, or property of GeekSouq, its clients, or others.
          </p>

          <p className="heading-privcy">Data Security</p>
          <p className="text-justify">
            We take reasonable administrative, technical, and organizational measures to protect your information from unauthorized access, misuse, alteration, or disclosure. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.
          </p>

          <p className="heading-privcy">Retention of Information</p>
          <p className="text-justify">
            We retain personal information only for as long as necessary to provide our services, fulfill legal obligations, resolve disputes, and enforce our agreements. If you request that we delete your personal information, we will do so where permitted by applicable law.
          </p>

          <p className="heading-privcy">Your Rights</p>
          <p className="text-justify">
            Depending on your location, you may have rights to access, update, correct, or request deletion of your personal information. If you would like to exercise any of these rights, please contact us using the details below.
          </p>

          <p className="heading-privcy">Contact Us</p>
          <p className="text-justify">
            If you have any questions about this Privacy Policy or how we handle your personal information, please contact us at info@geeksouq.com or call +971 56 876 1752.
          </p>
        </div>
      </div>
      <BottomSection />
    </>
  )
}

export default PrivicyPolicy