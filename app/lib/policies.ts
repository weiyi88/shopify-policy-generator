export interface StoreInfo {
  storeName: string;
  storeUrl: string;
  email: string;
  jurisdiction: string;
  returnAddress: string;
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function generatePrivacyPolicy(info: StoreInfo): string {
  const date = formatDate();
  const name = info.storeName || 'Your Store';
  const url = info.storeUrl || 'https://www.example.com';
  const email = info.email || 'support@example.com';
  const jurisdiction = info.jurisdiction || 'United States (California)';

  const isCCPA = jurisdiction.includes('California');
  const isGDPR = jurisdiction.includes('European') || jurisdiction.includes('United Kingdom');

  return `<h1>Privacy Policy</h1>
<p>Last updated: ${date}</p>

<p>This Privacy Policy describes how <strong>${name}</strong> ("the Site", "we", "us", or "our") collects, uses, and discloses your Personal Information when you visit or make a purchase from <a href="${url}">${url}</a>.</p>

<h2>1. Collecting Personal Information</h2>
<p>When you visit the Site, we collect certain information about your device, your interaction with the Site, and information necessary to process your purchases. We may also collect additional information if you contact us for customer support. In this Privacy Policy, we refer to any information that can uniquely identify an individual as "Personal Information".</p>

<h3>Device Information</h3>
<ul>
  <li><strong>Purpose of collection:</strong> to load the Site accurately for you, and to perform analytics on Site usage to optimize our Site.</li>
  <li><strong>Source of collection:</strong> Collected automatically when you access our Site using cookies, log files, web beacons, tags, or pixels.</li>
  <li><strong>Disclosure for a business purpose:</strong> shared with our processor Shopify.</li>
  <li><strong>Personal Information collected:</strong> version of web browser, IP address, time zone, cookie information, what sites or products you view, search terms, and how you interact with the Site.</li>
</ul>

<h3>Order Information</h3>
<ul>
  <li><strong>Purpose of collection:</strong> to provide products or services to you to fulfill our contract, to process your payment information, arrange for shipping, and provide you with invoices and/or order confirmations, communicate with you, screen our orders for potential risk or fraud, and when in line with the preferences you have shared with us, provide you with information or advertising relating to our products or services.</li>
  <li><strong>Source of collection:</strong> collected from you.</li>
  <li><strong>Disclosure for a business purpose:</strong> shared with our processor Shopify.</li>
  <li><strong>Personal Information collected:</strong> name, billing address, shipping address, payment information (including credit card numbers), email address, and phone number.</li>
</ul>

<h3>Customer Support Information</h3>
<ul>
  <li><strong>Purpose of collection:</strong> to respond to your inquiries, process refund and return requests, and improve our customer service.</li>
  <li><strong>Source of collection:</strong> collected from you when you fill out a contact form, send an email, or use our live chat.</li>
  <li><strong>Disclosure for a business purpose:</strong> shared with our customer support platform provider.</li>
  <li><strong>Personal Information collected:</strong> name, email address, phone number, order number, and the contents of your communication.</li>
</ul>

<h2>2. Sharing Personal Information</h2>
<p>We share your Personal Information with service providers to help us provide our services and fulfill our contracts with you, as described above. For example:</p>
<ul>
  <li>We use Shopify to power our online store. You can read more about how Shopify uses your Personal Information here: <a href="https://www.shopify.com/legal/privacy">https://www.shopify.com/legal/privacy</a>.</li>
  <li>We may use Google Analytics to help us understand how our customers use the Site.</li>
  <li>We may share information with payment processors (e.g., Stripe, PayPal) to complete your transactions securely.</li>
</ul>

<h3>Dropshipping and Third-Party Fulfillment</h3>
<p>We may use third-party suppliers and fulfillment partners (including dropshipping providers) to process and ship your orders. When you place an order, we share your name, shipping address, email address, phone number, and order details with these partners solely for the purpose of fulfilling your order. These third parties are contractually obligated to handle your Personal Information in accordance with applicable data protection laws and must not use your data for any purpose other than order fulfillment.</p>

<h2>3. Behavioural Advertising</h2>
<p>As described above, we use your Personal Information to provide you with targeted advertisements or marketing communications we believe may be of interest to you. For example:</p>
<ul>
  <li>We use Google Analytics to help us understand how our customers use the Site.</li>
  <li>We share information about your use of the Site, your purchases, and your interaction with our ads on other websites with our advertising partners.</li>
</ul>
<p>You can opt out of targeted advertising by visiting the <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance's opt-out page</a> or the <a href="https://www.youronlinechoices.com/" target="_blank" rel="noopener noreferrer">European Interactive Digital Advertising Alliance's opt-out page</a>.</p>

<h2>4. Do Not Sell or Share My Personal Information (CCPA)</h2>
<p>We do not sell your Personal Information. In the past 12 months, we have not sold any Personal Information. We may share your Personal Information with our service providers for business purposes as described in this policy, which may be considered a "share" under the California Consumer Privacy Act (CCPA). You have the right to opt out of such sharing by contacting us at <a href="mailto:${email}">${email}</a> with the subject line "Do Not Share My Personal Information".</p>
<p>Under the CCPA, you also have the right to request that we delete your Personal Information, subject to certain exceptions. To submit a verifiable consumer request, please email us at <a href="mailto:${email}">${email}</a>.</p>

<h2>5. Minors</h2>
<p>The Site is not intended for individuals under the age of 18. We do not intentionally collect Personal Information from children. If you are the parent or guardian and believe your child has provided us with Personal Information, please contact us at the address below to request deletion.</p>

<h2>6. Your Rights</h2>
<p>If you are a resident of ${jurisdiction}, you have the right to access the Personal Information we hold about you, port it to a new service, and ask that your Personal Information be corrected, updated, or erased. If you would like to exercise these rights, please contact us through the contact information below.</p>
${
  isGDPR
    ? `<h3>GDPR Rights (EU/UK Residents)</h3>
<p>In accordance with the General Data Protection Regulation (GDPR), you have the following rights:</p>
<ul>
  <li><strong>Right of Access:</strong> You can request a copy of the personal data we hold about you.</li>
  <li><strong>Right to Rectification:</strong> You can request that we correct any inaccurate or incomplete data.</li>
  <li><strong>Right to Erasure:</strong> You can request that we delete your personal data, subject to legal retention obligations.</li>
  <li><strong>Right to Restrict Processing:</strong> You can request that we limit how we use your data.</li>
  <li><strong>Right to Data Portability:</strong> You can request to receive your data in a structured, commonly used format.</li>
  <li><strong>Right to Object:</strong> You can object to our processing of your personal data for direct marketing purposes.</li>
  <li><strong>Right to Withdraw Consent:</strong> Where processing is based on consent, you may withdraw consent at any time without affecting the lawfulness of processing carried out before withdrawal.</li>
</ul>
<p>If you wish to exercise any of these rights, please contact us at <a href="mailto:${email}">${email}</a>. We will respond to your request within 30 days.</p>
<p>You also have the right to lodge a complaint with a supervisory authority in your jurisdiction if you believe that our processing of your personal data infringes applicable data protection laws.</p>`
    : ''
}
${
  isCCPA
    ? `<h3>CCPA Rights (California Residents)</h3>
<p>Under the California Consumer Privacy Act, you have the right to:</p>
<ul>
  <li><strong>Know:</strong> Request that we disclose what personal information we collect, use, and disclose about you.</li>
  <li><strong>Delete:</strong> Request that we delete any personal information we have collected from you.</li>
  <li><strong>Opt-Out of Sale/Sharing:</strong> Direct us not to sell or share your personal information.</li>
  <li><strong>Non-Discrimination:</strong> Exercise your CCPA rights without receiving discriminatory treatment.</li>
</ul>`
    : ''
}

<h2>7. Cookies</h2>
<p>A cookie is a small amount of information that is downloaded to your computer or device when you visit our Site. We use the following categories of cookies:</p>
<ul>
  <li><strong>Strictly Necessary Cookies:</strong> Required for the Site to function properly. These cannot be disabled. They are set in response to actions you make such as setting privacy preferences, logging in, or filling in forms.</li>
  <li><strong>Performance Cookies:</strong> Allow us to count visits and traffic sources so we can measure and improve the performance of our Site. They help us know which pages are the most and least popular.</li>
  <li><strong>Functional Cookies:</strong> Enable enhanced functionality and personalization, such as remembering your language preferences.</li>
  <li><strong>Advertising Cookies:</strong> Used by advertising partners to build a profile of your interests and show you relevant ads on other sites. They do not store directly personal information but are based on uniquely identifying your browser and device.</li>
</ul>

<h2>8. Data Retention</h2>
<p>We retain your Personal Information only for as long as necessary to fulfill the purposes for which it was collected, including to satisfy any legal, accounting, or reporting requirements. Order information is generally retained for a period of 7 years for tax and accounting purposes. You may request earlier deletion by contacting us at <a href="mailto:${email}">${email}</a>.</p>

<h2>9. Data Security</h2>
<p>We implement appropriate technical and organizational measures to protect your Personal Information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>

<h2>10. Changes</h2>
<p>We may update this Privacy Policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top.</p>

<h2>11. Contact</h2>
<p>For more information about our privacy practices, if you have questions, or if you would like to make a complaint, please contact us by e-mail at <a href="mailto:${email}">${email}</a>.</p>`;
}

export function generateRefundPolicy(info: StoreInfo): string {
  const date = formatDate();
  const name = info.storeName || 'Your Store';
  const email = info.email || 'support@example.com';
  const returnAddress = info.returnAddress || '123 Commerce St, Suite 100';

  return `<h1>Refund Policy</h1>
<p>Last updated: ${date}</p>

<p>We at <strong>${name}</strong> want you to be completely satisfied with your purchase. Please read the following policy carefully.</p>

<h2>1. Returns</h2>
<p>We have a 30-day return policy, which means you have 30 days after receiving your item to request a return.</p>
<p>To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase.</p>
<p>To start a return, please contact us at <a href="mailto:${email}">${email}</a>. If your return is accepted, we'll send you a return shipping label, as well as instructions on how and where to send your package. Items sent back to us without first requesting a return will not be accepted.</p>

<h2>2. Return Address</h2>
<p>Please send your return to the following address:</p>
<p><strong>${returnAddress}</strong></p>

<h2>3. Damages and Issues</h2>
<p>Please inspect your order upon reception and contact us immediately if the item is defective, damaged or if you receive the wrong item, so that we can evaluate the issue and make it right.</p>

<h2>4. Exceptions / Non-returnable Items</h2>
<p>Certain types of items cannot be returned, like perishable goods (such as food, flowers, or plants), custom products (such as special orders or personalized items), and personal care goods (such as beauty products). We also do not accept returns for hazardous materials, flammable liquids, or gases. Please get in touch if you have questions or concerns about your specific item.</p>
<p>Unfortunately, we cannot accept returns on sale items or gift cards.</p>

<h2>5. Exchanges</h2>
<p>The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.</p>

<h2>6. Refunds</h2>
<p>We will notify you once we've received and inspected your return, and let you know if the refund was approved or not. If approved, you'll be automatically refunded on your original payment method within 10 business days. Please remember it can take some time for your bank or credit card company to process and post the refund too.</p>
<p>If more than 15 business days have passed since we've approved your return, please contact us at <a href="mailto:${email}">${email}</a>.</p>

<h2>7. Contact Us</h2>
<p>For questions about returns and refunds, please contact us at <a href="mailto:${email}">${email}</a>.</p>`;
}

export function generateToS(info: StoreInfo): string {
  const date = formatDate();
  const name = info.storeName || 'Your Store';
  const url = info.storeUrl || 'https://www.example.com';
  const email = info.email || 'support@example.com';
  const jurisdiction = info.jurisdiction || 'United States (California)';

  return `<h1>Terms of Service</h1>
<p>Last updated: ${date}</p>

<p>Please read these Terms of Service ("Terms") carefully before using <a href="${url}">${url}</a> (the "Service") operated by <strong>${name}</strong> ("us", "we", or "our").</p>

<h2>1. Acceptance of Terms</h2>
<p>By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service. These Terms apply to all visitors, users, and others who access or use the Service.</p>

<h2>2. Accounts</h2>
<p>When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>
<p>You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service.</p>
<p>You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.</p>

<h2>3. Products and Orders</h2>
<p>We reserve the right to refuse service to anyone for any reason at any time. We reserve the right to limit the quantities of any products or services that we offer. All descriptions of products or product pricing are subject to change at any time without notice, at our sole discretion.</p>
<p>We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of the Service.</p>

<h2>4. Intellectual Property</h2>
<p>The Service and its original content, features and functionality are and will remain the exclusive property of <strong>${name}</strong> and its licensors. The Service is protected by copyright, trademark, and other laws of both ${jurisdiction} and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of ${name}.</p>

<h2>5. Links To Other Web Sites</h2>
<p>Our Service may contain links to third-party web sites or services that are not owned or controlled by ${name}. ${name} has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that ${name} shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods or services available on or through any such web sites or services.</p>

<h2>6. Termination</h2>
<p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will cease immediately.</p>

<h2>7. Limitation Of Liability</h2>
<p>In no event shall ${name}, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of (or inability to access or use) the Service.</p>

<h2>8. Governing Law</h2>
<p>These Terms shall be governed and construed in accordance with the laws of <strong>${jurisdiction}</strong>, without regard to its conflict of law provisions.</p>

<h2>9. Changes</h2>
<p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice prior to any new terms taking effect. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.</p>

<h2>10. Contact Us</h2>
<p>If you have any questions about these Terms, please contact us at <a href="mailto:${email}">${email}</a>.</p>`;
}
