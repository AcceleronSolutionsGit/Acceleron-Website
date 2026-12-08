export const SITE_ORIGIN = "https://www.acceleronsolutions.io";
export const HTML_LANG = "en-IN";
export const OG_LOCALE = "en_IN";
export const OG_TYPE = "website";
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/Acceleron_Short_Logo.png`;

export interface StaticSeoConfig {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogType?: string;
  ogLocale?: string;
  ogImage?: string;
}

function entry(
  path: string,
  title: string,
  description: string,
  overrides: Partial<StaticSeoConfig> = {},
): StaticSeoConfig {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const fullUrl = normalizedPath === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalizedPath}`;
  return {
    title,
    description,
    canonical: fullUrl,
    ogTitle: overrides.ogTitle ?? title,
    ogDescription: overrides.ogDescription ?? description,
    ogUrl: overrides.ogUrl ?? fullUrl,
    ogType: overrides.ogType ?? OG_TYPE,
    ogLocale: overrides.ogLocale ?? OG_LOCALE,
    ogImage: overrides.ogImage ?? DEFAULT_OG_IMAGE,
  };
}

export const STATIC_SEO_BY_PATH: Record<string, StaticSeoConfig> = {
  // Corporate & Core
  "/": entry(
    "/",
    "Acceleron Solutions | SAP, AI & Enterprise IT Services",
    "Acceleron Solutions, part of the Gainwell Group, delivers SAP consulting, Zoho solutions, custom software, AI and enterprise IT services.",
  ),
  "/about": entry(
    "/about",
    "About Acceleron Solutions | Enterprise Technology Partner",
    "Discover Acceleron Solutions, part of the Gainwell Group, delivering SAP consulting, cloud, cybersecurity and custom enterprise technology solutions.",
  ),
  "/contact": entry(
    "/contact",
    "Contact Acceleron Solutions | Enterprise IT Consultants",
    "Contact Acceleron Solutions in Kolkata or Delhi NCR for SAP consulting, Zoho implementation, custom software development and enterprise IT services.",
  ),
  "/careers": entry(
    "/careers",
    "Careers at Acceleron Solutions | Technology Jobs",
    "Explore career opportunities at Acceleron Solutions and build your future across enterprise technology, SAP, software development and IT services.",
  ),
  "/blog": entry(
    "/blog",
    "Enterprise Technology Insights & Blogs | Acceleron",
    "Read perspectives on SAP, AI, cloud security, mining digitization and enterprise transformation from Acceleron Solutions technology experts.",
  ),
  "/csr": entry(
    "/csr",
    "Transformation Through Collective Action — Acceleron Cares CSR",
    "Learn how Acceleron Cares supports communities, sustainability and digital inclusion through its corporate social responsibility initiatives.",
  ),
  "/privacy-policy": entry(
    "/privacy-policy",
    "Privacy Policy | Acceleron Solutions",
    "Read how Acceleron Solutions collects, processes and protects personal information and handles website enquiries.",
    {
      ogTitle: "Privacy Policy | Acceleron Solutions",
      ogDescription: "Information about how Acceleron Solutions collects and protects personal data.",
    },
  ),
  "/clients": entry(
    "/clients",
    "Our Clients — Acceleron Solutions",
    "Discover the global enterprise leaders, mining operators, OEMs, and Fortune 500 corporations that trust Acceleron Solutions for digital transformation.",
  ),
  "/partners": entry(
    "/partners",
    "Our Partners — Acceleron Solutions",
    "Discover our trusted ecosystem of partners, including SAP, Zoho, AWS, Microsoft, and more.",
  ),
  "/team": entry(
    "/team",
    "Leadership & Team — Acceleron Solutions",
    "Our leadership guides Acceleron with a unified vision: to pioneer cutting-edge solutions, foster a culture of continuous growth, and maintain the highest standards of professional integrity.",
  ),
  "/culture": entry(
    "/culture",
    "Culture & Life at Acceleron — Innovation, Celebrations & People",
    "Discover what makes Acceleron Solutions unique. Explore our tech symposiums, women in leadership, employee wellness drives, festival celebrations, and sustainability programs.",
  ),
  "/events": entry(
    "/events",
    "Industry Events & Expert Webinars — Acceleron Solutions",
    "Connect with our technology leaders, engineering experts, and industry specialists at upcoming conferences, executive roundtables, and technical webinars.",
  ),
  "/gallery": entry(
    "/gallery",
    "Corporate Gallery & Culture — Acceleron Solutions",
    "A visual look inside our state-of-the-art delivery centers, collaborative engineering workspaces, team events, and office locations.",
  ),
  "/news": entry(
    "/news",
    "Company News & Announcements — Acceleron Solutions",
    "Stay informed on Acceleron Solutions' latest corporate developments, strategic partnerships, expansion updates, and media features.",
  ),
  "/webinar-registration": entry(
    "/webinar-registration",
    "Webinar Registration — Acceleron Solutions",
    "Register for the One Connected Business: The Zoho Ecosystem Webinar on 10 December 2026.",
  ),

  // Services Hub & Category Hubs (consolidated under /service-category)
  "/service-category": entry(
    "/service-category",
    "Enterprise IT & Digital Transformation Services | Acceleron",
    "Explore SAP consulting, IT infrastructure, AI applications, custom software, Zoho implementations and ManageEngine services by Acceleron Solutions.",
  ),
  "/service-category/sap": entry(
    "/service-category/sap",
    "SAP Consulting & S/4HANA Services | Acceleron Solutions",
    "Modernize enterprise operations with SAP S/4HANA implementation, SAP AMS, integration, cloud migration, technical upgrades and expert consulting.",
  ),
  "/service-category/zoho": entry(
    "/service-category/zoho",
    "Zoho Consulting, CRM & Zoho One Services | Acceleron",
    "Deploy and integrate Zoho CRM, Books, People, Payroll, ERP and Mail with tailored configuration, automation, data migration and ongoing support.",
  ),
  "/service-category/software-development": entry(
    "/service-category/software-development",
    "Custom Software Development — Acceleron Solutions",
    "Explore custom enterprise software, full-stack web and mobile applications, AI development and cloud modernization with Acceleron Solutions.",
  ),
  "/service-category/it-infrastructure": entry(
    "/service-category/it-infrastructure",
    "IT Infrastructure Services — Acceleron Solutions",
    "Build resilient enterprise IT infrastructure with secure networking, zero-trust architecture, cloud services and managed operations.",
  ),
  "/service-category/it-custom-solutions": entry(
    "/service-category/it-custom-solutions",
    "IT & Custom Solutions — Acceleron Solutions",
    "From bespoke enterprise applications and applied AI to resilient IT infrastructure and zero-trust cybersecurity, Acceleron delivers solutions built for complex operational requirements.",
  ),
  "/service-category/manageengine": entry(
    "/service-category/manageengine",
    "ManageEngine IT Management Solutions | Acceleron",
    "Streamline IT operations with ManageEngine ITSM, OpManager network monitoring, endpoint management and mobile device management solutions.",
  ),

  // SAP Sub-Services (/service-category/sap/...)
  "/service-category/sap/sap-ams": entry(
    "/service-category/sap/sap-ams",
    "SAP Application Management Services (AMS) | Acceleron",
    "Keep SAP applications running with 24/7 monitoring, Basis administration, ABAP enhancements, security patching and L1-L3 application support.",
  ),
  "/service-category/sap/sap-s-4hana-implementation": entry(
    "/service-category/sap/sap-s-4hana-implementation",
    "SAP S/4HANA Implementation & Migration | Acceleron",
    "Move from SAP ECC to S/4HANA with greenfield, brownfield or selective data transition services, Fiori modernization and implementation support.",
  ),
  "/service-category/sap/sap-integration": entry(
    "/service-category/sap/sap-integration",
    "SAP Integration Services & SAP BTP APIs | Acceleron",
    "Connect SAP with cloud, legacy and third-party applications using SAP BTP, CPI, API management and real-time enterprise integration solutions.",
  ),
  "/service-category/sap/rise-with-s-4hana-implementation": entry(
    "/service-category/sap/rise-with-s-4hana-implementation",
    "RISE with SAP & S/4HANA Implementation | Acceleron",
    "Plan and deliver RISE with SAP transformation using S/4HANA Cloud, SAP BTP, process discovery, integration and deployment expertise.",
  ),
  "/service-category/sap/sap-migration-to-cloud": entry(
    "/service-category/sap/sap-migration-to-cloud",
    "SAP Cloud Migration Services | Acceleron Solutions",
    "Migrate SAP workloads to AWS, Azure or Google Cloud with cloud readiness assessment, secure cutover planning and post-migration optimization.",
  ),
  "/service-category/sap/sap-custom-development": entry(
    "/service-category/sap/sap-custom-development",
    "SAP Analytics Cloud & Custom Solutions | Acceleron",
    "Turn SAP data into actionable intelligence with SAP Analytics Cloud, BW/4HANA, Datasphere, predictive forecasting and executive dashboards.",
  ),
  "/service-category/sap/sap-technical-upgrade": entry(
    "/service-category/sap/sap-technical-upgrade",
    "SAP Technical Upgrade & System Modernization | Acceleron",
    "Keep SAP systems current with technical version upgrades, support packages, database modernization, Fiori updates and automated testing.",
  ),
  "/service-category/sap/sap-resource-augmentation": entry(
    "/service-category/sap/sap-resource-augmentation",
    "SAP Resource Augmentation & Staffing | Acceleron",
    "Scale SAP delivery with experienced SAP consultants, developers and architects for flexible, project-based or ongoing enterprise support.",
  ),
  "/service-category/sap/audit-comply": entry(
    "/service-category/sap/audit-comply",
    "AuditComply: Automated SAP Compliance & SoD Governance | Acceleron",
    "Automated SAP Compliance, SoD Auditing, and Internal Controls — One-click audit readiness and internal risk governance for SAP ECC and S/4HANA environments.",
  ),

  // Zoho Sub-Services (/service-category/zoho/...)
  "/service-category/zoho/zoho-crm": entry(
    "/service-category/zoho/zoho-crm",
    "Zoho CRM Implementation & Customization | Acceleron",
    "Streamline sales with Zoho CRM setup, workflow automation, lead tracking, sales pipeline management, integrations and AI-powered insights.",
  ),
  "/service-category/zoho/zoho-books": entry(
    "/service-category/zoho/zoho-books",
    "Zoho Books Implementation & Accounting Setup | Acceleron",
    "Simplify financial operations with Zoho Books implementation, invoicing, expense tracking, bank reconciliation and financial reporting.",
  ),
  "/service-category/zoho/zoho-hrms-people-and-payroll": entry(
    "/service-category/zoho/zoho-hrms-people-and-payroll",
    "Zoho People & Payroll HRMS Services | Acceleron",
    "Manage employee onboarding, attendance, performance, leave and payroll with Zoho People and Zoho Payroll implementation services.",
  ),
  "/service-category/zoho/zoho-erp": entry(
    "/service-category/zoho/zoho-erp",
    "Zoho ERP & Zoho One Implementation | Acceleron",
    "Unify business workflows with Zoho ERP and Zoho One implementation, integrated apps, process automation and centralized operations.",
  ),
  "/service-category/zoho/zoho-mail": entry(
    "/service-category/zoho/zoho-mail",
    "Zoho Mail Setup & Business Email Solutions | Acceleron",
    "Implement secure business email with Zoho Mail, including account configuration, migration, domain setup and collaboration workflows.",
  ),

  // IT & Custom Solutions Sub-Services (/service-category/it-custom-solutions/...)
  "/service-category/it-custom-solutions/custom-software-application-development": entry(
    "/service-category/it-custom-solutions/custom-software-application-development",
    "Custom Software & Application Development | Acceleron",
    "Build secure, scalable web and mobile applications with custom software development, full-stack engineering, UI/UX design and API integration.",
  ),
  "/service-category/it-custom-solutions/custom-ai-application-development": entry(
    "/service-category/it-custom-solutions/custom-ai-application-development",
    "Custom AI Application Development Services | Acceleron",
    "Develop generative AI applications, predictive analytics, computer vision and intelligent automation tailored to enterprise business needs.",
  ),
  "/service-category/it-custom-solutions/network-security-implementation": entry(
    "/service-category/it-custom-solutions/network-security-implementation",
    "Network Security Implementation Services | Acceleron",
    "Protect enterprise networks with next-generation firewalls, Zero Trust access, intrusion prevention and secure remote connectivity solutions.",
  ),
  "/service-category/it-custom-solutions/security-audits": entry(
    "/service-category/it-custom-solutions/security-audits",
    "Cybersecurity Audits & Penetration Testing | Acceleron",
    "Identify security vulnerabilities with penetration testing, cyber risk assessments, compliance reviews and actionable remediation recommendations.",
  ),
  "/service-category/it-custom-solutions/it-system-audits": entry(
    "/service-category/it-custom-solutions/it-system-audits",
    "IT System Audit & Infrastructure Assessment | Acceleron",
    "Assess infrastructure performance, cloud readiness, software licensing and IT governance with comprehensive enterprise IT system audits.",
  ),
  "/service-category/it-custom-solutions/it-infrastructure-services": entry(
    "/service-category/it-custom-solutions/it-infrastructure-services",
    "IT Infrastructure Services | Acceleron Solutions",
    "Acceleron delivers secure, scalable IT infrastructure solutions combining resilient networking, advanced cybersecurity, and proactive systems management.",
  ),

  // ManageEngine Sub-Services (/service-category/manageengine/...)
  "/service-category/manageengine/manageengine-itsm": entry(
    "/service-category/manageengine/manageengine-itsm",
    "ManageEngine ServiceDesk Plus & ITSM | Acceleron",
    "Implement ManageEngine ServiceDesk Plus for incident, asset and change management, service requests, ITIL workflows and responsive IT support.",
  ),
  "/service-category/manageengine/manageengine-op-manager": entry(
    "/service-category/manageengine/manageengine-op-manager",
    "ManageEngine OpManager Implementation | Acceleron",
    "Monitor enterprise networks, servers and virtual machines with ManageEngine OpManager dashboards, fault alerts and performance monitoring.",
  ),
  "/service-category/manageengine/manageengine-endpoint-control": entry(
    "/service-category/manageengine/manageengine-endpoint-control",
    "ManageEngine Endpoint Management Services | Acceleron",
    "Centralize enterprise endpoint management and security with ManageEngine tools for device control, patching and IT administration.",
  ),
  "/service-category/manageengine/manageengine-mdm-plus": entry(
    "/service-category/manageengine/manageengine-mdm-plus",
    "ManageEngine MDM Plus Implementation | Acceleron",
    "Manage mobile devices, application policies and enterprise security with ManageEngine Mobile Device Manager Plus deployment and support.",
  ),

  // Existing Blog Posts
  "/blog/urgent-need-for-digitization-in-mining-companies": entry(
    "/blog/urgent-need-for-digitization-in-mining-companies",
    "Why Mining Companies Need Digital Transformation | Acceleron",
    "Discover why mining companies need digitization to modernize operations, improve visibility and respond to industry challenges.",
  ),
  "/blog/navigating-the-journey-key-considerations-for-sap-s4hana-migration": entry(
    "/blog/navigating-the-journey-key-considerations-for-sap-s4hana-migration",
    "Navigating the Journey: Key Considerations for SAP S/4HANA Migration | Acceleron Solutions",
    "Explore strategic approaches for moving from legacy systems to SAP S/4HANA, minimizing downtime, and unlocking real-time operational insights.",
  ),
  "/blog/applied-ai-transforming-shop-floor-and-industrial-workflows": entry(
    "/blog/applied-ai-transforming-shop-floor-and-industrial-workflows",
    "Applied AI: Revolutionizing Industrial Telematics & Shop-Floor Decision Engines | Acceleron Solutions",
    "How cognitive algorithms, computer vision, and edge telemetry are redefining predictive maintenance and quality assurance in discrete manufacturing.",
  ),
  "/blog/zero-trust-cloud-security-for-modern-heavy-enterprises": entry(
    "/blog/zero-trust-cloud-security-for-modern-heavy-enterprises",
    "Zero-Trust Architecture: Hardening Industrial Cloud & Hybrid Infrastructure | Acceleron Solutions",
    "Practical frameworks for implementing micro-segmentation, identity-first governance, and resilient endpoint security across distributed OT/IT networks.",
  ),
  "/blog/cloud-native-scalability-with-multi-cloud-resilience": entry(
    "/blog/cloud-native-scalability-with-multi-cloud-resilience",
    "Architecting Multi-Cloud Foundations for High-Throughput Enterprise Workloads | Acceleron Solutions",
    "Best practices for deploying containerized microservices, Terraform OpenTofu infrastructure-as-code, and disaster-resilient cloud fabrics on AWS and Azure.",
  ),
  "/blog/acceleron-solutions-expands-enterprise-delivery-footprint-delhi-ncr": entry(
    "/blog/acceleron-solutions-expands-enterprise-delivery-footprint-delhi-ncr",
    "Acceleron Solutions Expands Enterprise Delivery Footprint with New Delhi NCR Office | Acceleron Solutions",
    "Highlighting our growing presence at KG Marg, Janpath, enhancing direct support and delivery capabilities for enterprise clients across North India.",
  ),

  // Products (Excel Rows 38-41 + full product portfolio)
  "/products": entry(
    "/products",
    "Enterprise Products & Proprietary IP Portfolio | Acceleron Solutions",
    "Explore Acceleron Solutions’ enterprise software products across industrial solutions, workforce management, customer experience and office digitization.",
  ),
  "/products/industrial-solutions": entry(
    "/products/industrial-solutions",
    "Industrial Solutions – An Integrated Engineering & Technology Ecosystem | Acceleron Solutions",
    "Discover industrial software platforms for work orders, quality management, plant logistics, tyre health and contractor workforce management.",
  ),
  "/products/woms": entry(
    "/products/woms",
    "Work Order Management System (WOMS) | Acceleron Solutions",
    "Digitize maintenance requests, technician dispatch, spare parts allocation and work order tracking with Acceleron WOMS software.",
  ),
  "/products/qms": entry(
    "/products/qms",
    "QMS - Quality Management System | Acceleron Solutions",
    "Improve quality control, audits, CAPA actions and ISO compliance with Acceleron’s enterprise quality management system.",
  ),
  "/products/cx-solutions": entry(
    "/products/cx-solutions",
    "CX Solutions – Elevating Customer Experience & Lifecycle Engagement | Acceleron Solutions",
    "Acceleron's CX Solutions bring together a suite of digital platforms designed to enhance customer experience, streamline field service management, simplify commercial transactions and strengthen long-term customer relationships.",
  ),
  "/products/people-solutions": entry(
    "/products/people-solutions",
    "People Solutions – Empowering Workforce Excellence & Human Capital | Acceleron Solutions",
    "We develop and deliver integrated digital People Solutions designed to streamline human capital management, strengthen workforce governance, and improve organizational productivity.",
  ),
  "/products/office-digitization": entry(
    "/products/office-digitization",
    "Office Digitization – Intelligent Enterprise Automation & Paperless Workflows | Acceleron Solutions",
    "Office Digitization brings together a suite of enterprise automation solutions designed to reduce paperwork, streamline internal decision-making, strengthen information management and modernize administrative workflows.",
  ),
  "/products/acceledge-ai": entry(
    "/products/acceledge-ai",
    "AccelEdge.ai - Intelligent Automation & Cognitive AI | Acceleron Solutions",
    "AccelEdge.ai is an enterprise artificial intelligence and cognitive automation framework combining IDP, predictive operational analytics, process mining, and cognitive virtual assistants.",
  ),
  "/products/appraisal-management": entry(
    "/products/appraisal-management",
    "Employee Appraisal Management System (EAMS) | Acceleron Solutions",
    "Enterprise Employee Appraisal Management System (EAMS) for OKR/KPI cascading, 360-degree evaluations, continuous coaching check-ins, and merit-based career development.",
  ),
  "/products/approval-management": entry(
    "/products/approval-management",
    "Approval Management System (AMS) | Acceleron Solutions",
    "Enterprise Approval Management System (AMS) for dynamic workflow routing, mobile sign-offs, bottleneck SLA tracking, and audit-ready governance.",
  ),
  "/products/attendance-management": entry(
    "/products/attendance-management",
    "Attendance Management System (AMS) | Acceleron Solutions",
    "Enterprise Attendance Management System (AMS) for multi-modal biometric time-tracking, shift rules automation, geofenced mobile punching, and payroll synchronization.",
  ),
  "/products/cwms": entry(
    "/products/cwms",
    "Contractor Workforce Management System (CWMS) | Acceleron Solutions",
    "Enterprise Contractor Workforce Management System (CWMS) for digital onboarding, statutory compliance, biometric gate access, safety inductions, and contractor billing.",
  ),
  "/products/edms": entry(
    "/products/edms",
    "E-Document Management System (EDMS) | Acceleron Solutions",
    "Enterprise E-Document Management System (EDMS) for secure cloud-enabled digital archiving, OCR search indexing, version control, and regulatory document governance.",
  ),
  "/products/ifms": entry(
    "/products/ifms",
    "iFMS - Intelligent Field Management System | Acceleron Solutions",
    "iFMS is an advanced field service management platform optimizing mobile workforce dispatch, machinery servicing, spare parts requisition, and SLA compliance.",
  ),
  "/products/inplant-logistics": entry(
    "/products/inplant-logistics",
    "Inplant Logistics Solutions | Acceleron Solutions",
    "Enterprise Inplant Logistics solutions for material flow optimization, warehouse bin tracking, line-side JIT/JIS replenishment, and internal fleet tracking.",
  ),
  "/products/pjp": entry(
    "/products/pjp",
    "Pre-Journey Planning (PJP) | Acceleron Solutions",
    "Enterprise Pre-Journey Planning (PJP) application for route optimization, driver safety readiness, and fleet dispatch governance.",
  ),
  "/products/salesorbit": entry(
    "/products/salesorbit",
    "SalesOrbit - Intelligent Sales Pipeline & CRM Platform | Acceleron Solutions",
    "SalesOrbit is an advanced sales automation and CRM platform designed for industrial equipment, capital goods, and enterprise B2B sales pipelines.",
  ),
  "/products/samriddhi": entry(
    "/products/samriddhi",
    "Samriddhi - Customer Loyalty Management Platform | Acceleron Solutions",
    "Samriddhi is a dedicated digital customer loyalty and engagement platform designed to encourage repeat business, reward brand advocacy, and strengthen long-term customer relationships.",
  ),
  "/products/supplier-portal": entry(
    "/products/supplier-portal",
    "Supplier Portal - Collaborative Vendor Management | Acceleron Solutions",
    "Enterprise Supplier Portal for collaborative vendor management, digital PO tracking, self-service e-invoicing, vendor scorecards, and ERP supply chain synchronization.",
  ),
  "/products/suraksha": entry(
    "/products/suraksha",
    "SURAKSHA - Industrial Safety Governance | Acceleron Solutions",
    "SURAKSHA digital industrial safety management platform for incident reporting, Permit-to-Work (PTW) governance, safety audits, and ISO 45001 compliance.",
  ),
  "/products/treasury-management": entry(
    "/products/treasury-management",
    "Treasury Management System (TMS) | Acceleron Solutions",
    "Enterprise Treasury Management System (TMS) for multi-bank cash visibility, automated bank reconciliation, predictive cash flow forecasting, and risk exposure governance.",
  ),
  "/products/tyre-health": entry(
    "/products/tyre-health",
    "Tyre Health Management | Acceleron Solutions",
    "Enterprise Tyre Health Management solutions combining wireless TPMS telematics, tread wear analytics, thermal alerts, and lifecycle Cost-Per-Hour (CPH) tracking.",
  ),
  "/products/vanijya": entry(
    "/products/vanijya",
    "Vanijya - Commercial Transaction, Billing & Retail Ecosystem | Acceleron Solutions",
    "Vanijya is an enterprise-grade commercial transaction and billing platform designed to streamline the order-to-cash lifecycle, e-commerce parts sales, digital invoicing, and retail customer engagement.",
  ),
  "/products/warranty-management": entry(
    "/products/warranty-management",
    "Customer Warranty Management - Claims & Protection | Acceleron Solutions",
    "Enterprise Customer Warranty Management platform designed to streamline digital warranty registration, claim processing, validation workflows, and OEM cost recovery.",
  ),
  "/products/workforce-management": entry(
    "/products/workforce-management",
    "Workforce Management (WFM) | Acceleron Solutions",
    "Enterprise Workforce Management (WFM) solutions to streamline labour scheduling, rotational shift planning, task allocation, and productivity tracking across industrial plants.",
  ),
  "/products/yogdaan": entry(
    "/products/yogdaan",
    "YOGDAAN - Employee Engagement & Feedback Platform | Acceleron Solutions",
    "YOGDAAN digital employee engagement and feedback platform for pulse surveys, suggestion innovation boxes, peer recognition rewards, and continuous feedback loops.",
  ),

  // Industries
  "/industries": entry(
    "/industries",
    "Industries & Verticals — Acceleron Solutions",
    "Deep operational tech solutions across Mining, Discrete Manufacturing, Capital Goods, Logistics, Healthcare, and Construction.",
  ),
  "/industries/mining": entry(
    "/industries/mining",
    "Mining & Heavy Industry Solutions — Acceleron Solutions",
    "SAP S/4HANA ERP, Tyre Health fleet IoT telemetry, and Suraksha field safety systems for mining enterprises.",
  ),
  "/industries/discrete-manufacturing": entry(
    "/industries/discrete-manufacturing",
    "Discrete Manufacturing Solutions — Acceleron Solutions",
    "Smart factory digital transformations, SAP RISE, QMS, and shop floor IoT integrations for discrete manufacturers.",
  ),
  "/industries/capital-goods": entry(
    "/industries/capital-goods",
    "Capital Goods & Machinery Solutions — Acceleron Solutions",
    "Engineer-to-Order (ETO) SAP Project System, CRM Field Service, and contractor workforce management for OEMs.",
  ),
  "/industries/transportation-services-logistics": entry(
    "/industries/transportation-services-logistics",
    "Transportation & Logistics Solutions — Acceleron Solutions",
    "Fleet IoT analytics, Tyre Health monitoring, SAP Transportation Management, and Pre-Journey Planning applications.",
  ),
  "/industries/utilities": entry(
    "/industries/utilities",
    "Power & Utilities Solutions — Acceleron Solutions",
    "Grid asset management, SAP IS-U, IT/OT zero-trust cybersecurity, and emergency field safety mobile tools.",
  ),
  "/industries/healthcare": entry(
    "/industries/healthcare",
    "Healthcare & Precision Technology Solutions — Acceleron Solutions",
    "End-to-end quality management, precision material traceability, and automated compliance solutions for healthcare and precision technology enterprises.",
  ),
  "/industries/engineering-construction-operations": entry(
    "/industries/engineering-construction-operations",
    "Engineering, Construction & Operations — Acceleron Solutions",
    "SAP S/4HANA EC&O project controls, contractor workforce management (CWMS), and Suraksha safety for construction mega-projects.",
  ),
};

export function buildStaticHead(
  path: string,
  fallback?: { title: string; description: string },
) {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const seo =
    STATIC_SEO_BY_PATH[normalizedPath] ??
    entry(
      normalizedPath,
      fallback?.title || "Acceleron Solutions | SAP, AI & Enterprise IT Services",
      fallback?.description ||
        "Acceleron Solutions, part of the Gainwell Group, delivers SAP consulting, Zoho solutions, custom software, AI and enterprise IT services.",
    );

  return {
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:locale", content: seo.ogLocale || OG_LOCALE },
      { property: "og:type", content: seo.ogType || OG_TYPE },
      { property: "og:title", content: seo.ogTitle || seo.title },
      { property: "og:description", content: seo.ogDescription || seo.description },
      { property: "og:url", content: seo.ogUrl || seo.canonical },
      { property: "og:image", content: seo.ogImage || DEFAULT_OG_IMAGE },
      { name: "twitter:title", content: seo.ogTitle || seo.title },
      { name: "twitter:description", content: seo.ogDescription || seo.description },
      { name: "twitter:image", content: seo.ogImage || DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: seo.canonical }],
  };
}
