export type TimelineItem = {
  year: string
  event: string
  source: string
  status: string
}

export type FamilyLink = {
  initials: string
  name: string
  relation: string
}

export type FamilyMember = {
  id: string
  initials: string
  name: string
  relation: string
  relationToYou: string
  dates: string
  year: string
  birthPlace: string
  location: string
  vocation: string
  bloodGroup: string
  completeness: number
  status: 'Verified' | 'Awaiting Review' | 'Inferred'
  generation: string
  branch: 'Paternal' | 'Maternal' | 'Both' | 'Related'
  directAncestor: boolean
  bio: string
  medicalHistory: string
  physicalTraits: string
  timeline: TimelineItem[]
  documents: { type: string; title: string; detail: string }[]
  parents: string
  spouse: string
  children: string
  siblings: string
  connected: FamilyLink[]
}

export const familyMembers: FamilyMember[] = [
  {
    id: 'aarav',
    initials: 'AD',
    name: 'Aarav Deshmukh',
    relation: 'Self · Born 1994',
    relationToYou: 'Self',
    dates: '14 Aug 1994 – Present',
    year: '1994',
    birthPlace: 'Pune, Maharashtra',
    location: 'Bengaluru',
    vocation: 'Product Designer',
    bloodGroup: 'O+ (Confirmed)',
    completeness: 82,
    status: 'Verified',
    generation: 'G4',
    branch: 'Both',
    directAncestor: false,
    bio: 'Aarav is building the Deshmukh family archive and documenting stories across both sides of the family.',
    medicalHistory: 'Mild seasonal pollen allergy · Self-reported',
    physicalTraits: '178 cm · Brown eyes',
    timeline: [
      { year: '1994', event: 'Born in Pune, Maharashtra', source: 'Municipal Registry', status: 'Verified' },
      { year: '2016', event: 'Graduated from College of Engineering, Pune', source: 'Education record', status: 'Verified' },
      { year: '2017', event: 'Began career in product design', source: 'Self-reported', status: 'Self-reported' },
    ],
    documents: [
      { type: 'DOC · 1994', title: 'Pune Municipal Birth Record', detail: 'Visibility: Family Elders & Self' },
      { type: 'MEMORY · 2016', title: 'Gudi Padwa Family Oral Chronicle', detail: 'Recorded with Grandfather Raghavan' },
    ],
    parents: 'Vikram & Meera Deshmukh',
    spouse: 'Kavya Nair',
    children: 'Not recorded',
    siblings: 'Ananya Deshmukh',
    connected: [
      { initials: 'VD', name: 'Vikram Deshmukh', relation: 'Father' },
      { initials: 'KN', name: 'Kavya Nair', relation: 'Spouse' },
      { initials: 'AN', name: 'Ananya Deshmukh', relation: 'Sister' },
      { initials: 'RD', name: 'Raghavan Deshmukh', relation: 'Grandfather' },
    ],
  },
  {
    id: 'raghavan',
    initials: 'RD',
    name: 'Raghavan Deshmukh',
    relation: 'Paternal Grandfather · 1936–2018',
    relationToYou: 'Paternal Grandfather · 2 Hops from You',
    dates: '12 Mar 1936 – 04 Nov 2018',
    year: '1936',
    birthPlace: 'Satara, Maharashtra',
    location: 'Pune, Maharashtra',
    vocation: 'Historian & Archivist',
    bloodGroup: 'B+ (Clinically Confirmed)',
    completeness: 76,
    status: 'Verified',
    generation: 'G2',
    branch: 'Paternal',
    directAncestor: true,
    bio: 'Historian, author and keeper of the Deshmukh family chronicles. His oral histories preserve the family’s early years in Satara and Pune.',
    medicalHistory: 'Type 2 diabetes (age 58) · Clinically confirmed',
    physicalTraits: '5 ft 9 in · Dark brown eyes',
    timeline: [
      { year: '1936', event: 'Born in Satara, Maharashtra', source: 'Municipal Registry · Imported', status: 'Verified' },
      { year: '1961', event: 'Married Savitri Joshi in Pune', source: 'Family Chronicle & Certificate', status: 'Verified' },
      { year: '1968', event: 'Appointed Fellow, Bhandarkar Oriental Research Institute', source: 'Oral History · Vikram Deshmukh', status: 'Awaiting Review' },
    ],
    documents: [
      { type: 'ARCHIVE · 1965', title: 'Pune Household Portrait', detail: 'Uploaded by Vikram Deshmukh' },
      { type: 'AUDIO · 2016', title: 'Oral History: Early Satara Years', detail: 'Recorded by Aarav Deshmukh' },
    ],
    parents: 'Govind & Tara Deshmukh',
    spouse: 'Savitri Deshmukh',
    children: 'Vikram Deshmukh',
    siblings: 'Vasudha Rao',
    connected: [
      { initials: 'SD', name: 'Savitri Deshmukh', relation: 'Spouse' },
      { initials: 'VD', name: 'Vikram Deshmukh', relation: 'Son' },
      { initials: 'VR', name: 'Vasudha Rao', relation: 'Sister' },
      { initials: 'GD', name: 'Govind Deshmukh', relation: 'Father' },
    ],
  },
  {
    id: 'vikram',
    initials: 'VD',
    name: 'Vikram Deshmukh',
    relation: 'Father · Born 1963',
    relationToYou: 'Father · 1 Hop from You',
    dates: '18 Jun 1963 – Present',
    year: '1963',
    birthPlace: 'Pune, Maharashtra',
    location: 'Pune',
    vocation: 'Mechanical Engineer',
    bloodGroup: 'O+ (Confirmed)',
    completeness: 88,
    status: 'Verified',
    generation: 'G3',
    branch: 'Paternal',
    directAncestor: true,
    bio: 'Mechanical engineer and primary custodian of Pune municipal records and the Deshmukh family archive.',
    medicalHistory: 'Family history of Type 2 diabetes · Paternal',
    physicalTraits: '175 cm · Brown eyes',
    timeline: [
      { year: '1963', event: 'Born in Pune, Maharashtra', source: 'Birth Certificate', status: 'Verified' },
      { year: '1985', event: 'Graduated in Mechanical Engineering', source: 'Education record', status: 'Verified' },
      { year: '1991', event: 'Married Meera Kulkarni', source: 'Marriage Certificate', status: 'Verified' },
    ],
    documents: [
      { type: 'DOC · 1963', title: 'Pune Municipal Birth Record', detail: 'Visibility: Family Elders & Self' },
      { type: 'MEMORY · 2016', title: 'Satara Years Oral History', detail: 'Recorded with Raghavan Deshmukh' },
    ],
    parents: 'Raghavan & Savitri Deshmukh',
    spouse: 'Meera Kulkarni Deshmukh',
    children: 'Aarav & Ananya Deshmukh',
    siblings: 'Not recorded',
    connected: [
      { initials: 'RD', name: 'Raghavan Deshmukh', relation: 'Father' },
      { initials: 'MD', name: 'Meera Deshmukh', relation: 'Spouse' },
      { initials: 'AD', name: 'Aarav Deshmukh', relation: 'Son' },
      { initials: 'AN', name: 'Ananya Deshmukh', relation: 'Daughter' },
    ],
  },
  {
    id: 'meera',
    initials: 'MD',
    name: 'Meera Deshmukh',
    relation: 'Mother · Born 1966 · Pune',
    relationToYou: 'Mother · 1 Hop from You',
    dates: '21 Sep 1966 – Present',
    year: '1966',
    birthPlace: 'Pune, Maharashtra',
    location: 'Pune',
    vocation: 'Educator',
    bloodGroup: 'A+ (Self-reported)',
    completeness: 79,
    status: 'Verified',
    generation: 'G3',
    branch: 'Maternal',
    directAncestor: true,
    bio: 'Educator and oral-history contributor who has helped preserve family recipes, photographs and traditions.',
    medicalHistory: 'No conditions documented',
    physicalTraits: '162 cm · Brown eyes',
    timeline: [
      { year: '1966', event: 'Born in Pune, Maharashtra', source: 'Family Record', status: 'Verified' },
      { year: '1988', event: 'Completed teacher training', source: 'Education record', status: 'Verified' },
      { year: '1991', event: 'Married Vikram Deshmukh', source: 'Marriage Certificate', status: 'Verified' },
    ],
    documents: [
      { type: 'PHOTO · 1991', title: 'Wedding Portrait', detail: 'Shared by Meera Deshmukh' },
      { type: 'MEMORY · 2024', title: 'Family Recipes of Pune', detail: 'Visibility: Family Archive' },
    ],
    parents: 'Narayan & Lakshmi Kulkarni',
    spouse: 'Vikram Deshmukh',
    children: 'Aarav & Ananya Deshmukh',
    siblings: 'Not recorded',
    connected: [
      { initials: 'VD', name: 'Vikram Deshmukh', relation: 'Spouse' },
      { initials: 'AD', name: 'Aarav Deshmukh', relation: 'Son' },
      { initials: 'AN', name: 'Ananya Deshmukh', relation: 'Daughter' },
      { initials: 'NK', name: 'Narayan Kulkarni', relation: 'Father' },
    ],
  },
  {
    id: 'kavya',
    initials: 'KN',
    name: 'Kavya Nair',
    relation: 'Spouse · Marital · Bengaluru',
    relationToYou: 'Spouse · Connected by Marriage',
    dates: '1995 – Present',
    year: '1995',
    birthPlace: 'Kochi, Kerala',
    location: 'Bengaluru',
    vocation: 'Researcher',
    bloodGroup: 'O+ (Confirmed)',
    completeness: 64,
    status: 'Verified',
    generation: 'G4',
    branch: 'Related',
    directAncestor: false,
    bio: 'Aarav’s spouse and a contributor to the shared family archive. Personal records remain private unless she chooses to share them.',
    medicalHistory: 'Private · No shared medical details',
    physicalTraits: 'Not shared',
    timeline: [
      { year: '1995', event: 'Born in Kochi, Kerala', source: 'Self-reported', status: 'Self-reported' },
      { year: '2021', event: 'Moved to Bengaluru', source: 'Self-reported', status: 'Verified' },
      { year: '2023', event: 'Married Aarav Deshmukh', source: 'Marriage Certificate', status: 'Verified' },
    ],
    documents: [
      { type: 'DOC · 2023', title: 'Marriage Certificate', detail: 'Visibility: Private' },
      { type: 'MEMORY · 2024', title: 'Family Gathering in Pune', detail: 'Shared by Kavya Nair' },
    ],
    parents: 'Not shared',
    spouse: 'Aarav Deshmukh',
    children: 'Not recorded',
    siblings: 'Not shared',
    connected: [
      { initials: 'AD', name: 'Aarav Deshmukh', relation: 'Spouse' },
      { initials: 'VD', name: 'Vikram Deshmukh', relation: 'Father-in-law' },
      { initials: 'MD', name: 'Meera Deshmukh', relation: 'Mother-in-law' },
    ],
  },
  {
    id: 'rohan',
    initials: 'RK',
    name: 'Rohan Kulkarni',
    relation: 'Maternal Branch · 2 Hops',
    relationToYou: 'Possible Maternal Relation · 2 Hops',
    dates: '1964 – Present',
    year: '1964',
    birthPlace: 'Pune, Maharashtra',
    location: 'Pune',
    vocation: 'Not recorded',
    bloodGroup: 'Not documented',
    completeness: 38,
    status: 'Awaiting Review',
    generation: 'G2',
    branch: 'Maternal',
    directAncestor: false,
    bio: 'This possible connection is based on Pune school records. The family relationship has not yet been confirmed.',
    medicalHistory: 'Not documented',
    physicalTraits: 'Not documented',
    timeline: [
      { year: '1964', event: 'Possible birth record in Pune', source: 'Pune School Records', status: 'Awaiting Review' },
      { year: '—', event: 'Potential link to Narayan Kulkarni', source: 'Lineage inference', status: 'Inferred' },
    ],
    documents: [
      { type: 'RECORD · 1980', title: 'Pune School Register', detail: 'Awaiting source review' },
    ],
    parents: 'Awaiting review',
    spouse: 'Not recorded',
    children: 'Not recorded',
    siblings: 'Not recorded',
    connected: [
      { initials: 'NK', name: 'Narayan Kulkarni', relation: 'Possible maternal link' },
      { initials: 'MD', name: 'Meera Deshmukh', relation: 'Possible cousin' },
    ],
  },
]
