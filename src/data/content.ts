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
  icon: string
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

export interface FooterLine {
  text: string
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Theory', href: '#theory' },
  { label: 'Programme', href: '#programme' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'Evaluation', href: '#evaluation' },
  { label: 'Contact', href: '#contact' },
]

export const heroStats: HeroStat[] = [
  { number: '4–18', label: 'Ages: primary & secondary school' },
  { number: '5×', label: 'Sessions per week', accent: true },
  { number: '3–6pm', label: 'After-school provision' },
  { number: 'Free', label: 'For all eligible children' },
]

export const problemCards: ProblemCard[] = [
  {
    icon: '🏃',
    title: 'Not enough exercise',
    body: 'Plenty of kids just aren\'t moving enough. Without access to clubs or sports facilities, doing nothing becomes the norm — and that takes a real toll on both physical and mental health.',
  },
  {
    icon: '💻',
    title: 'Left behind digitally',
    body: 'Not every family has a laptop or reliable internet at home. Children who don\'t pick up basic IT skills are already at a disadvantage before they even sit their GCSEs.',
  },
  {
    icon: '🤝',
    title: 'Time spent alone',
    body: 'After-school hours can be lonely, particularly for children whose parents work long shifts. Without somewhere to go, friendships don\'t develop the way they should.',
  },
  {
    icon: '🧠',
    title: 'Poor mental health',
    body: 'Anxiety and low self-esteem are on the rise in young people, and they tend to hit hardest in areas where money is tight. Feeling overlooked doesn\'t help.',
  },
  {
    icon: '🍎',
    title: 'Going hungry',
    body: 'Some children arrive at after-school clubs not having eaten properly since breakfast. A decent snack isn\'t a luxury — it makes a real difference to how well kids can focus and join in.',
  },
  {
    icon: '👨‍👩‍👦',
    title: 'Nowhere safe to be',
    body: 'Parents working until 6pm need to know their children are somewhere safe and looked after. Good after-school provision matters — but it\'s often hard to find in lower-income areas.',
  },
]

export const theoryCards: TheoryCard[] = [
  {
    title: 'Social Learning Theory',
    theorist: 'Bandura, 1977',
    body: 'Children pick up behaviours by watching the people around them. Having positive coaches and older peers as role models makes a genuine difference to how kids carry themselves — in the session and beyond it.',
    bullets: ['Coaches as role models', 'Learning from peers', 'Encouraging positive behaviour'],
  },
  {
    title: 'Self-Determination Theory',
    theorist: 'Deci & Ryan, 1985',
    body: 'Children are far more motivated when they have some say in what they do, feel they\'re getting better at something, and feel part of a group. The programme is deliberately structured around all three.',
    bullets: ['Choice of activity → autonomy', 'Getting better at skills → competence', 'Being part of the group → belonging'],
  },
  {
    title: 'Maslow\'s Hierarchy of Needs',
    theorist: 'Maslow, 1943',
    body: 'Children can\'t concentrate or enjoy themselves if they\'re hungry or feel unsafe. The snack and the welcoming environment sort that out first — then everything else can follow.',
    bullets: ['Food & safe space → basic needs met', 'Group sessions → sense of belonging', 'Achieving things → self-esteem'],
  },
  {
    title: 'Physical Activity & Mental Health',
    theorist: 'Research consensus',
    body: 'The link between regular exercise and better mental health in children is well established. Movement lifts mood, reduces anxiety, and helps kids sleep better and concentrate more at school.',
    bullets: ['Lower stress levels', 'Better mood day-to-day', 'Improved sleep and focus'],
  },
  {
    title: 'Operant Conditioning',
    theorist: 'Skinner, 1938',
    body: 'When children are recognised for doing well — through badges, certificates, or just a word of encouragement — they\'re more likely to keep showing up and trying hard. Simple, but it works.',
    bullets: ['Achievement badges', 'End-of-term certificates', 'Praise from coaches'],
  },
  {
    title: 'Digital Inclusion & Cognitive Development',
    theorist: 'Vygotsky & modern research',
    body: 'Children who grow up without IT skills are at a real disadvantage. The IT club gives them hands-on experience with technology in a supported setting — building confidence as well as practical ability.',
    bullets: ['Learning with support (scaffolding)', 'Practical digital skills', 'Real projects, real outcomes'],
  },
]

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
    items: ['Gymnastics', 'Dance', 'Football', 'Cheerleading', 'Warm-ups and cool-downs every session'],
    variant: 'sport',
  },
  {
    title: 'Other Activities',
    subtitle: 'Something for everyone — whether they\'re into making things, baking, or getting to grips with computers.',
    items: ['IT Club', 'Baking', 'Arts and crafts', 'End-of-term celebration and showcase', 'Healthy snack every day'],
    variant: 'it',
  },
]

