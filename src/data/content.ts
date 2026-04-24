export interface NavLink {
  label: string
  href: string
}

export interface HeroStat {
  number: string
  label: string
  accent?: boolean
}

export interface ProblemCard {
  title: string
  body: string
}

export interface TheoryCard {
  title: string
  theorist: string
  body: string
  bullets: string[]
}

export type CellType = 'food' | 'sport' | 'it' | 'social'

export interface TimetableCell {
  label: string
  type: CellType
}

export interface TimetableRow {
  time: string
  cells: [TimetableCell, TimetableCell, TimetableCell, TimetableCell, TimetableCell]
}

export interface ActivityCard {
  title: string
  subtitle: string
  items: string[]
  variant: 'sport' | 'it'
}

export interface EligibilityItem {
  text: string
}

export interface AppliedCard {
  label: string
  body: string
}

export interface EvaluationCard {
  title: string
  body: string
}

export interface AimsData {
  aim: string
  objectives: string[]
}

export interface FundingData {
  sources: string[]
  partnerships: string[]
}

export interface ConclusionData {
  intro: string
  points: string[]
}

export interface Reference {
  text: string
}

// ─── Nav ────────────────────────────────────────────────────────────────────

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Theory', href: '#theory' },
  { label: 'Programme', href: '#programme' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'Evaluation', href: '#evaluation' },
  { label: 'Contact', href: '#contact' },
]

// ─── Hero ────────────────────────────────────────────────────────────────────

// TODO: add hero description. Original slide intro was split across team members; no single paragraph was written
export const heroDescription = ''

export const heroStats: HeroStat[] = [
  { number: '4–18', label: 'Ages: primary & secondary school' },
  { number: '5×', label: 'Sessions per week', accent: true },
  { number: '3–6pm', label: 'After-school provision' },
  { number: 'Free', label: 'For all eligible children' },
]

// ─── Aims & Objectives ───────────────────────────────────────────────────────

export const aimsData: AimsData = {
  aim: 'To enhance the wellbeing, development and accessibility to activities during school holidays for young children, within a reasonable cost to ensure healthy eating and fun.',
  objectives: [
    'Provide one nutritious meal alongside healthy snacks',
    'Have children engage with group activities',
    'Encourage children to participate in something new, and make new friends whilst doing so',
  ],
}

// ─── Problem ─────────────────────────────────────────────────────────────────

// TODO: add problem section intro paragraph
export const problemIntro = ''

export const problemCards: ProblemCard[] = [
  {
    title: 'Resolving holiday hunger',
    body: "When school's out, a lot of children from low-income families simply go without the meals they'd normally rely on. Every Active Minds session includes a nutritious meal or snack, because no child should have to learn or play on an empty stomach.",
  },
  {
    title: 'Accessible, active and free activities',
    body: "For plenty of families, paid-for clubs just aren't an option. Every session at Active Minds is completely free, so cost is never what stands between a child and something good.",
  },
  {
    title: 'Cost barriers',
    body: "Most after-school activities come with a bill that not every family can foot. At Active Minds, there's nothing to pay: no fees, no kit to buy, no hidden costs.",
  },
  {
    title: 'Supporting well-being and development',
    body: 'Kids from tougher backgrounds are more likely to carry anxiety and self-doubt into everyday life. Active Minds gives them a safe, familiar space to grow, make friends, and start to feel genuinely good about who they are.',
  },
  {
    title: 'Reducing inequality',
    body: "Some children start with a lot less than others, and that gap doesn't close on its own. Active Minds works to level things out, giving children from lower-income families the same access to activities, food, and support that others take for granted.",
  },
  {
    title: 'Providing safe and fun activities',
    body: 'Gymnastics, cheerleading, football, dance, exercises, musical instruments, drawing, baking, and so much more!',
  },
]

// ─── Theory ──────────────────────────────────────────────────────────────────

// TODO: add theory section intro paragraph
export const theoryIntro = ''

