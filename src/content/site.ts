// Website copy for Dr. Nate Schott, kept in one place so every page reads from the same source.
// Photos live in src/assets/nate; the hero video and Instagram reels live in public/videos and public/reels.

export const contact = {
  email: 'consult@aretex.ai',
  instagram: 'https://www.instagram.com/drnateschott',
  instagramHandle: '@drnateschott',
  linkedin: 'https://www.linkedin.com/in/dr-nate-schott-b571061b3/',
};

export const footerTagline = 'Evolving Mindsets. Strengthening Leadership. Transforming Organizations.';
export const footerNote = 'Educational and leadership advisory. Not medical, legal, investment or tax advice.';

/* ---------------- Home ---------------- */

export const homeHero = {
  eyebrow: ['Serial Entrepreneur', 'Human + AI Advisor', 'Keynote Speaker'],
  line1: 'Thirty Years of Building Companies.',
  line2: 'Now He Helps You Scale Yours.',
  lead: 'Dr. Nate Schott is an entrepreneur and advisor to CEOs, boards, investors, and family offices. He helps leaders build stronger businesses, develop better leadership teams, make difficult decisions, and put AI to work without losing human judgment.',
};

export const stats = [
  { value: '$50M+', label: 'Enterprise value created' },
  { value: '38', label: 'Practice locations built' },
  { value: '30+ YR', label: 'Building companies' },
];

export const hosDiagram = {
  left: ['Identity', 'Beliefs', 'Feelings'],
  right: ['Purpose', 'Mission', 'Vision'],
  core: 'Decision Rules',
};

export const aiQuestions = [
  'Who owns the result?',
  'Who handles the exceptions?',
  'Does the whole team save time once review and rework are counted?',
];

export const industryTiles = [
  { id: 'ind-healthcare', name: 'Healthcare', sub: '', copy: '38 practice locations and a hospital services company.' },
  { id: 'ind-wellness', name: 'Wellness', sub: '', copy: 'Businesses built on trust and the people who deliver it.' },
  { id: 'ind-education', name: 'Education', sub: '', copy: 'Vocational school founder and former university trustee.' },
  { id: 'ind-fintech', name: 'Fintech', sub: 'Web3 & Crypto', copy: 'Fast-growing teams handling money, where every decision needs a clear owner.' },
];

export const homeKeynotes = [
  { title: 'The Human OS: Protected Leaders Create Protected Teams', copy: 'An honest look at how our habits, decisions, and behavior shape the way we lead and the teams we build.' },
  { title: 'Human + AI: Leading Organizational Change', copy: 'Help your people adapt to AI and decide who is responsible for what.' },
  { title: 'Make It Real by Monday', copy: 'Turn your vision into clear priorities and a plan your team can actually follow.' },
  { title: 'The Second Chapter: Reinvention After Loss', copy: 'Navigating major life and career transitions when the title, status, or business model changes.' },
];

export const reels = ['01', '02', '03', '04', '05', '06', '07', '09', '10'].map(n => ({
  id: n,
  src: `/reels/reel-${n}.mp4`,
  poster: `/reels/reel-${n}.jpg`,
}));

export const story = {
  eyebrow: 'The Story',
  titleA: 'From Building Businesses',
  titleB: 'to Rebuilding Myself',
  lead: 'Dr. Nate Schott is a dentist by training, a lifelong learner, and a speaker shaped by experience. His journey is one of success, reflection, resilience, and reinvention.',
  quote: 'By age 30, I had built a multi-million dollar empire and owned exotic cars. But operational hubris and ego caught up with me.',
  body: [
    'Federal prison became the turning point. It forced him to face his ego, his assumptions and his blind spots, take responsibility for what he had signed, and rebuild his life from the ground up.',
    'Today, he shares what he learned with business owners and leaders, helping them recognize where they may be getting in their own way, make better decisions, and lead their businesses and people differently.',
  ],
};

export const collapseQuote = { a: 'I am not proof because I avoided collapse. I am proof that ', b: 'collapse does not have to write the ending.' };

