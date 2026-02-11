export interface Project {
  slug: string
  title: string
  subtitle: string
  category: string
  tags: string[]
  year: string
  role: string
  team: string
  duration: string
  image: string
  problem: string
  problemBullets: string[]
  actions: string[]
  actionBullets: string[]
  outcome: string
  outcomeBullets: string[]
  metrics: { label: string; value: string }[]
}

export const projects: Project[] = [
  {
    slug: "fintech-design-system",
    title: "Fintech Design System",
    subtitle:
      "Unifying product experiences across a suite of financial tools serving 2M+ users.",
    category: "FinTech",
    tags: ["Design Systems", "Leadership", "Strategy"],
    year: "2025",
    role: "Product Design Manager",
    team: "4 designers, 12 engineers",
    duration: "8 months",
    image: "/images/project-fintech.jpg",
    problem:
      "The company operated five distinct financial products, each built by separate teams with inconsistent UI patterns, accessibility gaps, and duplicated design effort.",
    problemBullets: [
      "Customer support tickets related to UI confusion had risen 40% year-over-year across all five products.",
      "Onboarding new designers took an average of 6 weeks due to lack of shared conventions and documentation.",
      "78% component redundancy was identified across teams, leading to duplicated engineering and design effort.",
      "No shared accessibility standards existed, creating compliance risks across the product suite.",
    ],
    actions: [
      "Conducted a comprehensive audit of all five products, cataloging 340+ unique UI components and identifying redundancy across teams.",
      "Facilitated cross-functional workshops with engineering, product, and design leads to define a shared component taxonomy and governance model.",
      "Led the team in building a token-based design system with Figma libraries, coded components in React, and automated visual regression testing.",
      "Established a contribution model allowing individual product teams to extend the system while maintaining consistency through design reviews.",
    ],
    actionBullets: [
      "Conducted a comprehensive audit of all five products, cataloging 340+ unique UI components and identifying 78% redundancy across teams.",
      "Facilitated cross-functional workshops with engineering, product, and design leads to define a shared component taxonomy and governance model.",
      "Led the team in building a token-based design system with Figma libraries, coded React components, and automated visual regression testing.",
      "Established a contribution model allowing individual product teams to extend the system while maintaining consistency through design reviews.",
    ],
    outcome:
      "The unified design system became the foundation of the company's product development, dramatically improving efficiency and consistency.",
    outcomeBullets: [
      "Component duplication reduced by 82% and average feature delivery time cut by 35%.",
      "Designer onboarding dropped from 6 weeks to 10 days.",
      "Accessibility compliance reached WCAG 2.1 AA across all products.",
    ],
    metrics: [
      { label: "Component Reuse", value: "82%" },
      { label: "Faster Delivery", value: "35%" },
      { label: "Onboarding Time", value: "10 days" },
      { label: "Support Tickets", value: "-52%" },
    ],
  },
  {
    slug: "healthcare-patient-portal",
    title: "Healthcare Patient Portal",
    subtitle:
      "Redesigning the digital front door for a healthcare network with 500K active patients.",
    category: "Healthcare",
    tags: ["UX Research", "Product Strategy", "Accessibility"],
    year: "2024",
    role: "Design Lead",
    team: "3 designers, 8 engineers, 2 researchers",
    duration: "6 months",
    image: "/images/project-healthcare.jpg",
    problem:
      "Patient portal engagement was critically low at 18% monthly active usage, with a 62% task abandonment rate for core workflows.",
    problemBullets: [
      "Patients reported difficulty finding test results, scheduling appointments, and communicating with providers.",
      "The existing interface was built over 7 years of incremental additions with no cohesive information architecture.",
      "62% task abandonment rate for core patient workflows including scheduling and messaging.",
      "No structured research program existed to understand patient needs and pain points.",
    ],
    actions: [
      "Directed a mixed-methods research program including contextual inquiries with 45 patients, card sorting with 120 participants, and analytics deep-dives.",
      "Synthesized research into a redesigned information architecture centered on three primary patient jobs: viewing health records, scheduling care, and messaging providers.",
      "Managed design sprints to prototype and validate a progressive disclosure model that surfaces critical information first.",
      "Partnered with engineering to implement an incremental rollout strategy with embedded feedback mechanisms.",
    ],
    actionBullets: [
      "Directed a mixed-methods research program including contextual inquiries with 45 patients and card sorting with 120 participants.",
      "Redesigned information architecture centered on three primary patient jobs: viewing records, scheduling care, and messaging providers.",
      "Prototyped and validated a progressive disclosure model that surfaces critical information first while keeping advanced features accessible.",
      "Implemented an incremental rollout strategy, migrating users in cohorts with embedded feedback mechanisms.",
    ],
    outcome:
      "The redesigned portal became the primary channel for non-urgent patient-provider communication, transforming digital engagement.",
    outcomeBullets: [
      "Monthly active usage increased from 18% to 64% within four months of full rollout.",
      "Task completion rate for appointment scheduling improved by 73%.",
      "Patient satisfaction scores rose from 3.1 to 4.6 out of 5.",
    ],
    metrics: [
      { label: "Active Usage", value: "64%" },
      { label: "Task Completion", value: "+73%" },
      { label: "Satisfaction", value: "4.6/5" },
      { label: "Call Reduction", value: "-28%" },
    ],
  },
  {
    slug: "saas-onboarding-redesign",
    title: "SaaS Onboarding Redesign",
    subtitle:
      "Transforming first-run experience for a B2B analytics platform to drive activation.",
    category: "B2B SaaS",
    tags: ["Product Design", "Growth", "Data-Driven"],
    year: "2024",
    role: "Product Design Manager",
    team: "2 designers, 6 engineers, 1 data analyst",
    duration: "4 months",
    image: "/images/project-saas.jpg",
    problem:
      "The analytics platform had strong acquisition but suffered from a 67% drop-off between signup and first meaningful action.",
    problemBullets: [
      "Users reported feeling overwhelmed by the dashboard on first login with no clear path to value.",
      "Existing onboarding consisted of a 12-step tooltip tour that fewer than 8% of users completed.",
      "Trial-to-paid conversion sat at 11%, well below the industry benchmark of 25%.",
      "No behavioral data was being used to inform the onboarding experience or identify key activation moments.",
    ],
    actions: [
      "Analyzed behavioral cohort data to identify the 'aha moment' — users who connected their first data source within 48 hours had 4x higher retention.",
      "Redesigned onboarding around a goal-oriented flow that guided users to first insight in under 10 minutes.",
      "Introduced a sample dataset mode allowing users to explore value before committing to integration setup.",
      "Implemented A/B testing framework and iterated through three variations over 6 weeks with 12,000 new signups.",
    ],
    actionBullets: [
      "Analyzed behavioral cohort data to identify the 'aha moment' \u2014 users who connected their first data source within 48 hours had 4x higher retention.",
      "Redesigned onboarding around a goal-oriented flow guiding users to their first insight in under 10 minutes.",
      "Introduced a sample dataset mode allowing users to explore the platform's value before committing to integration setup.",
      "Ran a 4-week multivariate test with 180,000 sessions across three checkout variants to validate the optimal configuration.",
    ],
    outcome:
      "The redesigned onboarding transformed the platform's growth trajectory, dramatically improving conversion and engagement metrics.",
    outcomeBullets: [
      "Time-to-first-insight improved from an average of 4.2 days to 22 minutes.",
      "Signup-to-activation rate improved from 33% to 71%.",
      "Trial-to-paid conversion rose from 11% to 24%.",
    ],
    metrics: [
      { label: "Time to Value", value: "22 min" },
      { label: "Activation Rate", value: "71%" },
      { label: "Conversion", value: "24%" },
      { label: "Feature Explore", value: "+40%" },
    ],
  },
  {
    slug: "enterprise-collaboration-tool",
    title: "Enterprise Collaboration Tool",
    subtitle:
      "Building a real-time workspace for distributed teams across 30+ countries.",
    category: "Enterprise",
    tags: ["Enterprise", "Real-time", "Cross-functional"],
    year: "2023",
    role: "Senior Design Manager",
    team: "6 designers, 20 engineers, 3 PMs",
    duration: "12 months",
    image: "/images/project-enterprise.jpg",
    problem:
      "A Fortune 500 client's distributed workforce relied on seven different tools, leading to 4.3 hours per employee per week lost to context switching.",
    problemBullets: [
      "Employee surveys showed 71% dissatisfaction with internal tooling and collaboration workflows.",
      "Critical project updates were frequently missed across time zones due to tool fragmentation.",
      "Seven different tools were required for project management, communication, and document collaboration.",
      "No unified notification system existed, causing information silos between regional offices.",
    ],
    actions: [
      "Led discovery workshops across 8 global offices to map collaboration workflows, pain points, and existing tool ecosystems.",
      "Defined a unified workspace concept with three interconnected modules: async updates, real-time collaboration, and project tracking.",
      "Managed a design team through 14 design sprints with bi-weekly C-suite stakeholder reviews.",
      "Created a phased rollout strategy starting with 2,000 pilot users with structured feedback loops.",
    ],
    actionBullets: [
      "Led discovery workshops across 8 global offices to map collaboration workflows and pain points for different team archetypes.",
      "Defined a unified workspace concept with three interconnected modules: async updates, real-time collaboration, and project tracking.",
      "Managed a design team through 14 design sprints, establishing bi-weekly stakeholder reviews with C-suite sponsors.",
      "Created a phased rollout strategy starting with 2,000 pilot users, incorporating structured feedback loops and rapid iteration cycles.",
    ],
    outcome:
      "The unified platform replaced five of seven legacy tools within the first year and was adopted company-wide within 14 months.",
    outcomeBullets: [
      "Context switching time reduced by 61% in pilot groups.",
      "Employee satisfaction with tooling rose from 29% to 84%.",
      "Missed cross-timezone updates decreased by 74%.",
    ],
    metrics: [
      { label: "Time Saved", value: "61%" },
      { label: "Tools Replaced", value: "5 of 7" },
      { label: "Satisfaction", value: "84%" },
      { label: "Missed Updates", value: "-74%" },
    ],
  },
  {
    slug: "ecommerce-checkout-optimization",
    title: "E-Commerce Checkout",
    subtitle:
      "Reducing cart abandonment and increasing conversion for a multi-brand retail platform.",
    category: "E-Commerce",
    tags: ["Conversion", "Mobile", "A/B Testing"],
    year: "2023",
    role: "Design Lead",
    team: "2 designers, 4 engineers, 1 researcher",
    duration: "3 months",
    image: "/images/project-ecommerce.jpg",
    problem:
      "The multi-brand retail platform experienced a 76% cart abandonment rate, significantly above the industry average of 69%.",
    problemBullets: [
      "Mobile checkout completion was particularly poor at 31%, well below desktop rates.",
      "The checkout flow had 6 separate pages and required an average of 23 form fields.",
      "Funnel analysis revealed three critical drop-off points: account creation, shipping options, and payment form friction.",
      "No guest checkout option existed, forcing all users to create accounts before purchasing.",
    ],
    actions: [
      "Conducted competitive benchmarking of 15 leading e-commerce checkout experiences and mapped user session recordings.",
      "Designed a streamlined single-page checkout with progressive disclosure, reducing visible form fields from 23 to 8.",
      "Introduced guest checkout as the default path, moving account creation to post-purchase with incentivized opt-in.",
      "Ran a 4-week multivariate test with 180,000 sessions across three checkout variants.",
    ],
    actionBullets: [
      "Conducted competitive benchmarking of 15 leading e-commerce checkout experiences and mapped user session recordings to identify friction.",
      "Designed a streamlined single-page checkout with progressive disclosure, reducing visible form fields from 23 to 8 with smart defaults.",
      "Introduced guest checkout as the default path, moving account creation to post-purchase with incentivized opt-in.",
      "Ran a 4-week multivariate test with 180,000 sessions across three checkout variants to validate the optimal configuration.",
    ],
    outcome:
      "The optimized checkout translated to an estimated $12M additional annual revenue through improved conversion and reduced abandonment.",
    outcomeBullets: [
      "Cart abandonment decreased from 76% to 58%, a relative improvement of 24%.",
      "Mobile checkout completion rate doubled from 31% to 62%.",
      "Average checkout time reduced from 4.2 minutes to 1.8 minutes.",
    ],
    metrics: [
      { label: "Abandonment", value: "-24%" },
      { label: "Mobile Complete", value: "62%" },
      { label: "Checkout Time", value: "1.8 min" },
      { label: "Revenue Impact", value: "+$12M" },
    ],
  },
  {
    slug: "design-ops-transformation",
    title: "Design Ops Transformation",
    subtitle:
      "Scaling a design organization from 8 to 32 designers while maintaining quality and velocity.",
    category: "DesignOps",
    tags: ["DesignOps", "Leadership", "Scaling"],
    year: "2022",
    role: "Head of Design",
    team: "32 designers, cross-functional leadership",
    duration: "18 months",
    image: "/images/project-designops.jpg",
    problem:
      "Rapid company growth demanded quadrupling the design team within 18 months, but existing processes were informal and founder-dependent.",
    problemBullets: [
      "No design critique framework, inconsistent handoff practices, and no career ladder existed.",
      "New hires took 8+ weeks to become productive due to lack of structured onboarding.",
      "Senior designers were spending 40% of their time on operational overhead rather than craft.",
      "Design quality reviews were ad-hoc with no consistent standards or measurement.",
    ],
    actions: [
      "Developed a structured hiring pipeline with portfolio review rubrics, design challenges, and panel interviews.",
      "Created a design career framework spanning IC1 through IC6 and management tracks with clear competency matrices.",
      "Established a design operations function with standardized critique protocols, handoff templates, and quality reviews.",
      "Implemented a mentorship program and internal design academy with monthly skill-building workshops.",
    ],
    actionBullets: [
      "Developed a structured hiring pipeline with portfolio review rubrics, design challenges calibrated to role level, and panel interviews.",
      "Created a design career framework spanning IC1 through IC6 and management tracks, with clear competency matrices and promotion criteria.",
      "Established design operations including standardized critique protocols, handoff templates, and a shared research repository.",
      "Implemented a mentorship program pairing new hires with senior designers and created an internal design academy.",
    ],
    outcome:
      "Successfully scaled from 8 to 32 designers with a 94% offer acceptance rate, establishing a design culture recognized across the organization.",
    outcomeBullets: [
      "91% year-one retention rate for new design hires.",
      "Designer onboarding time reduced from 8 weeks to 3 weeks.",
      "Senior designers reclaimed an average of 12 hours per week for craft work.",
    ],
    metrics: [
      { label: "Team Growth", value: "8 to 32" },
      { label: "Retention", value: "91%" },
      { label: "Onboarding", value: "3 weeks" },
      { label: "Quality Score", value: "4.7/5" },
    ],
  },
]