export const theoryCards: TheoryCard[] = [
  {
    title: "Maslow's Hierarchy of Needs",
    theorist: 'Maslow, 1943',
    body: 'Children need basic needs met first (food, safety) before they can focus on development.',
    bullets: [
      'Active Minds HAF provides meals and a safe environment, supporting learning, confidence, and wellbeing',
    ],
  },
  {
    title: 'Self-Determination Theory',
    theorist: 'Ryan and Deci, 2000',
    body: 'Wellbeing is supported through choice and social connection.',
    bullets: [
      'A choice of activities, skill-building, and making friends in the programme helps meet these needs',
    ],
  },
  {
    title: 'Social Learning Theory',
    theorist: 'Bandura and Walters, 1977',
    body: 'Children learn behaviours through observing and imitating others.',
    bullets: [
      'Positive role models (staff) and group activities encourage healthy behaviours and social skills',
    ],
  },
]

// ─── Programme ───────────────────────────────────────────────────────────────

// TODO: add programme section intro paragraph
export const programmeIntro = ''

export const timetableRows: TimetableRow[] = [
  {
    time: '3:00–3:30',
    cells: [
      { label: 'Arrive, food / snack', type: 'food' },
      { label: 'Arrive, food / snack', type: 'food' },
      { label: 'Arrive, food / snack', type: 'food' },
      { label: 'Arrive, food / snack', type: 'food' },
      { label: 'Arrive, food / snack', type: 'food' },
    ],
  },
  {
    time: '3:30–4:30',
    cells: [
      { label: 'Gymnastics', type: 'sport' },
      { label: 'Dance', type: 'sport' },
      { label: 'Football', type: 'sport' },
      { label: 'Cheerleading', type: 'sport' },
      { label: 'Gymnastics', type: 'sport' },
    ],
  },
  {
    time: '4:30–5:30',
    cells: [
      { label: 'Arts & Crafts', type: 'social' },
      { label: 'IT Club', type: 'it' },
      { label: 'Baking', type: 'social' },
      { label: 'Arts & Crafts', type: 'social' },
      { label: 'IT Club', type: 'it' },
    ],
  },
  {
    time: '5:30–6:00',
    cells: [
      { label: 'Social time, home', type: 'social' },
      { label: 'Social time, home', type: 'social' },
      { label: 'Social time, home', type: 'social' },
      { label: 'Social time, home', type: 'social' },
      { label: 'Social time, home', type: 'social' },
    ],
  },
]

export const activityCards: ActivityCard[] = [
  {
    title: 'Physical Activities',
    subtitle: 'Getting kids moving, working together, and building real confidence in what their bodies can do.',
    items: ['Gymnastics', 'Dance', 'Football', 'Cheerleading'],
    variant: 'sport',
  },
  {
    title: 'Other Activities',
    subtitle: "Something for everyone, whether they're into making things, baking, or getting to grips with computers.",
    items: ['IT club', 'Baking', 'Arts and crafts'],
    variant: 'it',
  },
]

// ─── Eligibility ─────────────────────────────────────────────────────────────

export const eligibilityLeft: EligibilityItem[] = [
  { text: 'Your child is aged 4–18 and in full-time education in England' },
  { text: 'Your family receives Free School Meals (FSM); this is the primary criterion under the HAF scheme' },
  { text: 'You receive Universal Credit, Income Support, or another qualifying means-tested benefit' },
  { text: 'Your child has an Education, Health and Care (EHC) plan; additional support can be arranged' },
  { text: 'You live within the local authority area covered by the programme' },
]

export const eligibilityRight: EligibilityItem[] = [
  { text: "Proof of Free School Meals eligibility (your child's school can confirm this)" },
  { text: "A completed registration form with your child's date of birth and any medical or dietary needs" },
  { text: 'Emergency contact details for a parent or carer' },
  { text: 'Parental consent for participation and any photographs taken at sessions' },
]

export const eligibilityNote =
  "Not sure if you qualify? Just get in touch; we'd much rather have a quick conversation than see a child miss out. Discretionary places are available in some cases."

// ─── Outcomes ────────────────────────────────────────────────────────────────

export const outcomesIntro =
  "The expected outcomes of the HAF programme can be seen in both the short and long term, particularly in relation to children's emotional wellbeing and future opportunities."