export const centralLesson = {
  problemTitle: 'Leaders are not short of advice but strategy.',
  problemCopy: 'What they lack is a way of working that still holds up when the pressure is on.',
  solutionTitle: 'A five-step process that turns what you learn into what you do.',
  solutionCopy: 'We give you the framework, stay with you while you put it into practice, and help you see it through.',
  steps: [
    { n: '01', title: 'Recognize', copy: 'Name the pattern that keeps repeating.' },
    { n: '02', title: 'Focus', copy: 'Decide on your purpose, mission and vision.' },
    { n: '03', title: 'Build', copy: 'A written 90-day plan with real support.' },
    { n: '04', title: 'Prove', copy: 'Make different decisions under pressure.' },
    { n: '05', title: 'Multiply', copy: 'Help one more person or team forward.' },
  ],
  quote: 'I do not talk at people from the finish line. I walk beside them while the next chapter is built.',
};

export const audiences = [
  { name: 'Founders & owners', copy: 'Owner-led businesses where growth has stalled around the founder.' },
  { name: 'CEOs & C-suite', copy: 'Senior executives dealing with pressure, burnout, or what comes next.' },
  { name: 'Board members', copy: "Boards facing a CEO transition, a leadership team that isn't working, or decisions about AI." },
  { name: 'Family offices', copy: 'Preparing the next generation to lead, and keeping family and business working together.' },
];

// Placeholder testimonials carried over from the content site. Replace with real, approved quotes before launch.
export const homeTestimonials = [
  { quote: 'Nate helped our leadership team stop reacting and start leading. Within three months, our weekly meetings went from firefighting to real decisions, and the whole team felt the difference.', who: 'Founder & CEO, Multi-Location Healthcare Group' },
  { quote: 'His story disarmed every executive in the room. It was the most honest, practical leadership session we have hosted. People were still talking about it weeks later.', who: 'VP of People, National Services Company' },
  { quote: "I came in thinking I had a strategy problem. Nate showed me it was a leadership pattern. Our growth plan finally has an owner who isn't just me.", who: 'Managing Partner, Family-Owned Business' },
];

export const promise = {
  eyebrow: 'The Promise',
  title: "You won't just leave inspired.",
  copy: "You'll leave with a clear plan, someone to support you along the way, and a way to see whether it's actually working.",
};

/* ---------------- About ---------------- */

export const aboutHero = {
  eyebrow: 'About',
  title: 'Meet Dr. Nate Schott',
  copy: "Serial entrepreneur. Advisor. Creator of the Human Operating System™. For more than 30 years Dr. Nate has built companies, led large teams and learned, sometimes the hard way, what it takes to grow a business that doesn't depend on one person.",
};

export const builder = {
  eyebrow: 'Track Record',
  body: [
    "Dr. Nate didn't learn leadership from a textbook. He learned it opening locations, hiring teams, making payroll and living with every decision. By 30 he had built 33 dental offices across the United States. Years later he built five more that ran from 7am to 9pm, seven days a week.",
    'Healthcare taught him operations. Education taught him how people actually learn. The hardest years of his life taught him the rest.',
  ],
  ventures: [
    { tag: 'Healthcare', title: '38 practice locations', copy: '33 built by age 30, then five more open from 7am to 9pm, seven days a week.' },
    { tag: 'Healthcare', title: 'Hospital services', copy: 'Co-founded a hospital services company focused on physical rehabilitation and psychiatric care.' },
    { tag: 'Senior care', title: 'Care for nursing home residents', copy: 'Built a mobile care business that brought treatment to people living in nursing homes.' },
    { tag: 'Education', title: 'Tennessee Professional Training Institute', copy: 'Founded a vocational school that trains adults for healthcare careers, including medical billing and coding.' },
    { tag: 'Education', title: 'Carson-Newman University', copy: "Served on the university's Board of Trustees." },
    { tag: 'Healthcare', title: 'Practice Leadership and Growth', copy: 'His program for practice owners who want to lead and grow the business around their clinical work.' },
    { tag: 'Business', title: 'Home building, web and marketing', copy: 'Built companies outside healthcare too, from home building to web and marketing.' },
    { tag: 'Leadership', title: 'The Human Operating System™', copy: 'His framework for leading under pressure, used in his advisory work, his writing and his keynotes.' },
    { tag: 'AI', title: 'AreteX Ventures', copy: 'Co-founded a firm that helps organizations improve how work gets done and decide where AI can help, while people keep the judgment and accountability.' },
  ],
};

