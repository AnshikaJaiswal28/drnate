// Human Operating System content, summarised from the Aretex HOS Master Blueprint,
// Business-First HOS and Christian HOS documents supplied by Dr. Nate's team.

export const hosPhases = [
  { word: 'Discover', line: 'See the cage', copy: 'Name the repeating pattern that keeps showing up in your work, home, and leadership.' },
  { word: 'Transform', line: 'Rewrite the pattern', copy: 'Trace the belief beneath the protection and practise a different response under pressure.' },
  { word: 'Restore', line: 'Build and multiply', copy: 'Turn what you have lived into something useful — for your team, family, and community.' },
] as const;

export const centralSteps = [
  { n: '01', title: 'Recognize', copy: 'Name the repeating cage' },
  { n: '02', title: 'Align', copy: 'Purpose • mission • vision' },
  { n: '03', title: 'Build', copy: '90-day action + support' },
  { n: '04', title: 'Prove', copy: 'Different decisions in life' },
  { n: '05', title: 'Multiply', copy: 'Help one person forward' },
] as const;

export const cages = [
  { happened: 'My role was automated or removed', conclusion: '“I am no longer valuable”', cost: 'Paralysis • borrowed goals • hiding' },
  { happened: 'My business stopped growing', conclusion: '“I have to control everything”', cost: 'Founder bottleneck • exhausted team' },
  { happened: 'My relationship broke down', conclusion: '“I am unlovable — or cannot trust”', cost: 'Defence • repetition • isolation' },
  { happened: 'My worst chapter became public', conclusion: '“That chapter is my identity”', cost: 'Shame • self-exclusion • lost contribution' },
  { happened: 'I keep comparing my life online', conclusion: '“Everyone else knows how to live”', cost: 'Attention loss • imitation • no direction' },
] as const;

export type Lens = 'business' | 'faith';

type Movement = { n: string; name: string; question: string; chain: string; purpose: string; output: string };

export const lenses: Record<Lens, {
  tab: string; audience: string; headline: string; intro: string; anchors?: { title: string; copy: string }[];
  movements: Movement[]; patternsTitle: string; patterns: { name: string; copy: string }[];
}> = {
  business: {
    tab: 'Business-First HOS',
    audience: 'For founders, executives, leadership teams, and organizations of any faith or no stated faith.',
    headline: 'A business can outgrow its strategy because its leader has not outgrown the protection shaping it.',
    intro: 'HOS begins with the visible result, traces the human pattern beneath it, forms a different response under pressure, and rebuilds the organization around responsible authority and repeatable systems.',
    anchors: [
      { title: 'Visible business problem', copy: 'Delegation stalls. Standards live in one person’s head. Conflict is postponed. Decisions bottleneck. Growth outruns systems.' },
      { title: 'Human pattern beneath it', copy: 'A belief becomes protection. Protection becomes behavior. Repeated behavior shapes leadership, culture, systems, results — and eventually legacy.' },
    ],
    movements: [
      { n: '1', name: 'HeartMAP', question: 'What is happening within the person?', chain: 'Experience → Feelings → Needs → Desire → Longings → Hope', purpose: 'Recognize what pressure is activating before advice, correction, measurement, or performance. Feelings provide information; they do not remove responsibility.', output: 'A truthful account of what is happening within the leader' },
      { n: '2', name: 'Human Operating System', question: 'What has this become in visible life?', chain: 'Beliefs → Protections → Behaviors → Relationships → Leadership → Business → Systems → Results → Legacy', purpose: 'Trace a private conclusion into the public operating pattern others must live with. Work inside-out and outside-in from recurring results.', output: 'The operating pattern, its payoff, its cost, and its impact' },
      { n: '3', name: 'Restorative Formation', question: 'What will you practice when pressure returns?', chain: 'Recognize → Remain present → Test belief → Release protection → Choose → Repair → Review', purpose: 'Turn recognition into embodied practice under the same pressure that previously activated control, withdrawal, pleasing, or anger.', output: 'A new response, practised and observed' },
      { n: '4', name: 'Restoration Map', question: 'What must be rebuilt?', chain: 'Repair → Responsible authority → Repeatable systems → Healthy culture → Stewarded legacy', purpose: 'Rebuild the organization around trust, clear decision rights, and systems that no longer depend on one person’s protection.', output: 'Repair and stewardship people can see' },
    ],
    patternsTitle: 'Protection deserves compassion — and exact accountability',
    patterns: [
      { name: 'Control', copy: 'Seeks safety, but can create dependence, delay, and exhaustion.' },
      { name: 'People-pleasing', copy: 'Seeks belonging, but can produce hidden disagreement and weak accountability.' },
      { name: 'Withdrawal', copy: 'Seeks protection from rejection, but leaves everyone else to guess.' },
      { name: 'Overachievement', copy: 'Seeks worth, but can make performance the price of belonging.' },
    ],
  },
  faith: {
    tab: 'Christian HOS',
    audience: 'For churches, Christian leaders, Christian businesses, discipleship, coaching, families, and formation communities.',
    headline: 'Psalm 8 tells us who the person is. Isaiah 61 reveals what God does with restored people.',
    intro: 'The person is God-made, God-seen, dignified, limited, gifted, morally responsible, and entrusted. God meets the brokenhearted, roots them in a restored identity, and forms them to rebuild.',
    anchors: [
      { title: 'Psalm 8 • Created identity', copy: 'Dignity under God. Limits by design. Gifts to be offered. Authority to be stewarded. The person is honored but is not God.' },
      { title: 'Isaiah 61 • Restoration horizon', copy: 'Broken hearts → rooted people → restored relationships → reordered leadership → rebuilt systems → restored cities.' },
    ],
    movements: [
      { n: '1', name: 'HeartMAP', question: 'Where are you?', chain: 'Experience → Feelings → Needs → Desire → Longings → Hope', purpose: 'Become known before being advised, corrected, or sent to perform. Bring what the heart reports into truth, relationship, prayer, and discernment.', output: 'A truthful account of the heart before God and in relationship' },
      { n: '2', name: 'Human Operating System', question: 'What has this become in the way you live?', chain: 'Beliefs → Protections → Behaviors → Relationships → Leadership → Business → Systems → Results → Legacy', purpose: 'Bring beliefs and protections into the light. Test them against Scripture, truth, present evidence, relational fruit, and the work of the Holy Spirit.', output: 'Protection named, impact owned, truth received, responsibility accepted' },
      { n: '3', name: 'Restorative Formation', question: 'How will you live when the old pressure returns?', chain: 'Recognition → Truth → Surrender → Responsible choice → Repair → Faithful practice', purpose: 'Formation is more than insight or a sincere promise. The person practises embodied obedience under the same pressure that once activated protection.', output: 'Faithful practice others can witness' },
      { n: '4', name: 'Restoration Map', question: 'What will you rebuild?', chain: 'Brokenness → Grace → Truth → Freedom → Identity → Calling → Restoration → Rebuilders', purpose: 'Restored people become rebuilders — in families, churches, businesses, and cities.', output: 'A life that contributes' },
    ],
    patternsTitle: 'Protection may be understandable and still require surrender',
    patterns: [
      { name: 'Control', copy: 'Fear may seek safety through power instead of trust, counsel, and faithful responsibility.' },
      { name: 'Hiding', copy: 'Shame may avoid being known, but grace calls the person into truthful relationship.' },
      { name: 'Performance', copy: 'Worth may be pursued through achievement instead of received identity and faithful work.' },
      { name: 'Rescuing', copy: 'Service may conceal a need to be indispensable and keep the person from facing their own heart.' },
    ],
  },
};