export const shortTermOutcomes: string[] = [
  'In the short term, participation in activities, access to nutritious food, and regular physical exercise help to improve their health, and boost mood through movement, which is closely linked to better mental wellbeing.',
  'Reduce stress and increase overall engagement, allowing children to feel more positive, focused and involved.',
]

export const longTermOutcomes: string[] = [
  'Over the longer term, these consistent experiences contribute to building higher self-esteem, stronger social skills and greater confidence in their abilities.',
  'As a result, children are better equipped to engage in education, form positive relationships, and access wider opportunities in life, supporting healthier and more successful futures.',
]

export const appliedCards: AppliedCard[] = [
  {
    label: 'Reward systems → Behaviour',
    body: 'Children receive praise, rewards, and recognition for participation and positive behaviour. This encourages engagement and reinforces good behaviour through observation and motivation. (Linked to Social Learning Theory and Self-Determination Theory.)',
  },
  {
    label: 'Group work → Social development',
    body: 'Team sports and group activities promote interaction and cooperation. Children learn social skills by observing others and working together. (Linked to Social Learning Theory.)',
  },
  {
    label: 'Skill-building → Confidence',
    body: 'Activities like sports, IT, and creative tasks help children develop new skills. This builds confidence and self-esteem, supporting overall wellbeing. (Linked to Self-Determination Theory and Maslow\'s Hierarchy of Needs.)',
  },
]

// ─── Funding ─────────────────────────────────────────────────────────────────

export const fundingData: FundingData = {
  sources: [
    'HAF funding via Liverpool City Council',
    'Grants: National Lottery Community Fund',
    'Charity funding: BBC Children in Need',
  ],
  partnerships: [
    'Local schools: venues and advertising',
    'Local businesses: food/equipment donations',
  ],
}

// ─── Evaluation ──────────────────────────────────────────────────────────────

export const evaluationIntro = 'How will we measure success?'

export const evaluationCards: EvaluationCard[] = [
  {
    title: 'Surveys (before and after)',
    body: 'Pro: Provides statements of ways to improve, what could be done and what was enjoyed by pupils. Con: Reliability of data; may answer based on expected answers, leading to dishonest feedback.',
  },
  {
    title: 'Feedback',
    body: 'Pro: Face-to-face feedback is more personal and direct. Con: Children may still give expected answers rather than honest ones.',
  },
  {
    title: 'Attendance',
    body: 'Pro: An increase or stable attendance indicates a good experience with the programme. Con: A decline could indicate the programme is not working for certain children.',
  },
]

// ─── Conclusion ──────────────────────────────────────────────────────────────

export const conclusionData: ConclusionData = {
  intro: 'Psychological theories help explain how the HAF programme reduces inequalities in food access and opportunities while supporting children\'s wellbeing and development.',
  points: [
    'Self-Determination Theory (Ryan and Deci, 2000) highlights the importance of autonomy, competence, and relatedness, which are developed through positive activities and friendships.',
    "Maslow's Hierarchy of Needs (Maslow, 1943) shows that basic needs like food and safety must be met before children can learn effectively, which HAF supports through meals and a safe environment.",
    'Social Learning Theory (Bandura and Walters, 1977) explains how children learn through observing others, which can be supported by group activities and role models in the programme.',
    'Overall, HAF promotes emotional wellbeing, development, and better future opportunities.',
  ],
}

// ─── Footer ──────────────────────────────────────────────────────────────────

export const footerLines: string[] = [
  'Active Minds HAF Programme',
  'University project: Psychology & Wellbeing Initiative',
  'Jaymee-Lea Thomas, Isla Field, Holly Beale, Libby Whitehead',
]

export const references: Reference[] = [
  { text: 'Bandura, A., & Walters, R. H. (1977). Social learning theory (Vol. 1, pp. 33–52). Englewood Cliffs, NJ: Prentice-Hall.' },
  { text: 'Maslow, A. H. (1943). A theory of human motivation. Psychological Review, 50(4), 370.' },
  { text: 'Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist, 55(1), 68.' },
]
