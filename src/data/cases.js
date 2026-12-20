export const CASE_ORDER = ['deepclear', 'meshtab', 'safesignal', 'museware', 'weave'];

export const CASES = {
  deepclear: {
    slug: 'deepclear',
    no: '01',
    name: 'DeepClear Studios',
    tagline: 'Giving autonomous workflows a way to handle uncertainty.',
    live: { url: 'https://deepclear-studio.vercel.app/', label: 'Live demo ↗' },
    brief: [
      ['Problem', 'Autonomous AI agents can reach conflicting conclusions or fail to establish reliable legal clearance findings for film production.'],
      ['Role', 'Product Collaborator.'],
      [
        'Contribution',
        'Contributed to product decisions, workflow architecture, testing, and the fail-closed human-intervention clearance gate.',
      ],
      ['Key decision', 'Don\u2019t allow automation to manufacture certainty. Hold distribution until human remediation clears exposure ($650K \u2192 $0).'],
      ['Stage', 'Live demo (Google Cloud Agentic Cinema Hackathon).'],
    ],
    meta: [
      ['Category', 'AI Verification & Clearance Workflow'],
      ['Project type', 'Independent AI-powered product project'],
      ['Stage', 'Live demo'],
      ['Role', 'Product Collaborator'],
    ],
    context: 'Development context: Google Cloud Agentic Cinema Hackathon.',
    hero: {
      src: '/assets/aistudio/image__1__e1e74b9d.png',
      alt: 'DeepClear Studios live 5-agent clearance swarm flagging $650,000 exposure and holding distribution at 0 of 3 cleared',
      caption: 'Live demo: 5-agent clearance swarm holding distribution ($650K exposure flagged, 0/3 cleared)',
    },
    status: 'Independent AI product project: live demo with Form E&O-2026 Evidence Binder and Clearance Passport export.',
    sections: [
      {
        heading: 'The starting point',
        blocks: [
          { t: 'p', x: 'DeepClear began as an idea from my engineering partner, who invited me to collaborate on the project for the Google Cloud Agentic Cinema Hackathon.' },
          { t: 'p', x: 'The concept explored an AI-powered workflow for screenplay clearance and Errors & Omissions (E&O) evidence verification.' },
          { t: 'p', x: 'The interesting challenge was not simply getting a 5-agent swarm to perform tasks. It was thinking through how the system should behave when different agents examined evidence, reached conflicting conclusions or couldn\u2019t establish a reliable answer.' },
          { t: 'p', x: 'That raised a question I found particularly important:' },
          { t: 'pull', x: 'What should an autonomous system do when it doesn\u2019t have enough confidence to make a decision?' },
        ],
      },
      {
        heading: 'Thinking beyond automation',
        blocks: [
          { t: 'p', x: 'One concern I raised was the possibility of agents getting stuck in repeated attempts to resolve disagreements or uncertainties.' },
          { t: 'p', x: 'A system could keep trying to reach a conclusion without actually making progress. Worse, it could present an uncertain finding as though it had been legally cleared.' },
          { t: 'p', x: 'I felt the workflow needed a fail-closed Clearance Gate, a deliberate boundary recognising when automation had reached its limits.' },
          { t: 'p', x: 'My contribution was to introduce a human-intervention safeguard into the workflow. Instead of allowing the system to clear distribution indefinitely when exposure remained contested, it holds the release and surfaces the exact contested lines and risk exposure for human review.' },
          { t: 'p', x: 'Once the reviewer remediates the contested items, exposure drops from $650,000 to $0 cleared Safe Harbor, unlocking the exportable E&O Evidence Binder (Form E&O-2026 and Exhibit B Grounding Ledger) and Clearance Passport.' },
          { t: 'figure', src: '/assets/aistudio/image__2__2827e697.png', alt: 'DeepClear Studios workspace after human remediation showing $0 exposure, APPROVED status and 3 of 3 Safe Harbor cleared', caption: 'Post-remediation clearance: $0 exposure, APPROVED status, 3/3 Safe Harbor verified' },
        ],
      },
      {
        heading: 'Shaping the experience',
        blocks: [
          { t: 'p', x: 'My involvement went beyond suggesting that safeguard.' },
          { t: 'p', x: 'Working alongside my engineering partner, I contributed to refining the product workflow, examining how the different stages connected and thinking through what should happen when the system encountered uncertainty.' },
          { t: 'p', x: 'We worked through product decisions together, reviewed the experience and tested the workflow end to end to identify gaps.' },
          { t: 'p', x: 'Some of the questions we considered included:' },
          {
            t: 'list',
            items: [
              'What happens when evidence is insufficient?',
              'How should conflicting findings be handled?',
              'When should the system continue, and when should it stop?',
              'How can a human reviewer understand what needs attention?',
              'How do we prevent an unresolved finding from being treated as a verified result?',
            ],
          },
          { t: 'p', x: 'The intention was to make the workflow auditable and dependable, particularly in situations where an incorrect clearance could create real legal liability.' },
          { t: 'figure', src: '/assets/aistudio/image__3__43344883.png', alt: 'DeepClear Distribution Clearance & Export dialog showing SHA-256 chain of title hash, Form E&O-2026 Evidence Binder PDF and EVM Clearance Passport', caption: 'Distribution Clearance & Export: SHA-256 hash, E&O Evidence Binder PDF and Clearance Passport' },
          { t: 'figure', src: '/assets/aistudio/image__4__3b9b2bd5.png', alt: 'Exported Form E&O-2026 Certificate of Clearance and Risk Verification PDF generated by DeepClear Studios', caption: 'Exported audit output: Form E&O-2026 Certificate of Clearance & Risk Verification' },
        ],
      },
      {
        heading: 'My role',
        blocks: [
          { t: 'p', x: 'I collaborated with my engineering partner on the product\u2019s direction, workflow logic and refinement.' },
          { t: 'p', x: 'My contributions included:' },
          {
            t: 'list',
            items: [
              'Identifying a potential failure point in the autonomous multi-agent workflow.',
              'Proposing the fail-closed human-intervention Clearance Gate.',
              'Contributing to workflow decisions, E&O output structure and product refinement.',
              'Examining how uncertainty and conflicting findings should be surfaced to reviewers.',
              'Testing and reviewing the experience alongside my engineering partner.',
            ],
          },
          { t: 'p', x: 'My engineering partner handled the engineering implementation, while we collaborated closely on how the product should behave and what the verification experience needed to guarantee.' },
        ],
      },
      {
        heading: 'What stayed with me',
        blocks: [
          { t: 'p', x: 'DeepClear strengthened my interest in the relationship between automation, accountability and human judgment.' },
          { t: 'p', x: 'I\u2019m interested in what AI can make possible, but I\u2019m equally interested in the situations where it shouldn\u2019t be left to operate without intervention.' },
          { t: 'p', x: 'A system isn\u2019t necessarily more intelligent because it can continue working without human involvement. Sometimes, knowing when to stop is just as important as knowing what to do next.' },
          { t: 'p', x: 'Automation should move work forward, not manufacture certainty where none exists.' },
        ],
      },
    ],
  },
  meshtab: {
    slug: 'meshtab',
    no: '02',
    name: 'MeshTab',
    tagline: 'Making cross-currency group settlements feel familiar.',
    live: { url: 'https://mesh-tab.vercel.app/', label: 'Live testnet demo ↗' },
    brief: [
      ['Problem', 'Groups travelling or spending across borders need a simpler way to track shared expenses and settle what they owe across currencies.'],
      ['Role', 'Concept Originator & Product Lead.'],
      [
        'Contribution',
        'Product strategy, user journey definition, USD-locked multi-currency accounting rules, debt-netting experience, and end-to-end testing alongside my engineering partner.',
      ],
      [
        'Evidence',
        'Working Monad Testnet prototype collapsing 8 un-netted transfers into 3 direct AUSD settlements (~1.28s median settlement across 10 runs; testnet demo, unaudited, no real funds). An Agora Treasury Solutions representative requested a follow-up conversation after the demonstration.',
      ],
      ['Stage', 'Working testnet prototype (Monad Testnet).'],
    ],
    meta: [
      ['Category', 'Fintech & Cross-border Payments'],
      ['Project type', 'Independent fintech product project'],
      ['Stage', 'Working testnet prototype'],
      ['Role', 'Concept Originator & Product Lead'],
    ],
    context: 'Development context: Monad Metropolis hackathon, Agora AUSD partner track.',
    centralIdea: 'On-chain settlements that feel like Splitwise.',
    hero: {
      src: '/assets/aistudio/image_2ff87e4e.png',
      alt: 'MeshTab Netting Theater collapsing group debts into 3 direct AUSD settlements with $0.00 sponsored gas on Monad Testnet',
      caption: 'Live testnet demo: Netting Theater collapsing 8 un-netted transfers into 3 direct AUSD settlements',
    },
    status: 'Working testnet prototype on Monad Testnet (unaudited, no real funds). Mainnet, production readiness and commercial launch have not happened.',
    sections: [
      {
        heading: 'The starting point',
        blocks: [
          { t: 'p', x: 'MeshTab was developed during the Monad Metropolis hackathon, where my engineering partner and I explored an opportunity within the Agora AUSD partner track.' },
          { t: 'p', x: 'We chose to approach it from the consumer side: take a familiar problem people already experience when sharing expenses, then explore how blockchain-based financial infrastructure could make settling those expenses easier.' },
          { t: 'p', x: 'Think about friends travelling together, roommates sharing bills or a group organising an event.' },
          { t: 'p', x: 'Someone pays for dinner. Another person covers transport. Someone else books accommodation. Expenses are recorded in different currencies, people owe different amounts, and eventually someone has to figure out who should pay whom.' },
          { t: 'p', x: 'There are already tools for tracking shared expenses, but we wanted to explore how the settlement itself could become simpler.' },
          { t: 'p', x: 'That became the foundation of MeshTab.' },
        ],
      },
      {
        heading: 'The product idea',
        blocks: [
          { t: 'p', x: 'MeshTab is a group expense and debt-settlement experience designed to make cross-currency transactions feel less complicated.' },
          { t: 'p', x: 'The idea was to let people manage the familiar parts of sharing expenses without needing to understand the blockchain infrastructure operating behind the scenes.' },
          { t: 'p', x: 'Users create a group space, invite participants via QR code, record expenses in their original currencies (such as GBP, EUR or USD) and split costs.' },
          { t: 'p', x: 'The netting engine then calculates what each person owes and collapses the web of obligations into the minimum number of direct transfers, turning 8 un-netted transfers across four friends into 3 direct AUSD settlements.' },
          { t: 'figure', src: '/assets/aistudio/image__3__a83e91bd.png', alt: 'MeshTab before netting showing 8 un-netted transfers totaling $1,217.33 across four group members', caption: 'Before netting: 8 un-netted transfers ($1,217.33 gross) across four participants' },
        ],
      },
      {
        heading: 'Thinking through the experience',
        blocks: [
          { t: 'p', x: 'One of the interesting product challenges was dealing with multiple currencies.' },
          { t: 'p', x: 'If someone records an expense in pounds and another person records one in euros or dollars, how do we calculate what everyone owes without allowing exchange-rate movements to create confusion later?' },
          { t: 'p', x: 'Our approach was USD-locked accounting: convert expenses into a common USD accounting value at the moment they are recorded and lock that equivalent value for calculating the group\u2019s balances.' },
          { t: 'p', x: 'This gave us a consistent reference point for the group\u2019s obligations.' },
          { t: 'p', x: 'We also explored how stablecoin settlement could work behind the scenes, using AUSD as the baseline for the Agora partner track while considering USDC as a potential fallback where accessibility and payment infrastructure required it.' },
          { t: 'p', x: 'But the product wasn\u2019t meant to feel like a crypto application. We wanted users to focus on their expenses and obligations, not wallet complexity, network terminology or seed phrases.' },
          { t: 'figure', src: '/assets/aistudio/image__4__3f321dc9.png', alt: 'MeshTab Detty December Trip live ledger converting GBP 1,500 into $1,920.00 USD with category spending breakdown', caption: 'Detty December Trip: USD-locked multi-currency ledger (GBP 1,500 \u2192 $1,920.00) and spending breakdown' },
        ],
      },
      {
        heading: 'My role',
        blocks: [
          { t: 'p', x: 'I served as Concept Originator and Product Lead, working closely with my engineering partner throughout the build.' },
          { t: 'p', x: 'My responsibilities included:' },
          {
            t: 'list',
            items: [
              'Originating the consumer product concept and framing the cross-currency group settlement flow.',
              'Defining the user journey, from creating a group space and logging multi-currency expenses to settling net balances.',
              'Specifying USD-locked multi-currency accounting rules and debt-netting clarity.',
              'Working through product requirements, feature scoping and prioritisation.',
              'Designing onboarding and passkey/sponsored-gas interactions to hide crypto friction.',
              'Testing the testnet settlement flow end to end (~1.28s median settlement across 10 runs) and refining edge cases.',
            ],
          },
          { t: 'p', x: 'My engineering partner led the technical implementation, including smart accounts, blockchain integration and settlement execution. We worked together on translating the product idea into a clear live demonstration.' },
        ],
      },
      {
        heading: 'Building around real constraints',
        blocks: [
          { t: 'p', x: 'The technical infrastructure was an important part of the challenge, but so was making it accessible.' },
          { t: 'p', x: 'We explored a wallet experience built around smart accounts and passkeys, with $0.00 sponsored transaction fees through paymasters. The intention was to remove the friction that usually comes with interacting with blockchain applications.' },
          { t: 'p', x: 'The prototype was developed on Monad Testnet and incorporated technologies including Privy, Pimlico and Pyth.' },
          { t: 'p', x: 'These choices were not just technical decisions. They influenced the product experience, what users needed to understand and where we needed to remove unnecessary complexity.' },
        ],
      },
      {
        heading: 'Where the project stands',
        blocks: [
          { t: 'p', x: 'MeshTab progressed to a working Monad Testnet prototype and a hackathon demonstration.' },
          { t: 'p', x: 'Following the hackathon, an Agora Treasury Solutions representative reached out to learn more about the project. That opened an opportunity for further discussion around its direction and potential.' },
          { t: 'p', x: 'However, the project was still at the testnet stage. In our subsequent conversation, the main limitation was its readiness for mainnet. We were advised to reconnect once we had progressed beyond that stage.' },
          { t: 'p', x: 'That distinction matters. A working testnet prototype (unaudited, no real funds) is an important milestone, but it isn\u2019t the same as a production-ready financial product.' },
          { t: 'p', x: 'There is still work to do around transaction reliability, security review, fund protection, wallet funding and testing before a wider rollout would be appropriate.' },
          { t: 'flag', label: 'Planned, not built', x: 'The longer-term product direction includes AUSD mainnet settlement and NGN withdrawal, subject to the necessary infrastructure, liquidity, security and compliance work.' },
        ],
      },
      {
        heading: 'What stayed with me',
        blocks: [
          { t: 'p', x: 'MeshTab gave me a deeper appreciation for the relationship between product experience and technical infrastructure.' },
          { t: 'p', x: 'Users shouldn\u2019t have to understand every complicated system operating behind a product before they can benefit from it.' },
          { t: 'p', x: 'But simplifying the experience doesn\u2019t mean ignoring the complexity. It means understanding that complexity well enough to make thoughtful decisions about what users need to see, what they need to do and what the system must handle reliably.' },
          { t: 'p', x: 'It also reinforced the importance of being honest about product readiness. A compelling demonstration can show what\u2019s possible, but trust is built through reliability, transparency and the ability to deliver consistently.' },
          { t: 'p', x: 'The technology may be complicated. The experience shouldn\u2019t have to be.' },
        ],
      },
    ],
  },
  safesignal: {
    slug: 'safesignal',
    no: '03',
    name: 'SafeSignal',
    tagline: 'Designing for safety when reaching for your phone is the most dangerous part.',
    live: { url: 'https://safesignalbyossy.lovable.app/', label: 'Live prototype ↗' },
    brief: [
      ['Problem', 'Conventional SOS and safety apps assume a victim can safely unlock a phone, navigate visible menus and speak openly, assumptions that fail under coercion or theft.'],
      ['Role', 'Solo Product Manager & Builder (Individual Assignment).'],
      [
        'Contribution',
        'Shaped the assignment from lived experience, ran 12 lived-experience interviews, defined stealth product flows, built the interactive Lovable prototype solo, and conducted an 8-participant usability study.',
      ],
      [
        'Evidence',
        '12 discovery interviews and an 8-participant usability study: 8/8 completed reporting in under 60 seconds, 8/8 rated the calculator disguise essential, and 7/8 preferred anonymous reporting.',
      ],
      ['Stage', 'Interactive prototype (TSAcademy individual assignment).'],
    ],
    meta: [
      ['Category', 'Personal Safety & Stealth Reporting'],
      ['Project type', 'Individual Product Management Assignment (Built Solo)'],
      ['Stage', 'Live interactive prototype'],
      ['Role', 'Solo Product Manager & Builder'],
    ],
    context: 'Development context: TSAcademy individual product management assignment, re-interpreted through lived experience.',
    centralIdea: 'Safety tools shouldn\u2019t look like safety tools when someone is watching your screen.',
    hero: {
      src: '/assets/aistudio/image__7__dee849d4.png',
      alt: 'SafeSignal home interface with encrypted Report Incident action, 2-second stealth hold prompt, anonymous mode toggle and 10-minute check-in timer',
      caption: 'Live prototype: SafeSignal stealth home screen with 2-second hold alert and 10-minute check-in timer',
    },
    status: 'Individual TSAcademy product management assignment, built solo as a live interactive prototype on Lovable.',
    sections: [
      {
        heading: 'The starting point',
        blocks: [
          { t: 'p', x: 'SafeSignal began as an individual product management assignment during my training at TSAcademy, and I built it myself from discovery through prototyping and testing.' },
          { t: 'p', x: 'Although the brief came from class, the product decisions came directly from something I had lived through at school: a personal robbery where phones were taken, SIM cards were removed immediately, and bystanders standing nearby were unable to intervene.' },
          { t: 'p', x: 'That memory stayed with me whenever I looked at typical safety apps. Most of them assume you have privacy, time and an uninterrupted connection. In a real threat environment, pulling out a bright red panic screen can escalate the danger in seconds.' },
          { t: 'pull', x: 'What does a safety product look like when being seen using it puts you at greater risk?' },
        ],
      },
      {
        heading: 'Listening to lived experience',
        blocks: [
          { t: 'p', x: 'Before sketching screens, I spoke with 12 people through lived-experience interviews to understand how they actually react when feeling unsafe in transit, on campus or at night.' },
          { t: 'p', x: 'Three realities kept repeating across conversations:' },
          {
            t: 'list',
            items: [
              'Visible panic buttons create fear of retaliation if an aggressor glances at the phone.',
              'Long forms break down under adrenaline, so people need actions that finish in under a minute.',
              'Fear of exposure or social fallout stops people from reporting incidents unless anonymity is built in by default.',
            ],
          },
          { t: 'p', x: 'Those insights turned a generic safety-app assignment into a strict design brief around discretion, speed and plausible deniability.' },
        ],
      },
      {
        heading: 'Designing for low-visibility use',
        blocks: [
          { t: 'p', x: 'I designed and built SafeSignal solo on Lovable around five focused mechanisms:' },
          {
            t: 'list',
            items: [
              'Calculator-style screen disguise: opens and operates like a quiet everyday calculator; holding for 5 seconds returns cleanly to the safety workspace.',
              '2-second stealth hold activation: triggers a high-priority silent alert without requiring visual navigation.',
              'Anonymous reporting by default: lets users file encrypted reports with optional photo/audio evidence without exposing their identity.',
              'Auto-captured GPS coordinates: removes the cognitive burden of typing an address under stress.',
              '10-minute check-in timer & emergency contacts: escalates automatically to trusted contacts if the user does not confirm they are safe in time.',
            ],
          },
          { t: 'figure', src: '/projects/screens/safesignal-disguise.jpg', alt: 'SafeSignal calculator-style disguise screen with subtle hold 5s to return prompt at the bottom', caption: 'Screen disguise: everyday calculator cover ("hold 5s to return") for coerced environments' },
          { t: 'figure', src: '/assets/aistudio/Screenshot_20260529-064029_1_a79e4675.jpg', alt: 'SafeSignal Report Incident mobile screen showing auto-captured GPS coordinates 6.524400, 3.379200 and evidence upload', caption: 'Encrypted incident report: auto-captured GPS location, anonymity and evidence upload' },
          { t: 'figure', src: '/assets/aistudio/image__8__77824b28.png', alt: 'SafeSignal confirmation view showing Report Received #SS-6111 High Priority with stealth dispatch', caption: 'Stealth confirmation: High-Priority encrypted reference (#SS-6111) with instant escalation' },
        ],
      },
      {
        heading: 'Testing under realistic pressure',
        blocks: [
          { t: 'p', x: 'Once the interactive prototype was working, I ran an 8-participant usability study focused on speed, comprehension and trust.' },
          {
            t: 'list',
            items: [
              '8 of 8 participants completed an incident report in under 60 seconds.',
              '8 of 8 rated the calculator disguise mode essential for real-world use.',
              '7 of 8 preferred filing reports anonymously rather than attaching personal identifiers.',
            ],
          },
          { t: 'p', x: 'Watching participants test the disguise transition confirmed the core product insight: people didn\u2019t want more features on a safety screen. They wanted confidence that nobody looking over their shoulder could tell what was open.' },
        ],
      },
      {
        heading: 'What stayed with me',
        blocks: [
          { t: 'p', x: 'SafeSignal is a reminder that reality is always part of the design.' },
          { t: 'p', x: 'Even inside an individual class assignment, bringing honest lived context and real user conversations into the room changes every product decision, from button placement to what the screen pretends to be when someone else is looking.' },
        ],
      },
    ],
  },
  museware: {
    slug: 'museware',
    no: '04',
    name: 'Museware',
    tagline: 'Exploring a more collaborative way to create with AI.',
    live: { url: 'https://museware.vercel.app/', label: 'Live demo ↗' },
    brief: [
      ['Problem', 'AI app builders often force users into a black box, prompting blindly and hoping the output is usable rather than collaborating with meaningful control.'],
      ['Role', 'Product Direction & Experience.'],
      [
        'Contribution',
        'Collaborated with my engineering partner on product direction, plan-before-execution UX, editable canvas interaction model, and testing.',
      ],
      [
        'Explored',
        'Meta Muse models, editable Blueprint \u2192 Approve \u2192 Verified build flow, "One batch, one undo" transactional ops, and Glasshouse vs. Prism design systems.',
      ],
      ['Stage', 'Live demo / prototype.'],
    ],
    meta: [
      ['Category', 'AI & Creative Technology'],
      ['Project type', 'Independent collaborative AI product project'],
      ['Stage', 'Live demo / prototype'],
      ['Role', 'Product Direction & Experience'],
    ],
    hero: {
      src: '/assets/aistudio/image_44849e3d.png',
      alt: 'Museware landing page showing Describe it, Approve the plan, Watch it build alongside a live editable mobile canvas',
      caption: 'Live demo: Describe it. Approve the plan. Watch it build. with live editable canvas',
    },
    status: 'Live demo / prototype. Canvas, layers, props/style inspector, screens and editor undo verified in the live demo; AI plan-and-approval flow explored and demonstrated in workflow views.',
    sections: [
      {
        heading: 'The starting point',
        blocks: [
          { t: 'p', x: 'Museware emerged from an interest in making AI-powered creation more accessible without taking away the user\u2019s ability to shape what they\u2019re creating.' },
          { t: 'p', x: 'We explored the idea of a visual application builder that combines some of the flexibility people appreciate in tools like Figma and Lovable with the creative possibilities of Meta\u2019s Muse models.' },
          { t: 'p', x: 'The thought was simple: what if users could describe what they wanted to create, review and approve the plan before generation begins, and still edit every node on the canvas themselves?' },
          { t: 'p', x: 'I found that particularly interesting because generating something is only one part of the creative process. People also need to understand what has been created, make adjustments, experiment with alternatives and feel confident that the final result reflects what they intended.' },
        ],
      },
      {
        heading: 'Designing for collaboration, not just generation',
        blocks: [
          { t: 'p', x: 'We wanted Museware to feel less like a tool where users simply submit instructions and wait for an output, and more like a workspace where people and AI can work together.' },
          { t: 'p', x: 'That influenced several aspects of the product experience.' },
          { t: 'h3', x: 'A plan before execution (Blueprint \u2192 Approve \u2192 Verified build)' },
          { t: 'p', x: 'We shaped a three-step workflow in which a user\u2019s request is first translated into an editable Blueprint. The user can inspect the proposed screens, choose a visual direction (Glasshouse vs. Prism design tokens), and click Build it or Adjust it before execution starts.' },
          { t: 'figure', src: '/assets/aistudio/image__2__bcf41d91.png', alt: 'Museware three-step workflow showing Blueprint, Approve and Verified build', caption: 'Plan before execution: Blueprint, Approve and Verified build' },
          { t: 'figure', src: '/assets/aistudio/image__8__eedd98ed.png', alt: 'Museware editable blueprint screen with Build it and Adjust it controls before generation starts', caption: 'Approval gate: review and adjust the proposed blueprint before the build runs' },
          { t: 'h3', x: 'One batch, one undo' },
          { t: 'p', x: 'Rather than overwriting a screen silently, changes are applied as an inspectable batch of JSON operations against the same node tree the canvas uses, all-or-nothing, with a receipt log and a single shared undo.' },
          { t: 'figure', src: '/assets/aistudio/image__1__f0d2bcab.png', alt: 'Museware One batch, one undo demonstration showing JSON operations and resulting live screen', caption: 'One batch, one undo: transactional node operations with an inspectable receipt log' },
          { t: 'h3', x: 'An editable visual canvas' },
          { t: 'p', x: 'Users can select any node directly on the canvas, inspect its Layers tree, and edit Props, Style and Events across mobile, tablet and desktop viewports.' },
          { t: 'figure', src: '/assets/aistudio/image__13__a2466892.png', alt: 'Museware visual canvas editor with Layers hierarchy on the left, live mobile canvas in center, and Props Style Events inspector on the right', caption: 'Live canvas editor: Layers tree, direct node editing and Props / Style / Events inspector' },
        ],
      },
      {
        heading: null,
        blocks: [
          {
            t: 'distinction',
            groups: [
              {
                head: 'Verified in the live canvas',
                items: [
                  'Editable canvas with selectable, directly modifiable nodes',
                  'Layers tree, component palette and Props / Style / Events inspector',
                  'Responsive viewport previews (390, 768 and 1280 widths)',
                  'Undo and redo for changes made in the editor',
                ],
              },
              {
                head: 'Explored AI workflow concepts',
                items: [
                  'End-to-end Meta Muse plan-and-approval generation loop',
                  'Automated post-build visual verification checks',
                  'Shared undo spanning both human and AI-applied op batches',
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'My role',
        blocks: [
          { t: 'p', x: 'I worked alongside my engineering partner across the product development process, contributing to both the product direction and the experience we were building.' },
          { t: 'p', x: 'My involvement included:' },
          {
            t: 'list',
            items: [
              'Exploring and shaping the initial product concept.',
              'Defining the plan-before-execution user experience and interaction model.',
              'Thinking through how user requests translate into inspectable blueprints.',
              'Contributing to the approval gate, design-token choices and transactional undo model.',
              'Making product decisions and discussing implementation trade-offs with my engineering partner.',
              'Reviewing, testing and refining the evolving canvas experience.',
            ],
          },
          { t: 'p', x: 'This was a collaborative process. We worked through ideas together, challenged approaches and considered how the different parts of the product should fit into one coherent experience.' },
        ],
      },
      {
        heading: 'The thinking behind it',
        blocks: [
          { t: 'p', x: 'One question kept coming up as we explored Museware:' },
          { t: 'pull', x: 'How do we make AI capable of doing more without making the user feel less involved?' },
          { t: 'p', x: 'It\u2019s easy to focus on how much AI can generate or how quickly it can complete a task. But I think the experience around that capability matters just as much.' },
          { t: 'p', x: 'Users should have room to experiment without feeling that they\u2019ve surrendered control. They should be able to understand proposed changes, decide whether to proceed and make adjustments when the outcome isn\u2019t quite right.' },
          { t: 'p', x: 'The more responsibility we give AI systems, the more thought we need to put into how users can review, guide and correct their actions.' },
        ],
      },
      {
        heading: 'What stayed with me',
        blocks: [
          { t: 'p', x: 'Museware gave me another opportunity to explore the relationship between technology and human behaviour.' },
          { t: 'p', x: 'I don\u2019t think the best AI experiences necessarily remove people from the process. Sometimes, they make it possible for people to do more while remaining actively involved in the decisions that shape the outcome.' },
          { t: 'p', x: 'I want to explore technology that expands what people can create, without taking away their agency in the process.' },
        ],
      },
    ],
  },
  weave: {
    slug: 'weave',
    no: '05',
    name: 'WEAVE',
    tagline: 'Turning an everyday workforce problem into a product opportunity.',
    live: { url: 'https://weavetogether.lovable.app/', label: 'Live prototype ↗' },
    demoVideo: {
      url: 'https://youtu.be/N7HCPQzKU0Q?si=JOJhXrE6u-AwHxCp',
      label: 'Watch demo ▷',
      title: 'WEAVE Walkthrough & Prototype Demo',
    },
    brief: [
      ['Problem', 'Small businesses in Nigeria often coordinate shifts, attendance, overtime and pay over informal WhatsApp threads and notebooks, leaving staff uncertain about what they worked and what they earned.'],
      ['Role', 'Product Originator & Product Lead.'],
      [
        'Contribution',
        'Originated the product concept, led research synthesis, defined MVP workflows with a 10-person team of Product Managers each owning different responsibilities to bring the project to life, and built the interactive Lovable prototype.',
      ],
      [
        'Evidence',
        '50+ responses gathered through Google Forms and follow-up interviews with SME employees and managers; interactive prototype featuring a 28-second shift-claim flow.',
      ],
      ['Stage', 'TSAcademy capstone interactive prototype.'],
    ],
    meta: [
      ['Category', 'SME Workforce Management'],
      ['Project type', 'TSAcademy Capstone Project (10-person team)'],
      ['Stage', 'Live interactive prototype'],
      ['Role', 'Product Originator & Product Lead'],
    ],
    hero: {
      src: '/assets/aistudio/image_da0eb5c7.png',
      alt: 'WEAVE manager dashboard for Lagos Coffee Co. showing active team overview, scheduled shifts and open shift coverage',
      caption: 'Live prototype: Lagos Coffee Co. manager dashboard showing active shifts and team visibility',
    },
    status: 'TSAcademy capstone project: live interactive prototype built on Lovable.',
    sections: [
      {
        heading: 'The starting point',
        blocks: [
          { t: 'p', x: 'WEAVE began with something I had observed in everyday work situations.' },
          { t: 'p', x: 'A friend who worked at a supermarket would sometimes be called in to cover shifts, deal with overtime and navigate situations where attendance and shift expectations weren\u2019t always handled fairly.' },
          { t: 'p', x: 'What caught my attention wasn\u2019t just the inconvenience. It was the wider gap around how employees and managers coordinated work, communicated expectations and kept track of hours and earnings.' },
          { t: 'p', x: 'I began thinking about what a clearer, calmer system could look like. But having an idea wasn\u2019t enough. I wanted to understand whether other people experienced the same friction.' },
        ],
      },
      {
        heading: 'Understanding the problem',
        blocks: [
          { t: 'p', x: 'Rather than relying on my initial observation alone, we ran structured discovery, gathering 50+ responses through Google Forms and follow-up interviews with employees and small-business managers.' },
          { t: 'p', x: 'That gave us both sides of the same problem: employees wanted transparent visibility into their shifts, overtime and earned pay before payday, while managers needed a faster way to fill open shifts and track attendance without chasing scattered chat messages.' },
          { t: 'p', x: 'The idea became concrete once we designed around real operating constraints: inconsistent connectivity, varying levels of digital confidence and mobile-first daily routines.' },
        ],
      },
      {
        heading: 'Shaping the product',
        blocks: [
          { t: 'p', x: 'WEAVE was designed as a mobile-first workforce coordination platform for small businesses, focused on five core MVP workflows:' },
          {
            t: 'list',
            items: [
              'Shift scheduling and open shift claiming (a streamlined 28-second shift-claim flow).',
              'Attendance and clock-in accountability.',
              'Overtime visibility and transparent earnings breakdowns.',
              'Low-friction staff onboarding via shareable invite codes.',
              'Clearer day-to-day coordination between employees and managers under inconsistent connectivity.',
            ],
          },
          { t: 'p', x: 'The product direction wasn\u2019t simply about digitising paper rosters. It was about removing ambiguity so both the person managing the floor and the person working the shift see the same numbers.' },
          { t: 'figure', src: '/assets/aistudio/image__4__1fce4565.png', alt: 'WEAVE employee earnings breakdown showing 102,500 naira total split across regular pay, overtime and completed hours', caption: 'Employee earnings transparency: ₦102,500 breakdown separating regular pay, overtime and hours worked' },
          { t: 'figure', src: '/assets/aistudio/image__5__6c9876a0.png', alt: 'WEAVE three-month earnings timeline paired with open shift claiming cards', caption: 'Open shifts & 3-month earnings timeline, built around a 28-second shift-claim flow' },
          { t: 'figure', src: '/assets/aistudio/image__3__9fa2ca2c.png', alt: 'WEAVE Add New Employee modal generating a shareable invite code for quick onboarding', caption: 'Low-friction onboarding: shareable invite codes for mobile-first small teams' },
        ],
      },
      {
        heading: 'My role',
        blocks: [
          { t: 'p', x: 'WEAVE was developed during my TSAcademy Product Management capstone inside a 10-person team of Product Managers, with each person taking charge of different duties to bring the project to life.' },
          { t: 'p', x: 'I originated the product concept and stepped into the product-lead role to coordinate alignment across the active team.' },
          { t: 'p', x: 'My involvement included:' },
          {
            t: 'list',
            items: [
              'Originating the product concept and framing the problem statement.',
              'Leading discovery synthesis across 50+ survey responses and follow-up interviews.',
              'Defining MVP requirements, scope boundaries and user flows.',
              'Building and iterating on the interactive Lovable prototype, including the 28-second shift-claim flow.',
              'Coordinating duties and contributions across the 10-person team.',
              'Reviewing and unifying submitted documentation for consistency across final deliverables.',
            ],
          },
        ],
      },
      {
        heading: 'What stayed with me',
        blocks: [
          { t: 'p', x: 'WEAVE reinforced something I find important about product development: a problem can be obvious to one person without necessarily being understood by everyone who experiences it.' },
          { t: 'p', x: 'Taking the time to investigate, listen to both employees and managers, and design for real-world constraints changes how you approach the solution.' },
          { t: 'p', x: 'Building a product isn\u2019t just about deciding what should exist. It\u2019s about understanding the people who will depend on it and the circumstances in which they\u2019ll use it.' },
        ],
      },
    ],
  },
};
