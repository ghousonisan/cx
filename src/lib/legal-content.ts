export type LegalSection = {
  heading: string;
  /** Plain paragraphs. */
  paragraphs?: string[];
  /** Bulleted points. */
  bullets?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  intro: string[];
  sections: LegalSection[];
};

export const privacyPolicy: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  intro: [
    "At Cipher MuteX (“Cipher MuteX”, “we”, “us”, or “our”), your privacy matters. We are committed to protecting the personal information of our clients, partners, and visitors. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website and services.",
    "This Policy applies only to information collected online through our website and services. It does not apply to information collected offline or through channels other than our website.",
  ],
  sections: [
    {
      heading: "1. Consent",
      paragraphs: [
        "By using our website, you agree to this Privacy Policy and consent to the collection and use of your information as described here.",
      ],
    },
    {
      heading: "2. Information We Collect",
      paragraphs: ["We may collect the following types of information:"],
      bullets: [
        "Personal details: name, email address, phone number, company name, and address.",
        "Communication details: any messages, inquiries, or attachments you share with us.",
        "Account details: when you register, we may ask for contact and business information.",
        "Technical details: IP address, browser type, ISP, device details, and pages visited (via log files and analytics).",
      ],
    },
    {
      heading: "3. How We Use Your Information",
      paragraphs: ["We use the collected information to:"],
      bullets: [
        "Provide, operate, and improve our website and services.",
        "Respond to your inquiries and support requests.",
        "Send updates, promotional content, or service-related communications (with your consent).",
        "Analyze website usage and trends to improve user experience.",
      ],
    },
    {
      heading: "4. Log Files",
      paragraphs: [
        "Like most websites, Cipher MuteX uses log files to track visits. These files may collect IP addresses, browser type, ISP, date/time stamps, referring/exit pages, and click activity. This data is not linked to personally identifiable information and is used for analytics, security, and site management.",
      ],
    },
    {
      heading: "5. Cookies & Web Beacons",
      bullets: [
        "We use cookies to enhance your experience, such as remembering preferences and analyzing website activity.",
        "You can choose to disable cookies in your browser settings.",
        "Some third-party tools we use (like Google Ads or Analytics) may also use cookies.",
      ],
    },
    {
      heading: "6. Google DoubleClick DART Cookie",
      paragraphs: [
        "Google may use cookies (including DART cookies) to serve ads to visitors based on their activity on our site and other websites. You can opt out of DART cookies by visiting Google’s Ads Privacy Policy.",
      ],
    },
    {
      heading: "7. Advertising & Third-Party Privacy Policies",
      paragraphs: [
        "Some partners or advertisers may use cookies, JavaScript, or tracking technologies. They automatically receive your IP address when this happens.",
        "Cipher MuteX has no control over third-party cookies. We encourage you to review the Privacy Policies of these third parties for more details and opt-out options.",
      ],
    },
    {
      heading: "8. Data Protection Rights (GDPR & CCPA)",
      paragraphs: ["Depending on your location, you may have the right to:"],
      bullets: [
        "Access the personal data we hold about you.",
        "Request corrections or updates to your information.",
        "Request deletion of your data (under certain conditions).",
        "Restrict or object to how we process your data.",
        "Request a copy of your data for transfer elsewhere.",
      ],
    },
    {
      heading: "9. Children’s Privacy",
      paragraphs: [
        "We do not knowingly collect information from children under the age of 13. If you believe your child has shared such information with us, please contact us immediately, and we will remove it from our records.",
      ],
    },
    {
      heading: "10. Updates to This Policy",
      paragraphs: [
        "Cipher MuteX may update this Privacy Policy from time to time to reflect changes in our practices or legal obligations. Any updates will be posted on this page with a revised “Last Updated” date.",
      ],
    },
    {
      heading: "11. Contact Us",
      paragraphs: [
        "If you have any questions about this Privacy Policy or how we handle your information, you can contact us at contact@ciphermutex.com. We will respond to any valid request within one month.",
      ],
    },
  ],
};

