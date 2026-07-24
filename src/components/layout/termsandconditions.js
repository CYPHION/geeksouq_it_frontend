import BottomSection from "../base/bottomSection"
import Seo from "../base/seo"

function TermsAndCondition() {
  return (
    <>
      <Seo
        title="Terms and Conditions"
        path="/terms-condition"
        description="Read the terms and conditions that govern the use of GeekSouq's services, including payments, revisions, refunds and delivery policies."
      />
      <div className="privicy d-flex flex-column align-items-center">
        <div className="privicy-heading w-100">
          <p className="privcy-text">Terms and Conditions</p>
          <p className="privcy-full">Terms and Conditions</p>
        </div>
        <p className="para-privicy fs-18">
          These Terms and Conditions govern the use of GeekSouq's website, services, and client engagements. By using our website or placing an order with us, you agree to the terms outlined below. If you need clarification, please contact us via phone (+971) 56 876 1752 or email info@geeksouq.com.
        </p>
        <div className="rows">
          <p className="heading-privcy">Scope of Services</p>
          <p className="text-justify">
            GeekSouq provides website development, mobile app development, e-commerce solutions, branding, hosting, SEO, and related digital services. Scope, timelines, deliverables, and pricing will be confirmed through the project brief, proposal, or order confirmation. Any additional requests outside the agreed scope may be billed separately.
          </p>

          <p className="heading-privcy">Client Responsibilities</p>
          <p className="text-justify">
            Clients agree to provide accurate project information, brand assets, content, login access, and timely feedback when requested. Delays caused by incomplete information or slow approvals may affect timelines and delivery schedules. GeekSouq will proceed based on the information provided and cannot be held responsible for outcomes that require unavailable or inaccurate client inputs.
          </p>

          <p className="heading-privcy">Payments and Invoices</p>
          <p className="text-justify">
            All project fees are payable according to the agreed payment schedule. Work may not begin or may be paused until the required deposit or milestone payment has been received. Any additional services requested after project approval will be subject to revised pricing. Hosting and third-party service charges, if applicable, are billed separately and may be non-refundable once activated.
          </p>

          <p className="heading-privcy">Revision Policy</p>
          <p className="text-justify">
            Revisions are included based on the selected package and service level. Clients may request reasonable revisions during the agreed revision period, provided the changes remain within the original scope and project brief. If a revision request falls outside the original scope, additional charges may apply. GeekSouq will make reasonable efforts to complete revisions within the project timeline.
          </p>

          <p className="heading-privcy">Delivery and Acceptance</p>
          <p className="text-justify">
            Deliverables will be shared through the agreed communication channel or project portal, and completion will be communicated through the order confirmation and project status updates. Client acceptance is required after review. Once approved, final files or completed work will be considered delivered and the project will move into the post-delivery support period as applicable.
          </p>

          <p className="heading-privcy">Refund Policy</p>
          <p className="text-justify">
            Refund requests are evaluated based on project status, work completed, and whether the client has approved any deliverables. Where a project has not yet progressed beyond the agreed initial stage, a refund may be considered subject to administrative review. Once the project has entered development, revision, or approval stages, refund eligibility may be limited. Hosting fees and third-party charges are generally non-refundable once they have been incurred or activated.
          </p>

          <p className="heading-privcy">Support and Communication</p>
          <p className="text-justify">
            GeekSouq offers support through the channels listed on our website, including phone, email, and project communication channels. Clients are expected to use the official contact details published on the website for all project communication. GeekSouq shall not be held responsible for any damages arising from communications received through unofficial channels.
          </p>

          <p className="heading-privcy">Intellectual Property</p>
          <p className="text-justify">
            GeekSouq retains ownership of its templates, frameworks, internal tools, and pre-existing materials used in project delivery. Client-provided content, assets, trademarks, and brand materials remain the property of the client, unless otherwise agreed in writing. Any custom work created specifically for the client will be delivered as part of the agreed project scope.
          </p>

          <p className="heading-privcy">Confidentiality</p>
          <p className="text-justify">
            Both parties agree to keep confidential any non-public information shared during the course of the project. Information shared by the client may be used solely for the purpose of delivering the agreed services, unless otherwise required by law or covered by the privacy policy.
          </p>

          <p className="heading-privcy">Limitation of Liability</p>
          <p className="text-justify">
            GeekSouq will use commercially reasonable efforts to deliver quality services, but we do not guarantee specific business outcomes, traffic, rankings, sales, or financial results. Our liability for any claims arising out of these terms is limited to the fees paid for the relevant service, except where liability cannot be excluded under applicable law.
          </p>

          <p className="heading-privcy">Termination</p>
          <p className="text-justify">
            Either party may terminate a project where the other party materially breaches these terms and fails to remedy the issue after reasonable notice. Upon termination, any unpaid fees for work already completed or committed will remain due.
          </p>

          <p className="heading-privcy">Changes to Terms</p>
          <p className="text-justify">
            GeekSouq may update these Terms and Conditions from time to time. The latest version will be posted on this page and will take effect when published. Continued use of our services after changes are posted constitutes acceptance of the revised terms.
          </p>

          <p className="heading-privcy">Contact Information</p>
          <p className="text-justify">
            For questions regarding these Terms and Conditions, please contact GeekSouq at info@geeksouq.com or call +971 56 876 1752.
          </p>
        </div>
      </div>
      <BottomSection />
    </>
  )
}

export default TermsAndCondition