export const threeOS = [
  { name: 'Human OS', line: 'Decode the cage', copy: 'Identity • beliefs • feelings • purpose • mission • vision • decision rules' },
  { name: 'Venture OS', line: 'Build the next chapter', copy: 'Career • offer • brand • go-to-market • AI • systems • team • governance • partnerships' },
  { name: 'Community OS', line: 'Make change transferable', copy: 'Support circles • alumni • mentoring • sponsor cohorts • local restoration' },
] as const;

export const crucible = [
  { stage: 'Builder', copy: 'Nearly three decades building and leading a 38-location enterprise.' },
  { stage: 'Collapse', copy: 'A public failure, conviction, incarceration, and the loss of an identity built around status and control.' },
  { stage: 'Reform', copy: 'Responsibility, reflection, gratitude, presence, and the slow work of rebuilding from truth.' },
  { stage: 'Second Act', copy: 'Helping people reclaim direction — and helping them build what that direction requires.' },
] as const;

export const ninetyDay = [
  { lane: 'Identity', decision: 'One belief or protection I will stop obeying', evidence: 'Different decision under pressure' },
  { lane: 'Work', decision: 'One role, offer, skill, or venture experiment', evidence: 'Interview • prototype • launch • placement' },
  { lane: 'Relationships', decision: 'One repair, boundary, or new conversation rhythm', evidence: 'Observed trust + fewer repeated loops' },
  { lane: 'Contribution', decision: 'One person, team, or community to help forward', evidence: 'Someone else moves forward' },
] as const;

/** AreteX hybrid vision: Human + AI + Hardware (from the AreteX leadership briefing). */
export const hybridVision = [
  { word: 'Human', copy: 'Purpose, judgment, relationships and final authority remain with people. This is where the Human Operating System lives.' },
  { word: 'AI', copy: 'Approved knowledge supports research, decisions and work that people can inspect, not a black box that replaces accountability.' },
  { word: 'Hardware', copy: 'Local compute, devices and sensors connect intelligence to the physical work, where it is useful and safe.' },
];
