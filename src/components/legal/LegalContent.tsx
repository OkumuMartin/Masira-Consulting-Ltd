import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

/**
 * Legal copy is code-split: it only downloads when someone opens a policy.
 * NOTE: plain-language starting point — have it reviewed by your advocate.
 */
export const LEGAL_LAST_UPDATED = "9 December 2026";

const H = ({ children }: { children: ReactNode }) => (
  <h3 className="!mt-8 text-base font-semibold text-foreground first:!mt-0">{children}</h3>
);
const UL = ({ children }: { children: ReactNode }) => <ul className="list-disc space-y-1.5 pl-5">{children}</ul>;

export function PrivacyPolicy() {
  return (
    <>
      <p>
        {SITE.legalName} (“we”, “us”) respects your privacy. This policy explains how we collect and use personal data
        in line with the Kenya Data Protection Act, 2019 and its regulations.
      </p>
      <H>1. Information we collect</H>
      <UL>
        <li>Details you submit through our contact form: name, email, phone number, the service you are interested in and your message.</li>
        <li>Your email address if you subscribe to our insights newsletter.</li>
        <li>For M-Pesa payments: your name, phone number, the amount and the payment reference returned by Safaricom. We never see or store your M-Pesa PIN.</li>
        <li>Anonymous usage statistics (pages visited, device and browser type) collected through Google Analytics.</li>
      </UL>
      <H>2. How we use it</H>
      <UL>
        <li>To respond to enquiries and deliver the services you request.</li>
        <li>To process and confirm payments and keep accurate financial records.</li>
        <li>To send newsletters you have opted into — you can unsubscribe at any time.</li>
        <li>To understand how our website is used so we can improve it.</li>
      </UL>
      <H>3. Sharing</H>
      <p>
        We do not sell personal data. We share it only with service providers that help us run this website and our
        services — hosting (Vercel), database storage (Supabase), email delivery (Resend), payments (Safaricom M-Pesa)
        and analytics (Google) — or where the law requires it. Some providers process data outside Kenya under
        appropriate safeguards.
      </p>
      <H>4. Retention & security</H>
      <p>
        We keep personal data only as long as needed for the purposes above or as required by law (for example tax
        records), and protect it with access controls and encrypted connections.
      </p>
      <H>5. Your rights</H>
      <p>
        Under the Data Protection Act you may request access to, correction of, or deletion of your personal data, and
        object to its processing. You may also lodge a complaint with the Office of the Data Protection Commissioner.
      </p>
      <H>6. Contact</H>
      <p>
        For any privacy request, email{" "}
        <a className="font-medium text-primary underline-offset-4 hover:underline" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        .
      </p>
    </>
  );
}

export function TermsOfService() {
  return (
    <>
      <p>
        These terms govern your use of {SITE.url.replace("https://", "")} (the “website”), operated by {SITE.legalName}.
        By using the website you agree to them.
      </p>
      <H>1. Information only</H>
      <p>
        Articles and other content on this website are general information, not professional advice for your specific
        situation. A consulting relationship begins only once we agree an engagement in writing.
      </p>
      <H>2. Engagements & payments</H>
      <p>
        Fees, scope and deliverables for any service are set out in a proposal or engagement letter. Payments made
        through this website (M-Pesa or bank transfer) are applied to the invoice or service you specify. Contact us
        promptly if you believe a payment was made in error.
      </p>
      <H>3. Acceptable use</H>
      <UL>
        <li>Do not misuse the website, attempt to gain unauthorised access, or submit false or harmful information.</li>
        <li>Do not use our forms to send spam or unsolicited marketing.</li>
      </UL>
      <H>4. Intellectual property</H>
      <p>
        The website’s content, logo and design belong to {SITE.legalName} or its licensors. You may share links to
        our articles, but may not republish them without permission.
      </p>
      <H>5. Liability</H>
      <p>
        We work to keep the website accurate and available but provide it “as is”. To the extent permitted by law we
        are not liable for losses arising from reliance on general website content.
      </p>
      <H>6. Governing law</H>
      <p>These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction.</p>
    </>
  );
}