export const milestones = {
  eyebrow: "The Architect's Milestones",
  titleA: 'Three decades of ',
  titleB: 'building and answering for it',
  copy: 'Years of running real businesses, carrying regulatory responsibility and leading through the hardest seasons.',
  items: [
    { year: '1991', stage: 'The Start', title: 'Doctorate and first location', copy: 'Graduated with honors and a fixation on running things well. His first location broke local market records within 18 months.' },
    { year: '1998', stage: 'State Appointment', title: 'State board and governance standards', copy: 'Appointed to statewide peer review and ethics committees. He oversaw hundreds of evaluations and regulatory audits, and helped write compliance guidelines for multisite facilities.' },
    { year: '2005', stage: 'Scale', title: '38 locations', copy: 'Grew the business to 38 locations, with more than 200 team members serving tens of thousands of patients every month.' },
  ],
};

export const inHisWords = {
  eyebrow: 'In His Words',
  title: 'What shaped him',
  paragraphs: [
    'I signed a contract for work I did not perform. I entered a plea agreement for conspiracy to commit healthcare fraud and went to federal prison. I was responsible for what I signed.',
    'In prison, my relationship with the Holy Spirit deepened in a way that changed how I understood responsibility, grace, and restoration. Coming home gave me the opportunity to practice what I was learning in my relationships and in the way I lead and build.',
    "That's part of why I created the Human Operating System™. I wanted a way to look honestly at what we do under pressure, what those choices cost other people, and what we can practice differently when the same pressure comes back.",
  ],
};

export const fallLessons = {
  eyebrow: 'The Lessons',
  copy: "Dr. Nate Schott's story is not one he tells for drama. He tells it because every leader has blind spots, and his were expensive.",
  items: [
    { title: 'Success can make you stop questioning yourself.', copy: "The more things go your way, the easier it is to believe you can't be wrong." },
    { title: 'Ego can cost you more than you think.', copy: "It can keep you from listening, admitting mistakes, or seeing a problem until it's too late." },
    { title: 'Character is the real system.', copy: "Strategies change; who you are under pressure doesn't." },
  ],
  closing: 'Over more than 30 years of building and leading teams, he has helped create over $50M in enterprise value. Now he teaches founders and executives the lessons he had to learn alone.',
};

export const chapters = [
  { tag: '01 · Builder', title: 'The empire', copy: 'More than three decades of building, including 38 practice locations.' },
  { tag: '02 · Collapse', title: 'The fall', copy: 'A public failure, a conviction and time in federal prison. He also lost the identity he had built on status and control.' },
  { tag: '03 · Reform', title: 'The rebuild', copy: 'Taking responsibility, being honest with himself, and the slow work of rebuilding his life.' },
  { tag: '04 · Second Act', title: 'The calling', copy: "Helping other leaders work out where they're going and act on it in their businesses." },
];

export const faqs = [
  { q: 'Who is Dr. Nate Schott?', a: 'A serial entrepreneur and advisor who has spent more than 30 years building companies in healthcare, education and beyond. He created the Human Operating System™ and works with CEOs, boards, investors and family offices on leadership, growth and AI.' },
  { q: 'What does Dr. Nate actually do?', a: 'Three things. He advises founders and leadership teams on the problems that keep coming back. He speaks at conferences, leadership summits and private events. And he helps organizations work out where AI fits, and who stays responsible when it does.' },
  { q: 'Is this therapy or coaching?', a: "Not exactly. Therapy and clinical care have their own important place, and this isn't a substitute for them. But business strategy alone rarely fixes the person running the business. Dr. Nate works with you on how you think, decide and lead, and ties it to practical changes in your work." },
  { q: 'Who do you work with?', a: 'CEOs and C-suite executives, board members, investors and family offices in the Middle East and the United States.' },
  { q: 'Which industries do you focus on?', a: 'Healthcare, wellness, education and fintech, including Web3 and crypto. He built his own companies in healthcare and education, so he knows those industries from the inside.' },
  { q: 'How do I get started?', a: "Most leaders begin with a Human Operating System (HOS) Scan: a 60 to 90 minute conversation to understand the challenges you're facing, what's contributing to them, and where to begin. Boards, investors and family offices usually start with a private briefing." },
  { q: 'Do you speak internationally?', a: 'Yes. Dr. Nate works with leaders in the Middle East and the United States, and delivers keynotes, leadership workshops and private executive briefings in both. He is in Dubai from 4 to 20 December 2026.' },
];

/* ---------------- Human OS ---------------- */

