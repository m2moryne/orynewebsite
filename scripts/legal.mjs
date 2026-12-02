// Legal pages for oryne.org. Each document: path, titles, intro and sections ([heading, html]).
// Have a Kenyan advocate review these before relying on them in a dispute.

export const LEGAL_NAME = 'Oryne Northbridge Network Ltd'
export const COMPANY_NO = 'PVT-MA176ZJZ'
export const EFFECTIVE = '2 December 2026'
const EMAIL = 'info@oryne.org'
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`
const who = `${LEGAL_NAME}, a private limited company incorporated in the Republic of Kenya under the Companies Act, 2015 (company number ${COMPANY_NO}), trading as &ldquo;Oryne&rdquo;`

export const legalDocs = [
  /* ------------------------------------------------------------------ */
  {
    file: 'terms-of-business.html', path: '/terms-of-business', short: 'Terms of Business',
    title: 'Terms of Business',
    metaTitle: 'Terms of Business — Standard terms for client projects | Oryne',
    description: 'The standard terms on which Oryne provides software development, AI, payment integration, automation and consulting services to clients.',
    summary: 'The standard terms that apply to every project, retainer and consulting engagement we take on.',
    intro: `These Terms of Business apply to all services provided by ${who} (&ldquo;Oryne&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) to a client (&ldquo;you&rdquo;). They form a contract together with the proposal, statement of work or order form you accept (each a &ldquo;Statement of Work&rdquo;). If a Statement of Work conflicts with these terms, the Statement of Work prevails for that engagement only.`,
    sections: [
      ['Definitions', `<ul>
        <li><strong>Agreement</strong> means these Terms of Business, each Statement of Work and any documents they refer to.</li>
        <li><strong>Deliverables</strong> means the software, designs, documents, reports and other materials we create for you under a Statement of Work.</li>
        <li><strong>Background Materials</strong> means anything we owned or developed before or independently of the engagement, including our tools, libraries, frameworks, templates, know-how and our own products such as Oryne Pay.</li>
        <li><strong>Third-Party Materials</strong> means open-source software, hosted services, APIs, fonts, images and other materials owned by others.</li>
        <li><strong>Client Materials</strong> means content, data, branding, credentials and information you provide to us.</li>
        <li><strong>Business Day</strong> means a day other than a Saturday, Sunday or public holiday in Kenya.</li></ul>`],
      ['How an engagement starts', `<p>We start work once you have accepted a Statement of Work in writing (including by email or electronic signature) and, where the Statement of Work requires it, paid the deposit. Quotes are valid for 30 days unless they state otherwise.</p>
        <p>Each Statement of Work describes the scope, deliverables, milestones, timeline, fees and any assumptions. Anything not described in it is outside the scope.</p>`],
      ['Types of engagement', `<ul>
        <li><strong>Fixed-price projects</strong>: an agreed scope delivered for an agreed price, invoiced by milestone.</li>
        <li><strong>Dedicated team and time-and-materials</strong>: people or hours provided each month at agreed rates, invoiced monthly in advance unless agreed otherwise.</li>
        <li><strong>Support retainers</strong>: maintenance and support under our <a href="/service-levels">Service Levels</a> or the levels in your Statement of Work.</li>
        <li><strong>Consulting</strong>: assessments, advisory retainers and fractional CTO services. Advice is given on the information available to us at the time; decisions to act on it remain yours.</li></ul>`],
      ['Changes to scope', `<p>Either party may request a change. We will tell you in writing how the change affects price, timeline and other work, and the change takes effect only once both parties agree to it in writing. Until then we continue with the agreed scope.</p>
        <p>Delays caused by late client approvals, late Client Materials or changes in direction may move the timeline and, for fixed-price work, may be charged as a change.</p>`],
      ['Your responsibilities', `<p>You agree to:</p><ul>
        <li>provide accurate information, Client Materials, access and decisions on time, and name a contact person with authority to approve work;</li>
        <li>make sure you have the rights to the Client Materials and that our use of them as instructed will not infringe anyone&rsquo;s rights or break any law;</li>
        <li>review and respond to deliverables within the acceptance period;</li>
        <li>keep your own backups of your data and systems, and be responsible for your accounts with third-party providers (hosting, payment gateways, app stores, domain registrars and similar);</li>
        <li>comply with the laws and regulations that apply to your business, including licensing for payments or financial services where required.</li></ul>`],
      ['Fees, invoices and payment', `<ul>
        <li>Fees are set out in the Statement of Work and may be quoted in Kenya shillings (KES) or US dollars (USD). Fees exclude VAT and other taxes, which we add where applicable.</li>
        <li>Unless the Statement of Work says otherwise, fixed-price projects are invoiced as a deposit of 40% on acceptance, with the balance by milestone, and the final milestone on delivery.</li>
        <li>Invoices are payable within 14 days of the invoice date by bank transfer, mobile money or another method we accept. You bear your own bank and transfer charges.</li>
        <li>If an invoice is unpaid 14 days after its due date, we may pause work after giving you 7 days&rsquo; written notice, and charge interest on the overdue amount at 1% per month until paid. Timelines move by the length of any pause.</li>
        <li>Third-party costs we incur on your behalf with your approval (such as hosting, licences, domains or paid APIs) are recharged at cost, or paid by you directly.</li>
        <li>If you dispute part of an invoice, tell us within 7 days and pay the undisputed part on time.</li></ul>`],
      ['Delivery and acceptance', `<p>When we deliver a milestone, you have 10 Business Days (or the period in the Statement of Work) to test it against the agreed acceptance criteria and either accept it or give us a written list of the ways it does not meet them. We will fix those defects and redeliver, and the same process applies to the fixed items.</p>
        <p>A deliverable is accepted when you accept it in writing, when the acceptance period ends without a written list of defects, or when you use it in live operation, whichever happens first.</p>`],
      ['Intellectual property and code ownership', `<ul>
        <li><strong>Deliverables.</strong> When you have paid all fees for a deliverable in full, ownership of the copyright and other intellectual property in that deliverable passes to you. Until then we grant you a licence to use it for evaluation and testing only.</li>
        <li><strong>Background Materials.</strong> We keep ownership of our Background Materials. Where they are part of a deliverable, we grant you a non-exclusive, perpetual, royalty-free licence to use, modify and run them as part of that deliverable. Our own products, such as Oryne Pay, are licensed separately under their own terms.</li>
        <li><strong>Third-Party Materials</strong> are used under their own licences, which you agree to follow. We will tell you about any licence that is likely to restrict your use.</li>
        <li><strong>Client Materials</strong> remain yours. You grant us a licence to use them only to perform the services.</li>
        <li><strong>Portfolio.</strong> Unless you ask us not to in writing, we may name you as a client and describe the work in general terms, without disclosing confidential information.</li></ul>`],
      ['Handover', `<p>On completion and full payment we hand over the source code, credentials we created for you, and the documentation described in the Statement of Work. Where we hosted anything on our own accounts, we will help you move it to yours.</p>`],
      ['Confidentiality', `<p>Each party will keep the other&rsquo;s confidential information confidential, use it only for the engagement, and share it only with staff and subcontractors who need it and are bound by similar duties. This does not apply to information that is public through no fault of the receiving party, already known to it, independently developed, or required to be disclosed by law or a regulator. These duties last for 3 years after the engagement ends, and indefinitely for trade secrets and personal data. Where you need a separate non-disclosure agreement, we are happy to sign one.</p>`],
      ['Data protection', `<p>Where we process personal data on your behalf, we act as your data processor and our <a href="/data-processing">Data Processing Terms</a> apply. Each party will comply with the Data Protection Act, 2019 of Kenya and any other data protection law that applies to it.</p>`],
      ['AI services', `<p>Where a deliverable uses artificial intelligence, outputs are produced by statistical models and may be inaccurate or incomplete. We design such systems with the limits, human review and monitoring described in the Statement of Work and our <a href="/responsible-ai">Responsible AI Policy</a>. You remain responsible for decisions made using AI outputs in your business.</p>`],
      ['Warranties and defect fixes', `<p>We will perform the services with reasonable skill and care, using suitably qualified people, and in line with good industry practice.</p>
        <p>For fixed-price projects we will fix, free of charge, any defect where a deliverable does not meet the agreed specification that you report within 30 days of acceptance (the &ldquo;warranty period&rdquo;). This does not cover problems caused by changes made by anyone other than us, misuse, Third-Party Materials or services, hosting environments we do not manage, or new requirements.</p>
        <p>Except as stated in this Agreement, all other warranties and conditions are excluded to the extent the law allows. We do not guarantee that software will be error-free or run without interruption, or any particular business result.</p>`],
      ['Limitation of liability', `<ul>
        <li>Nothing in this Agreement limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law.</li>
        <li>Neither party is liable for loss of profit, revenue, business, goodwill or data, or for any indirect or consequential loss.</li>
        <li>Each party&rsquo;s total liability under or in connection with a Statement of Work is limited to the fees paid and payable under that Statement of Work in the 12 months before the event giving rise to the claim.</li>
        <li>These limits do not apply to your obligation to pay fees, or to either party&rsquo;s liability for breach of confidentiality or infringement of the other&rsquo;s intellectual property.</li></ul>`],
      ['Non-solicitation', `<p>During an engagement and for 12 months after it ends, neither party will directly solicit for employment any employee or contractor of the other who worked on the engagement, without the other&rsquo;s written consent. General job advertisements are not solicitation.</p>`],
      ['Subcontracting', `<p>We may use vetted subcontractors and specialists. We remain responsible for their work and bind them to confidentiality and data protection duties no less protective than ours.</p>`],
      ['Suspension and termination', `<ul>
        <li>Either party may end a Statement of Work by written notice if the other materially breaches it and does not remedy the breach within 14 days of notice, or becomes insolvent or enters any arrangement with creditors.</li>
        <li>Dedicated team, retainer and advisory engagements may be ended by either party on 30 days&rsquo; written notice, unless the Statement of Work sets a minimum term.</li>
        <li>If an engagement ends early, you pay for work done up to the end date and any non-cancellable third-party costs, and we deliver the work in progress once paid.</li>
        <li>Clauses that by their nature should survive, including payment, intellectual property, confidentiality, data protection and liability, survive termination.</li></ul>`],
      ['Events beyond our control', `<p>Neither party is liable for delay or failure caused by events beyond its reasonable control, such as natural disasters, epidemics, war, civil unrest, government action, power or network failures or failures of major third-party providers. The affected party will notify the other promptly and take reasonable steps to limit the effect. If the event lasts more than 60 days, either party may end the affected Statement of Work by notice.</p>`],
      ['General', `<ul>
        <li><strong>Entire agreement.</strong> This Agreement is the whole agreement between the parties about its subject and replaces earlier discussions.</li>
        <li><strong>Changes.</strong> Changes to an engagement must be in writing and agreed by both parties. We may update these Terms of Business for future engagements; the version in force when you accepted a Statement of Work applies to it.</li>
        <li><strong>Notices</strong> may be sent by email to the contacts named in the Statement of Work, or to ${mail} for us.</li>
        <li><strong>Assignment.</strong> Neither party may transfer this Agreement without the other&rsquo;s consent, except to a successor of its business.</li>
        <li><strong>Independent parties.</strong> Nothing in this Agreement creates a partnership, joint venture or employment relationship.</li>
        <li><strong>Severability.</strong> If any part of this Agreement is found invalid, the rest remains in force.</li>
        <li><strong>No waiver.</strong> Failing to enforce a right does not waive it.</li></ul>`],
      ['Governing law and disputes', `<p>This Agreement is governed by the laws of the Republic of Kenya. The parties will first try to resolve any dispute in good faith through senior representatives within 21 days of written notice. If the dispute is not resolved, it shall be referred to arbitration in Nairobi by a sole arbitrator under the Arbitration Act, 1995, appointed by agreement or, failing agreement within 14 days, by the Chairperson of the Nairobi Centre for International Arbitration. The arbitration shall be in English. Either party may seek urgent interim relief from the courts of Kenya.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'privacy.html', path: '/privacy', short: 'Privacy Policy',
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy | Oryne',
    description: 'How Oryne Northbridge Network Ltd collects, uses, shares and protects personal data, and your rights under the Data Protection Act, 2019 of Kenya.',
    summary: 'What personal data we collect, why, who we share it with and your rights under Kenyan law.',
    intro: `This policy explains how ${who} handles personal data when you visit oryne.org, contact us, become a client or supplier, or apply to work with us. We process personal data in line with the Data Protection Act, 2019 of Kenya and its regulations. Our products, such as Oryne Pay at pay.oryne.org, have their own privacy policies, which apply when you use them.`,
    sections: [
      ['Who is responsible', `<p>${LEGAL_NAME} is the data controller for the personal data described in this policy. You can contact us about privacy at ${mail}, with &ldquo;Privacy&rdquo; in the subject line.</p>`],
      ['What we collect', `<ul>
        <li><strong>Enquiries and quotes</strong> (through our website form, by email or by phone)<strong>:</strong> your name, email, phone or WhatsApp number, company, job title, the service you are interested in, your budget range and anything you write to us.</li>
        <li><strong>Clients and suppliers:</strong> contact details of the people we work with, contract and billing details, tax identifiers where needed for invoices, and project communications.</li>
        <li><strong>Tenders and partnerships:</strong> contact details of procurement officers and partner staff, and information contained in tender documents.</li>
        <li><strong>Job applicants:</strong> your CV, qualifications, work history, references and interview notes.</li>
        <li><strong>Website visits:</strong> technical data such as IP address, browser and device type, which our hosting provider records in server logs for security and reliability.</li></ul>
        <p>We do not intentionally collect sensitive personal data, and we ask you not to send it to us unless a project requires it and we have agreed how it will be handled.</p>`],
      ['How we use it, and our lawful basis', `<ul>
        <li>To reply to enquiries, prepare proposals and quotes: <em>to take steps at your request before entering a contract</em>, or our <em>legitimate interest</em> in responding to business enquiries.</li>
        <li>To deliver services, manage projects, invoice and collect payment: <em>performance of a contract</em>.</li>
        <li>To prepare and submit tenders and manage partnerships: <em>legitimate interest</em>.</li>
        <li>To keep accounting and tax records and meet other legal duties: <em>legal obligation</em>.</li>
        <li>To keep our website and systems secure: <em>legitimate interest</em>.</li>
        <li>To send occasional updates about our services to business contacts: <em>legitimate interest</em> or <em>consent</em> where required. You can opt out at any time.</li>
        <li>To assess job applications: <em>steps before a contract</em> and <em>legitimate interest</em>.</li></ul>`],
      ['Cookies and analytics', `<p>oryne.org does not use advertising or tracking cookies and does not run analytics. Fonts are loaded from Google Fonts, which receives your IP address so it can deliver them. If we add analytics or cookies in future, we will update this policy and ask for consent where the law requires.</p>`],
      ['Who we share it with', `<p>We do not sell personal data. We share it only with:</p><ul>
        <li>service providers that help us run our business, such as email, hosting, cloud storage, accounting and communication tools, under contracts that require them to protect it;</li>
        <li>Formspree, which receives the quote and contact requests you submit through forms on this website and forwards them to us;</li>
        <li>subcontractors and consortium partners working on a specific engagement or tender, where they need it;</li>
        <li>professional advisers such as lawyers, auditors and accountants;</li>
        <li>authorities, regulators or courts where the law requires it, or to protect our rights.</li></ul>`],
      ['International transfers', `<p>Some of our service providers store data outside Kenya. Where we transfer personal data abroad, we do so in line with the Data Protection Act, 2019, relying on appropriate safeguards such as contractual protections and providers with adequate data protection standards.</p>`],
      ['How long we keep it', `<ul>
        <li>Enquiries that do not lead to work: up to 24 months after our last contact.</li>
        <li>Client, supplier and contract records: for the engagement and 7 years after it ends, to meet tax, accounting and legal requirements.</li>
        <li>Tender records: for the duration of the tender and any resulting contract, and 7 years after.</li>
        <li>Unsuccessful job applications: up to 12 months, unless you ask us to delete them sooner.</li></ul>`],
      ['How we protect it', `<p>We use access controls, multi-factor authentication, encryption in transit, least-privilege access and staff confidentiality duties to protect personal data. If a personal data breach is likely to put you at risk, we will notify the Office of the Data Protection Commissioner and you as the law requires.</p>`],
      ['Your rights', `<p>Under the Data Protection Act, 2019 you have the right to:</p><ul>
        <li>be informed about how your personal data is used;</li>
        <li>access the personal data we hold about you;</li>
        <li>object to processing, including for direct marketing;</li>
        <li>have inaccurate data corrected, and false or misleading data deleted;</li>
        <li>ask us to restrict processing or delete your data, where the law allows;</li>
        <li>receive your data in a portable format, where applicable.</li></ul>
        <p>To use these rights, email ${mail}. We will respond within the time the law allows. If you are not satisfied, you may complain to the Office of the Data Protection Commissioner of Kenya (odpc.go.ke).</p>`],
      ['Children', `<p>Our services are for businesses and organisations. We do not knowingly collect personal data from children.</p>`],
      ['Changes to this policy', `<p>We may update this policy from time to time. The date at the top shows when it last changed. Significant changes will be highlighted on this page.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'terms.html', path: '/terms', short: 'Website Terms of Use',
    title: 'Website Terms of Use',
    metaTitle: 'Website Terms of Use | Oryne',
    description: 'The terms that apply when you use the oryne.org website.',
    summary: 'The rules for using this website. Client work is covered by our Terms of Business.',
    intro: `These terms apply to your use of oryne.org, which is operated by ${who}. By using the website you accept them. They do not cover services we provide to clients, which are governed by our <a href="/terms-of-business">Terms of Business</a> and the relevant Statement of Work, or our products, which have their own terms.`,
    sections: [
      ['Using the website', `<p>You may browse the website and share links to it. You must not misuse it, including by attempting to gain unauthorised access, introducing malicious code, scraping it in a way that burdens our systems, or using it for anything unlawful.</p>`],
      ['Information on the website', `<p>Content on the website is general information about Oryne and our services. It is not professional advice and is not an offer capable of acceptance. Prices, timelines and scope are only binding when set out in a Statement of Work we have agreed with you. We try to keep content accurate but do not guarantee that it is complete or current.</p>`],
      ['Intellectual property', `<p>The website, its text, design, logos and the &ldquo;Oryne&rdquo; name and marks belong to ${LEGAL_NAME} or its licensors. You may not copy, adapt or use them commercially without our written permission, except for fair quotation with attribution.</p>`],
      ['Links to other sites', `<p>The website links to other websites, including our products and third-party services. We are not responsible for their content or practices.</p>`],
      ['Liability', `<p>To the extent the law allows, we are not liable for any loss arising from your use of, or inability to use, the website, or from reliance on its content. Nothing in these terms limits liability that cannot be limited by law.</p>`],
      ['Privacy', `<p>Our <a href="/privacy">Privacy Policy</a> explains how we handle personal data you share through the website.</p>`],
      ['Changes and governing law', `<p>We may update these terms at any time by posting a new version here. These terms are governed by the laws of the Republic of Kenya, and the courts of Kenya have jurisdiction over any dispute about them.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'data-processing.html', path: '/data-processing', short: 'Data Processing Terms',
    title: 'Data Processing Terms',
    metaTitle: 'Data Processing Terms (DPA) | Oryne',
    description: 'The terms on which Oryne processes personal data on behalf of clients, in line with the Data Protection Act, 2019 of Kenya.',
    summary: 'How we handle personal data that clients entrust to us when we build or run their systems.',
    intro: `These Data Processing Terms form part of the Agreement between you (the &ldquo;Client&rdquo;) and ${who} whenever we process personal data on your behalf in providing services. In these terms, &ldquo;personal data&rdquo;, &ldquo;processing&rdquo;, &ldquo;data controller&rdquo;, &ldquo;data processor&rdquo; and &ldquo;data subject&rdquo; have the meanings given in the Data Protection Act, 2019 of Kenya.`,
    sections: [
      ['Roles', `<p>You are the data controller and we are your data processor for personal data we process to provide the services (&ldquo;Client Personal Data&rdquo;). You are responsible for having a lawful basis for the processing and for giving data subjects any required notices. Where required, you are responsible for your own registration with the Office of the Data Protection Commissioner.</p>`],
      ['Scope of processing', `<p>The Statement of Work describes the subject matter, duration, nature and purpose of the processing and the types of personal data and data subjects involved. Unless it says otherwise, we process Client Personal Data only for as long as needed to provide the services.</p>`],
      ['Our obligations', `<p>We will:</p><ul>
        <li>process Client Personal Data only on your documented instructions, including those in the Agreement, unless the law requires otherwise, in which case we will tell you first unless the law forbids it;</li>
        <li>make sure that everyone authorised to process it is bound by confidentiality;</li>
        <li>apply appropriate technical and organisational security measures, including access control, multi-factor authentication, encryption in transit and, where appropriate, at rest, logging and backups;</li>
        <li>help you, as far as reasonably possible, to respond to data subject requests, carry out data protection impact assessments and meet your security and breach notification duties;</li>
        <li>notify you without undue delay, and in any case within 48 hours, after becoming aware of a personal data breach affecting Client Personal Data, with the information you need to meet your own obligations;</li>
        <li>not use Client Personal Data for our own purposes, and not use it to train AI models unless you instruct us to in writing.</li></ul>`],
      ['Sub-processors', `<p>You authorise us to use sub-processors such as cloud hosting, email and infrastructure providers, and subcontractors named in the Statement of Work. We will bind each sub-processor to data protection terms no less protective than these, remain responsible for its performance, and tell you before adding or replacing a sub-processor so that you can object on reasonable grounds.</p>`],
      ['Transfers outside Kenya', `<p>We will only transfer Client Personal Data outside Kenya in line with the Data Protection Act, 2019, with appropriate safeguards, or where you have instructed us to use a provider located outside Kenya.</p>`],
      ['Audits', `<p>On reasonable written notice, and no more than once a year unless a breach has occurred or a regulator requires it, we will provide information needed to show compliance with these terms and allow reasonable audits by you or an auditor bound by confidentiality, at your cost.</p>`],
      ['End of processing', `<p>When the services end, we will return or delete Client Personal Data at your choice, and delete existing copies, unless the law requires us to keep them. Backups are deleted on their normal rotation.</p>`],
      ['Liability', `<p>The limitations of liability in our <a href="/terms-of-business">Terms of Business</a> apply to these terms.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'service-levels.html', path: '/service-levels', short: 'Service Levels',
    title: 'Service Levels and Support Policy',
    metaTitle: 'Service Levels and Support Policy | Oryne',
    description: 'How Oryne provides support and maintenance: priority levels, response targets, support hours and what is included.',
    summary: 'Default support hours, priority levels and response targets for systems we maintain.',
    intro: `This policy describes the default support ${LEGAL_NAME} provides for systems covered by a support retainer, a dedicated team or a warranty period. A Statement of Work may set different levels, which then take precedence.`,
    sections: [
      ['Support hours', `<p>Standard support hours are 8:00 to 18:00 East Africa Time (EAT), Monday to Friday, excluding Kenyan public holidays. Extended or 24/7 cover for critical systems can be agreed in a Statement of Work.</p>`],
      ['How to raise a request', `<p>Report issues through the channel named in your Statement of Work, or by email to ${mail}. Please include a description, steps to reproduce, screenshots where helpful, and how many users are affected. Critical issues should also be raised by phone or messaging where a number has been provided.</p>`],
      ['Priority levels and response targets', `<div class="table"><table>
        <thead><tr><th>Priority</th><th>Meaning</th><th>First response</th><th>Target to restore or work around</th></tr></thead>
        <tbody>
        <tr><td>P1 Critical</td><td>System down or a core function such as payments unusable for all users; security incident</td><td>2 support hours</td><td>1 Business Day</td></tr>
        <tr><td>P2 High</td><td>A major function impaired with no workaround, or many users affected</td><td>4 support hours</td><td>3 Business Days</td></tr>
        <tr><td>P3 Normal</td><td>A minor function impaired, or a workaround exists</td><td>1 Business Day</td><td>Next planned release</td></tr>
        <tr><td>P4 Request</td><td>Questions, small changes and improvements</td><td>2 Business Days</td><td>As scheduled with you</td></tr>
        </tbody></table></div>
        <p>Response targets are measured within support hours. They are targets, not guarantees, unless a Statement of Work states service credits.</p>`],
      ['What is included', `<ul>
        <li>Investigation and fixing of defects in software we built or maintain.</li>
        <li>Security updates to dependencies and frameworks we manage.</li>
        <li>Monitoring, backups and restores where the Statement of Work includes them.</li>
        <li>Small changes and improvements within the hours of your retainer.</li></ul>`],
      ['What is not included', `<ul>
        <li>Issues caused by changes made by others, misuse or unsupported environments.</li>
        <li>Outages of third-party services such as payment gateways, mobile money providers, cloud platforms or app stores, though we will help you work with them.</li>
        <li>New features or major changes, which are quoted separately.</li>
        <li>Training beyond what the Statement of Work includes.</li></ul>`],
      ['Retainer hours', `<p>Retainer hours are set out in the Statement of Work. Unless it says otherwise, unused hours do not roll over, and hours beyond the retainer are charged at the agreed rate after your approval.</p>`],
      ['Escalation', `<p>If you are not satisfied with how a request is being handled, escalate it to your project lead, and then to the company&rsquo;s directors at ${mail}, with &ldquo;Escalation&rdquo; in the subject line.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'ethics.html', path: '/ethics', short: 'Anti-Bribery and Ethics',
    title: 'Anti-Bribery, Ethics and Code of Conduct',
    metaTitle: 'Anti-Bribery, Ethics and Code of Conduct | Oryne',
    description: 'Oryne’s commitments on anti-bribery and corruption, conflicts of interest, fair competition in tenders, and ethical business conduct.',
    summary: 'Our zero-tolerance position on bribery and how we behave in tenders and business.',
    intro: `${LEGAL_NAME} conducts its business honestly and lawfully. This policy applies to our directors, employees, contractors and anyone acting on our behalf, and reflects our obligations under the Bribery Act, 2016, the Anti-Corruption and Economic Crimes Act, 2003 and the Public Procurement and Asset Disposal Act, 2015 of Kenya.`,
    sections: [
      ['Zero tolerance for bribery', `<p>We do not offer, promise, give, request or accept bribes, kickbacks or any improper advantage, directly or through others, to or from public officials or private persons. This includes facilitation payments. Anyone who is asked for a bribe must refuse and report it.</p>`],
      ['Gifts and hospitality', `<p>Gifts and hospitality may only be given or accepted if they are modest, occasional, transparent and not intended to influence a decision. We never offer gifts or hospitality to anyone involved in evaluating a tender we are bidding for while the process is open.</p>`],
      ['Fair competition in tenders', `<ul>
        <li>We bid honestly and only for work we can deliver, alone or with disclosed partners.</li>
        <li>We do not collude with other bidders on prices or bids, or seek confidential information about competing bids or evaluations.</li>
        <li>All information we submit, including about our experience, staff and capacity, is accurate.</li>
        <li>We comply with the rules of each procurement process and the instructions of the procuring entity.</li></ul>`],
      ['Conflicts of interest', `<p>Anyone working for us must declare any personal, financial or family interest that could conflict with their duties, including links to a client or procuring entity. Where a conflict exists, the person is removed from the relevant work or decision.</p>
        <p>Oryne and Ardena, an online car rental platform for which Oryne provides technology services, are sister companies under shared ownership. We disclose this relationship in every bid, proposal and reference where it is relevant, and we do not present work for Ardena as work for an unrelated client.</p>`],
      ['Partners and suppliers', `<p>We expect subcontractors, consortium partners and suppliers to meet the same standards. We carry out reasonable checks before working with them and may end the relationship if they breach this policy.</p>`],
      ['Records', `<p>We keep accurate books and records of all transactions. No payment is made without proper documentation of its purpose.</p>`],
      ['Fair treatment and the law', `<p>We treat employees, clients and partners fairly and without discrimination, provide a safe workplace, comply with labour, tax, data protection and other laws that apply to us, and respect the intellectual property of others.</p>`],
      ['Reporting concerns', `<p>Concerns about bribery or misconduct can be reported in confidence to the directors at ${mail}, with &ldquo;Confidential&rdquo; in the subject line. We will not penalise anyone for raising a concern in good faith.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'responsible-ai.html', path: '/responsible-ai', short: 'Responsible AI Policy',
    title: 'Responsible AI Policy',
    metaTitle: 'Responsible AI Policy | Oryne',
    description: 'How Oryne designs, builds and operates AI systems: human oversight, limits, data protection, transparency and testing.',
    summary: 'The principles we follow when we build AI assistants, agents and automation.',
    intro: `${LEGAL_NAME} builds AI assistants, agents and automation for clients and in our own products. This policy sets out the principles we apply to that work.`,
    sections: [
      ['Human oversight', `<p>AI systems we build act within limits set by people. Actions with financial, legal or significant personal consequences require human approval or operate under enforced limits, such as spending caps and approved recipients in Oryne Pay.</p>`],
      ['Transparency', `<p>People should know when they are dealing with an AI system. We design assistants to identify themselves as AI, and we document what each system can do, what data it uses and where its limits are.</p>`],
      ['Data protection', `<p>We use the minimum personal data a system needs, follow the Data Protection Act, 2019, and do not use client data to train models unless the client instructs us to in writing. We choose model providers with suitable data handling terms.</p>`],
      ['Accuracy and testing', `<p>We test AI systems against realistic cases before launch, including cases where they should refuse or hand over to a person, and we monitor them in operation. AI outputs can be wrong, and systems are designed so errors can be caught and corrected.</p>`],
      ['Fairness', `<p>We consider whether a system could treat people unfairly, test for this where relevant, and do not build systems intended to discriminate unlawfully or deceive.</p>`],
      ['Security', `<p>We protect AI systems against misuse, including prompt injection and unauthorised actions, by limiting what tools and data they can reach and logging what they do.</p>`],
      ['Uses we decline', `<p>We do not build AI systems for unlawful surveillance, deception or impersonation, manipulation of elections, or other uses that are illegal or cause serious harm.</p>`],
      ['Questions', `<p>Questions about this policy or a system we built can be sent to ${mail}.</p>`],
    ],
  },
]