export const termsAndConditions: LegalDoc = {
  slug: "terms-and-conditions",
  title: "Terms and Conditions",
  intro: [],
  sections: [
    {
      heading: "1. Introduction",
      paragraphs: [
        "Welcome to Cipher MuteX. These Terms and Conditions (“Terms”) explain how you may access and use our services and products (“Services”). By registering, accessing, or using our Services, you agree to be bound by these Terms along with our Privacy Policy.",
        "In this Agreement:",
      ],
      bullets: [
        "“Cipher MuteX”, “we”, “our”, or “us” refers to Cipher MuteX Pvt. Ltd.",
        "“Client”, “you”, or “your” refers to the individual or business using our Services.",
        "By moving forward with us, you acknowledge that you’ve read, understood, and agreed to these Terms.",
      ],
    },
    {
      heading: "2. General Terms",
      bullets: [
        "These Terms replace any previous agreements or understandings.",
        "Advance payment or use of our Services confirms your acceptance of these Terms.",
      ],
    },
    {
      heading: "3. Acceptance",
      paragraphs: [
        "No physical signature is required for these Terms to apply. By accepting a proposal, quotation, or using our Services, you confirm that you agree with these Terms and Conditions.",
        "We recommend you read them carefully. Any use of our Services will be considered as your acceptance.",
      ],
    },
    {
      heading: "4. Fees & Payments",
      paragraphs: [
        "All fees are outlined in the project quotation sent via email. Quotes remain valid for 30 days.",
        "Unless agreed otherwise, we require 50% upfront payment before starting any project. The remaining 50% is due on completion, before delivery or launch.",
        "Payments can be made via bank transfer or cheque (details will be provided on invoices).",
      ],
    },
    {
      heading: "5. Project Timelines & Content",
      bullets: [
        "Cipher MuteX will deliver projects within the timelines agreed in the proposal, provided we receive the required materials and approvals on time.",
        "The Client agrees to nominate a single point of contact to ensure smooth communication.",
        "The Client is responsible for providing all required content (text, images, videos, etc.) needed to complete the project.",
      ],
    },
    {
      heading: "6. Termination",
      paragraphs: [
        "Any request to terminate services must be made in writing (email or letter). Verbal or phone requests won’t be accepted until confirmed in writing.",
        "If you cancel, you will be invoiced for the work completed up to that point, payable within 30 days.",
      ],
    },
    {
      heading: "7. Copyright & Ownership",
      bullets: [
        "The Client retains copyright of all materials they provide (text, logos, images, etc.) and grants Cipher MuteX the rights to use them for the project.",
        "The Client is responsible for ensuring that all provided content is licensed and legally usable. Cipher MuteX will not be held liable for any copyright issues arising from Client-provided materials.",
        "Cipher MuteX reserves the right to showcase the completed project in our portfolio unless otherwise agreed.",
      ],
    },
    {
      heading: "8. Access Requirements",
      paragraphs: [
        "If a website or project is hosted on a third-party server, the Client must provide Cipher MuteX with the necessary access (e.g., FTP, database, or admin credentials) to complete the work.",
      ],
    },
    {
      heading: "9. Indemnity",
      paragraphs: [
        "Our Services must only be used for lawful purposes. The Client agrees to indemnify and hold Cipher MuteX harmless from any claims, damages, or liabilities that may result from misuse of our Services.",
      ],
    },
    {
      heading: "10. Additional Costs",
      paragraphs: [
        "The Client agrees to cover any extra costs required for the project. Examples include: premium plugins, stock images, paid fonts, or third-party services.",
      ],
    },
    {
      heading: "11. Design Credit",
      paragraphs: [
        "A small credit link (“Designed by Cipher MuteX”) may appear at the bottom of the Client’s website. This link will be discreet and aligned with the design.",
      ],
    },
    {
      heading: "12. Post-Delivery Changes",
      paragraphs: [
        "Cipher MuteX cannot be held responsible for changes or damage caused by third parties after the project has been delivered (e.g., additional modifications, deletions, or external edits).",
      ],
    },
    {
      heading: "13. Governing Law",
      paragraphs: [
        "These Terms and the relationship between Cipher MuteX and the Client will be governed by the laws of India.",
      ],
    },
  ],
};

export const cookiePolicy: LegalDoc = {
  slug: "cookie-policy",
  title: "Cookie Policy",
  intro: [
    "This Cookie Policy explains how Cipher MuteX uses cookies and similar technologies on our website. It should be read alongside our Privacy Policy.",
  ],
  sections: [
    {
      heading: "1. What cookies are",
      paragraphs: [
        "Cookies are small text files placed on your device when you visit a website. They let the site remember your actions and preferences over time.",
      ],
    },
    {
      heading: "2. How we use cookies",
      bullets: [
        "To remember your preferences so the site behaves consistently between visits.",
        "To understand how visitors use the site, so we can improve it.",
        "To measure the performance of our advertising campaigns.",
      ],
    },
    {
      heading: "3. Third-party cookies",
      paragraphs: [
        "Some third-party tools we use, such as Google Analytics and Google Ads, set their own cookies. Cipher MuteX has no control over these cookies; please review each provider’s own policy for details and opt-out options.",
      ],
    },
    {
      heading: "4. Managing cookies",
      paragraphs: [
        "You can disable or delete cookies in your browser settings at any time. Some parts of the site may not work as expected if cookies are turned off.",
      ],
    },
    {
      heading: "5. Contact us",
      paragraphs: [
        "If you have any questions about our use of cookies, contact us at contact@ciphermutex.com.",
      ],
    },
  ],
};

export const legalDocs = [privacyPolicy, termsAndConditions, cookiePolicy];