export const hosPage = {
  eyebrow: 'The Human Operating System™',
  titleA: 'Every company runs on ',
  titleB: 'the habits of the people leading it',
  lead: "The Human OS is the framework Dr. Nate built after the hardest chapter of his life. It helps leaders see what's really driving their decisions and change the patterns that keep costing them.",
  why: {
    eyebrow: 'Why It Exists', titleA: 'Strategy rarely fails ', titleB: 'on paper',
    copy: "It fails in the room, when a leader under pressure takes over, avoids a hard conversation or keeps doing work someone else could carry. Those moves usually protect something. The Human OS helps you find out what, and what it's costing everyone else.",
    quote: 'What once protected us can eventually imprison us.',
  },
  pattern: {
    eyebrow: 'The Pattern', titleA: 'Protected leaders create ', titleB: 'protected teams',
    copy: 'A hard moment becomes a cage when we turn it into a permanent conclusion about who we are. Here is how that shows up at work.',
    head: ['What happened', 'What we decide it means', 'What it costs'],
    rows: [
      ['The business stopped growing', '“I have to control everything.”', 'The founder becomes the bottleneck and the team wears out.'],
      ['A role changed or disappeared', "“I'm not valuable anymore.”", 'Hiding, stalled decisions and goals borrowed from someone else.'],
      ['The worst chapter became public', '“That chapter is who I am.”', 'Shame, pulling back and experience that never gets used.'],
      ['A key relationship broke down', "“I can't trust anyone.”", 'Defensiveness, the same argument on repeat, and isolation.'],
    ],
    note: 'Dr. Nate separates the protection from the person. Then the rebuilding can start from the truth.',
  },
  method: {
    eyebrow: 'The Method', titleA: 'One operating system. ', titleB: 'Three maps.',
    copy: "Each map answers one question: where you are now, what needs to change, and what you'll build next.",
    maps: [
      { n: 'Map One · Discover', title: 'The Heart Map', question: '“Where are you?”', copy: "An honest look at where you are today: what you've been through, how you feel about it, and what you want, without putting on a front.", chips: ['Experience', 'Feelings', 'Desire', 'Longings', 'Hope'], out: 'An honest picture of where you are' },
      { n: 'Map Two · Transform', title: 'The Transformation Map', question: '“What are you protecting?”', copy: "How your beliefs drive your behavior, your leadership and your team's culture, and how to change the pattern with new rules for making decisions.", chips: ['Beliefs', 'Protection', 'Behavior', 'Relationships', 'Leadership', 'Culture', 'Legacy'], out: 'Personal operating principles and new decision rules' },
      { n: 'Map Three · Restore', title: 'The Restoration Map', question: '“What will you rebuild?”', copy: "Using what you've been through to help others in your work, your team and your community.", chips: ['Brokenness', 'Grace', 'Truth', 'Freedom', 'Identity', 'Calling', 'Restoration', 'Rebuilders'], out: "A plan to rebuild, and one person you'll help forward" },
    ],
  },
  monday: {
    eyebrow: 'Make It Real by Monday', titleA: 'Insight that ', titleB: 'changes your weeks',
    copy: 'Every client leaves with a written 90-day map, weekly commitments, named support and evidence that the new system is running.',
    head: ['Area', 'Your decision for the next 90 days', 'What proves it'],
    rows: [
      ['Identity', 'One belief or protection you will stop obeying', 'A different decision under pressure'],
      ['Work', 'One role, offer, skill or venture to test', 'Interviews, a prototype or a launch'],
      ['Relationships', 'One repair, boundary or new conversation rhythm', 'More trust and fewer repeated arguments'],
      ['Contribution', 'One person, team or community you will serve', 'Something useful delivered'],
      ['Rhythm', 'A weekly review and a plan for predictable setbacks', 'Commitments kept, and restarted when missed'],
    ],
  },
  programs: {
    eyebrow: 'Programs', title: 'How We Work Together',
    steps: [
      { n: 'Step 1', title: 'HOS Scan', copy: "A 60–90 minute guided diagnostic: where you are, what's holding you back, and your next move." },
      { n: 'Step 2', title: 'Core Rebuild', copy: '6–12 weeks, one-to-one or in a cohort: purpose, mission, vision and new practices.' },
      { n: 'Step 3', title: 'Venture OS', copy: 'A 90 to 180 day partnership to build the business side: team, systems, AI and how you go to market.' },
      { n: 'Step 4', title: 'Restorers Circle', copy: 'An alumni community where leaders help the next person forward.' },
    ],
    note: "This isn't therapy or clinical care, and it doesn't replace either. It's practical work on how you think, decide and lead.",
    cta: 'Book an HOS Scan',
  },
};