export const eligibilityLeft: EligibilityItem[] = [
  { text: 'Your child is aged 4–18 and in full-time education in England' },
  { text: 'Your family receives Free School Meals (FSM) — this is the main eligibility criterion under the HAF scheme' },
  { text: 'You receive Universal Credit, Income Support, or another qualifying means-tested benefit' },
  { text: 'Your child has an Education, Health and Care (EHC) plan — additional support can be arranged' },
  { text: 'You live within the local authority area covered by the programme' },
]

export const eligibilityRight: EligibilityItem[] = [
  { text: 'Proof of Free School Meals eligibility — your school can confirm this if you\'re unsure' },
  { text: 'A completed registration form with your child\'s date of birth and any relevant medical or dietary needs' },
  { text: 'Emergency contact details for a parent or carer' },
  { text: 'Parental consent for participation and any photographs taken at sessions' },
]

export const eligibilityNote =
  'Not sure if you qualify? Just get in touch — we\'d much rather have a quick conversation than see a child miss out. In some cases, discretionary places are available for children who don\'t meet the FSM criteria but would benefit from the programme. We\'ll always try to find a way to help.'

export const shortTermOutcomes: string[] = [
  'Children arriving in better moods and leaving happier',
  'More enthusiasm for trying new things',
  'Better friendships and fewer fallings-out',
  'Growing confidence in sport and basic IT',
  'A reliable meal and a safe place every afternoon',
]

export const longTermOutcomes: string[] = [
  'Young people who believe in themselves and what they\'re capable of',
  'Better attendance and engagement at school',
  'Less risk of getting into trouble during unsupervised hours',
  'IT skills that genuinely open doors later in life',
  'A stronger sense of belonging in their community',
]

export const appliedCards: AppliedCard[] = [
  {
    label: 'Reward and recognition',
    body: 'Badges and certificates give children something tangible to work towards — and a reason to come back.',
  },
  {
    label: 'Working together',
    body: 'Group activities help children learn how to communicate, compromise, and support each other naturally.',
  },
  {
    label: 'Building confidence',
    body: 'Getting visibly better at something — whether that\'s a cartwheel or coding — does a lot for how a child sees themselves.',
  },
  {
    label: 'Having good role models',
    body: 'Children take cues from the adults and older young people around them. The right environment makes that work in their favour.',
  },
]

export const evaluationCards: EvaluationCard[] = [
  {
    title: 'Wellbeing surveys',
    body: 'Children fill in a short questionnaire at the start and end of term. We use the Warwick–Edinburgh scale to track mood, confidence, and anxiety over time.',
  },
  {
    title: 'Attendance records',
    body: 'We take a register every session. If children keep coming back week after week, that tells us a lot about whether the programme is actually working for them.',
  },
  {
    title: 'Feedback from families',
    body: 'We ask children, parents, and carers what they think — regularly, not just at the end. If something isn\'t working, we want to know early enough to fix it.',
  },
  {
    title: 'Staff observations',
    body: 'Our staff keep notes on how children are getting on — how they interact, whether they\'re settling in, and any changes in behaviour over the course of the term.',
  },
]

export const footerLines: string[] = [
  'Active Minds HAF Programme',
  'University project — Psychology & Wellbeing Initiative',
]
