export interface VocabWord {
  id: string;
  word: string;
  definition: string;
  example: string;
  synonyms: string[];
  antonyms: string[];
}

export const VOCABULARY_LIST: VocabWord[] = [
  {
    id: "v-001",
    word: "Abstain",
    definition: "To choose not to do or have something.",
    example: "He decided to abstain from voting in the election.",
    synonyms: ["Refrain", "Forbear", "Desist"],
    antonyms: ["Indulge", "Participate"]
  },
  {
    id: "v-002",
    word: "Benevolent",
    definition: "Kind and generous.",
    example: "The benevolent billionaire donated millions to charity.",
    synonyms: ["Kind", "Generous", "Altruistic"],
    antonyms: ["Malevolent", "Miserly"]
  },
  {
    id: "v-003",
    word: "Candid",
    definition: "Truthful and straightforward; frank.",
    example: "The politician gave a candid interview about his past mistakes.",
    synonyms: ["Frank", "Honest", "Direct"],
    antonyms: ["Deceptive", "Guarded"]
  },
  {
    id: "v-004",
    word: "Diligent",
    definition: "Showing care and effort in one's work or duties.",
    example: "She is a diligent student who always completes her assignments on time.",
    synonyms: ["Hardworking", "Assiduous", "Industrious"],
    antonyms: ["Lazy", "Negligent"]
  },
  {
    id: "v-005",
    word: "Eloquent",
    definition: "Fluent or persuasive in speaking or writing.",
    example: "The speaker gave an eloquent speech that moved the audience to tears.",
    synonyms: ["Fluent", "Articulate", "Persuasive"],
    antonyms: ["Inarticulate", "Mumbled"]
  },
  {
    id: "v-006",
    word: "Frugal",
    definition: "Sparing or economical with regard to money or food.",
    example: "He led a frugal life, saving every penny he earned.",
    synonyms: ["Thrifty", "Economical", "Sparing"],
    antonyms: ["Extravagant", "Wasteful"]
  },
  {
    id: "v-007",
    word: "Gregarious",
    definition: "Fond of company; sociable.",
    example: "She is a gregarious person who loves going to parties.",
    synonyms: ["Sociable", "Outgoing", "Friendly"],
    antonyms: ["Reclusive", "Introverted"]
  },
  {
    id: "v-008",
    word: "Hinder",
    definition: "To create difficulties for someone or something, resulting in delay or obstruction.",
    example: "The heavy rain hindered our progress.",
    synonyms: ["Obstruct", "Impede", "Delay"],
    antonyms: ["Help", "Facilitate"]
  },
  {
    id: "v-009",
    word: "Impartial",
    definition: "Treating all rivals or disputants equally; fair and just.",
    example: "A judge must be impartial when hearing a case.",
    synonyms: ["Unbiased", "Fair", "Neutral"],
    antonyms: ["Biased", "Partisan"]
  },
  {
    id: "v-010",
    word: "Jubilant",
    definition: "Feeling or expressing great happiness and triumph.",
    example: "The crowd was jubilant after the team won the championship.",
    synonyms: ["Joyful", "Exultant", "Triumphant"],
    antonyms: ["Despondent", "Miserable"]
  },
  {
    id: "v-011",
    word: "Kinetic",
    definition: "Relating to or resulting from motion.",
    example: "The kinetic energy of the moving car was converted into heat.",
    synonyms: ["Active", "Moving", "Dynamic"],
    antonyms: ["Static", "Still"]
  },
  {
    id: "v-012",
    word: "Lethargic",
    definition: "Affected by lethargy; sluggish and apathetic.",
    example: "I felt lethargic after eating a large meal.",
    synonyms: ["Sluggish", "Apathetic", "Listless"],
    antonyms: ["Energetic", "Vibrant"]
  },
  {
    id: "v-013",
    word: "Meticulous",
    definition: "Showing great attention to detail; very careful and precise.",
    example: "He is meticulous about his appearance.",
    synonyms: ["Precise", "Careful", "Diligent"],
    antonyms: ["Careless", "Sloppy"]
  },
  {
    id: "v-014",
    word: "Nefarious",
    definition: "Wicked or criminal.",
    example: "The nefarious plot was foiled by the police.",
    synonyms: ["Wicked", "Evil", "Villainous"],
    antonyms: ["Good", "Admirable"]
  },
  {
    id: "v-015",
    word: "Obsolete",
    definition: "No longer produced or used; out of date.",
    example: "Typewriters are now obsolete.",
    synonyms: ["Outdated", "Antiquated", "Old-fashioned"],
    antonyms: ["Modern", "Current"]
  },
  {
    id: "v-016",
    word: "Pragmatic",
    definition: "Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.",
    example: "She took a pragmatic approach to the problem.",
    synonyms: ["Practical", "Realistic", "Sensible"],
    antonyms: ["Idealistic", "Impractical"]
  },
  {
    id: "v-017",
    word: "Quaint",
    definition: "Attractively unusual or old-fashioned.",
    example: "We stayed in a quaint little cottage in the countryside.",
    synonyms: ["Charming", "Picturesque", "Old-fashioned"],
    antonyms: ["Modern", "Ordinary"]
  },
  {
    id: "v-018",
    word: "Resilient",
    definition: "Able to withstand or recover quickly from difficult conditions.",
    example: "The community was resilient in the face of the disaster.",
    synonyms: ["Tough", "Strong", "Hardy"],
    antonyms: ["Fragile", "Vulnerable"]
  },
  {
    id: "v-019",
    word: "Scrutinize",
    definition: "Examine or inspect closely and thoroughly.",
    example: "The lawyer scrutinized the document for any errors.",
    synonyms: ["Examine", "Inspect", "Analyze"],
    antonyms: ["Ignore", "Glance"]
  },
  {
    id: "v-020",
    word: "Tenable",
    definition: "Able to be maintained or defended against attack or objection.",
    example: "His position was no longer tenable after the scandal.",
    synonyms: ["Defensible", "Justifiable", "Sound"],
    antonyms: ["Unjustifiable", "Weak"]
  }
];