/* ---------------- Human + AI ---------------- */

export const humanAiPage = {
  eyebrow: 'Human + AI',
  titleA: 'AI speeds up whatever is ',
  titleB: 'already happening',
  lead: 'Good work gets faster. So does confusion. Dr. Nate helps leaders decide what AI should prepare or perform, where human judgment has to stay, and who answers for the outcome.',
  view: {
    eyebrow: 'His View', titleA: 'The tools are ', titleB: 'the easy part',
    copy: "Most AI projects don't stall because the software is weak. They stall because nobody decided who supervises it, who checks the work or what happens when it gets something wrong. Dr. Nate starts with the people and the decisions. The technology comes after.",
    quote: 'Before I automate a workflow, I want to know who owns the result, who handles exceptions, and whether the whole team saves time after review and rework are counted.',
  },
  hybrid: {
    eyebrow: 'His Hybrid Vision', titleA: 'Human + AI + ', titleB: 'Hardware',
    copy: "Each part does the job it's suited for, and people stay in charge.",
    items: [
      { n: 'Human', title: 'Judgment stays with people', copy: 'Purpose, judgment, relationships and final authority remain with the people who answer for the outcome.' },
      { n: 'AI', title: 'Work people can check', copy: 'AI works from approved knowledge to support research, decisions and work that people can inspect.' },
      { n: 'Hardware', title: 'Connected to real work', copy: "Local computing, devices and sensors connect AI to physical work where it's useful. Plenty of tasks need none." },
    ],
  },
  people: {
    eyebrow: 'People First', titleA: 'The organization changes ', titleB: 'with the technology',
    copy: 'Bringing in AI is a people plan as much as a technology plan.',
    items: [
      { n: 'Roles', title: 'Who does what', copy: 'Decide who supervises AI, who checks the work and who resolves the exceptions.' },
      { n: 'Measures', title: 'What counts', copy: 'Track quality, finished outcomes, review time and cost, not just speed.' },
      { n: 'Teams', title: 'One plan', copy: 'Get business owners, IT, HR, risk and outside advisers working from the same plan.' },
      { n: 'Trust', title: 'Bring people with you', copy: 'Explain changes to employees early, and protect the ways newer staff learn the job.' },
    ],
  },
  boards: {
    eyebrow: 'For Boards, Investors & Family Offices', titleA: 'Four questions a principal ', titleB: 'should be able to answer',
    copy: 'AI spending deserves the same discipline as any other investment: the full cost, including integration, hardware, support, review, training and exit; an agreed starting point; controls before expansion; and a clear decision to continue, revise or stop.',
    questions: ['What changed?', 'What evidence supports it?', 'Who owns the response?', 'Which decision needs my authority?'],
  },
  ways: {
    eyebrow: 'Ways to Work Together', titleA: 'From one conversation ', titleB: 'to a working plan',
    items: [
      { n: '01', title: 'AI leadership keynote', copy: 'A shared language for Human + AI + Hardware and the changes it brings to your organization.' },
      { n: '02', title: 'Executive working session', copy: 'Your priority use cases, your data boundaries and the decisions that must stay with people.' },
      { n: '03', title: 'Controls and readiness review', copy: 'A separately scoped look at your controls, your risks and the gaps in your evidence.' },
      { n: '04', title: 'Implementation blueprint', copy: 'A proposed plan for ownership, architecture and how results will be measured.' },
    ],
    note: 'Larger AI projects are delivered with the AreteX Ventures team, which Dr. Nate co-founded.',
  },
  upcoming: {
    eyebrow: 'In the UAE', title: 'Meet Dr. Nate in Dubai', meta: 'Dubai, UAE · 4 to 20 December 2026',
    copy: 'Dr. Nate is in the UAE from 4 to 20 December 2026. He is meeting with business leaders, giving AI talks to leadership teams and holding private briefings for boards and family offices. Get in touch to set up a time while he is in the region.',
    cta: 'Book a Meeting',
  },
  book: {
    eyebrow: 'In Progress', title: 'The Human Mandate',
    copy: 'Dr. Nate is writing a book for boards and principals on leadership and shared prosperity in the age of Human + AI + Hardware. The title is a working title.',
  },
};

/* ---------------- Industries ---------------- */

export const industriesPage = {
  eyebrow: 'Industries',
  titleA: 'Four industries. ',
  titleB: 'The same human question.',
  lead: 'Healthcare, wellness, education and fintech look nothing alike from the outside. Inside, the same thing decides who grows and who stalls: how people make decisions under pressure, and who is allowed to make them.',
  experience: {
    eyebrow: 'Experience First', titleA: 'He has run businesses, ', titleB: 'not just advised them',
    body: [
      "Dr. Nate isn't an outside consultant guessing at how your industry works. He has hired the teams, opened the locations, made payroll and answered to regulators.",
      'Today he works with leaders across the Middle East and the United States in four focus industries: healthcare, wellness, education and fintech, including Web3 and crypto.',
    ],
  },
  blocks: [
    {
      id: 'ind-healthcare', name: 'Healthcare', sub: '',
      intro: 'Healthcare is where Dr. Nate first built at scale, and where he learned what growth really costs.',
      leftTitle: 'What he has built',
      left: ['38 practice locations, five of them open from 7am to 9pm, seven days a week', 'A hospital services company in physical rehabilitation and psychiatric care, which he co-founded', 'A mobile care business serving nursing home residents', 'Practice Leadership and Growth, his program for practice owners'],
      right: ['Multi-site groups where every decision still runs through the owner', 'Clinical founders who want to lead the business, not just work in it', 'Bringing AI into scheduling, billing and admin with a named owner for every result', 'Investors and boards backing healthcare platforms'],
    },
    {
      id: 'ind-wellness', name: 'Wellness', sub: '',
      intro: 'Wellness businesses sell trust. As they grow, the hardest thing to scale is the care people felt from the founder.',
      leftTitle: 'What he brings',
      left: ['Decades of building service businesses where the experience depends on the people who deliver it', 'The Human OS, a framework for how people think, feel and decide under pressure'],
      right: ['Founder-led brands that need standards their people can follow', 'Practitioner burnout, and teams that depend on one personality', 'Adding locations or programs without losing what made people trust you', 'Using AI for the admin so the human relationship stays human'],
    },
    {
      id: 'ind-education', name: 'Education', sub: '',
      intro: 'AI is changing what students need to learn and how they learn it. Most institutions are deciding more slowly than the change is happening.',
      leftTitle: 'What he has built',
      left: ['Founded Tennessee Professional Training Institute, a vocational school that trains adults for healthcare careers such as medical billing and coding', 'Served on the Board of Trustees of Carson-Newman University'],
      right: ['Boards and leaders deciding how staff and students should use AI', 'Training providers growing enrollment without lowering standards', 'Protecting the learning path as routine tasks get automated', 'Leadership and succession in founder-led schools'],
    },
    {
      id: 'ind-fintech', name: 'Fintech', sub: 'Web3 & Crypto',
      intro: "Fintech moves money at the speed of software. That's exactly why authority and sign-off can't be an afterthought.",
      leftTitle: 'What he brings',
      left: ['Decades of running regulated businesses where every signature matters', 'A personal understanding of what one signature can cost, and why good controls protect people as much as companies', 'A practical view of AI governance: access, action limits, logs and accountable owners'],
      right: ['Fast-growing teams that still depend on the founder for every call', 'Boards and investors who need to know who answers when something fails', 'Putting AI into compliance, operations and customer work with human approval built in', 'Leadership teams working in markets that never close'],
    },
  ],
  cta: { eyebrow: 'Your Industry', title: 'Working in one of these industries?', copy: "Tell Dr. Nate about the problem that keeps coming back. He'll tell you honestly whether he can help." },
};

/* ---------------- Keynotes ---------------- */

export const keynotesPage = {
  eyebrow: 'Keynotes & Programs',
  title: 'Leadership Lessons That Go Beyond the Boardroom',
  lead: 'Talks that challenge the way leaders think, followed by practical ways to put those lessons to work.',
  talks: [
    {
      title: 'The Human OS: Protected Leaders Create Protected Teams', sub: '',
      copy: ['From building 38 practices to serving time in federal prison, Dr. Nate shares how his experiences changed his views on success, leadership, and character. The way leaders think and behave shapes their teams, their decisions, and the culture they create.'],
      points: ['How ego and overconfidence lead to costly mistakes.', 'Building habits and teams that can handle setbacks.', 'Taking responsibility and letting go of the need to control everything.', 'Recognizing how fear and personal habits affect leadership.', 'Creating teams where people speak up, challenge ideas, and address problems early.'],
      tags: ['Keynote', 'Leadership'],
    },
    {
      title: 'Human + AI: Leading Organizational Change', sub: '',
      copy: ['AI is changing how businesses operate, but introducing the technology is only half the job. Leaders still need to decide how their people will use it, where responsibility sits, and what should never be left to a machine.'],
      points: ['Help teams adapt to AI without losing sight of the people doing the work.', 'Decide who is responsible for AI-assisted decisions and how those decisions are checked.', 'Get leadership, IT and employees on the same page before rolling out AI.'],
      tags: ['AI Leadership', 'Change'],
    },
    {
      title: 'Make It Real by Monday', sub: '',
      copy: ['Having a vision for your business is one thing. Getting your team to act on it is another. This session helps leaders turn their ideas into clear priorities and a plan their people can actually follow.'],
      points: ['Give your team a direction they understand.', 'Decide what needs to happen each week.', 'Track what is actually getting done, not just what people say in meetings.'],
      tags: ['Workshop', 'Vision'],
    },
    {
      title: 'The Second Chapter: Reinvention After Loss', sub: 'Navigating major life and career transitions when the title, status, or business model changes.',
      copy: ['For founders and senior leaders after a sale, an exit, a setback or a role that ended: how to find your footing and decide what comes next.'],
      points: ['Separating who you are from the title you held.', 'A 90-day plan for the transition.', 'Turning what you have lived through into your next piece of work.'],
      tags: [],
    },
    {
      title: 'A Custom Keynote for Your Event', sub: "Don't see the topic you need? Dr. Nate can build a keynote around your event.",
      copy: ['He will work with you on the theme, the audience and the challenges your leaders are facing right now.'],
      points: ['Draws on ideas from any of the signature talks.', 'Available as a keynote, leadership workshop or private executive briefing.'],
      tags: ['Custom', 'Keynote', 'Tailored'],
    },
  ],
  method: { eyebrow: 'The Method', titleA: 'Want the method ', titleB: 'behind the talks?', copy: 'Every keynote draws on the Human OS, the framework Dr. Nate uses with leaders one to one and with their teams.' },
};

/* ---------------- Media ---------------- */

export const mediaPage = {
  eyebrow: 'Media & Testimonials',
  title: 'See Dr. Nate in action',
  lead: 'Talks, conversations and stories of leaders rebuilding.',
  videos: ['XE2JF2emheA', 'VEntYnrcv-Y', 'MTu9G2G6JB0', '0z3vkqcVdQQ'],
  upcoming: {
    eyebrow: 'In the UAE', title: 'Dr. Nate is in Dubai this December', meta: 'Dubai, UAE · 4 to 20 December 2026',
    copy: 'From 4 to 20 December 2026, Dr. Nate is in the UAE and available to meet in person. Contact his team to arrange a business meeting, an AI talk for your leaders, a keynote or a private executive briefing.',
  },
  // Placeholder testimonials carried over from the content site. Replace with real, approved quotes before launch.
  testimonials: [
    { quote: 'Nate brings a rare mix of hard-won experience and genuine warmth. Our managers left with tools they used the very next day.', who: 'Chief Operating Officer, Regional Hospital Network' },
    { quote: "He doesn't lecture from a stage — he walks beside you. Our succession conversations are calmer, clearer and far more productive.", who: 'Second-Generation Owner, Manufacturing Company' },
    { quote: "The 90-day plan changed how I make decisions under pressure. For the first time in years I feel like I'm leading the business, not chasing it.", who: 'Founder, Professional Services Firm' },
  ],
};

/* ---------------- Contact ---------------- */

export const contactPage = {
  eyebrow: 'Contact',
  title: 'Start the Conversation',
  lead: 'Tell us about your team, your event or where you are right now.',
  panelEyebrow: 'Get in touch',
  panelTitle: "Let's talk about your leaders.",
  panelCopy: "Whether it's a keynote, a leadership team or a personal next chapter, start with a short note. Dr. Nate's team replies within two business days.",
  details: [
    { label: 'Based in', value: 'United States · Speaks internationally' },
    { label: 'In the UAE', value: 'Dubai, 4–20 December 2026' },
  ],
  scheduling: 'Bookings are subject to scheduling.',
  interests: ['Keynote', 'Leadership workshop', 'Executive briefing', 'HOS Scan', 'Coaching', 'Not sure yet'],
  privacy: 'Your details are used only to reply to your enquiry.',
};
