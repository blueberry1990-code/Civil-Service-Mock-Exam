import { Question } from '../types';

export const QUESTION_BANK: Question[] = [
  // General Information (25 questions)
  {
    id: "GI-001",
    question: "What is the supreme law of the Republic of the Philippines?",
    options: { A: "The Civil Code", B: "The Constitution", C: "The Penal Code", D: "The Local Government Code" },
    correctAnswer: "B",
    explanation: "The 1987 Constitution is the supreme law of the land.",
    category: "General Information"
  },
  {
    id: "GI-002",
    question: "Which of the following is NOT a fundamental power of the state?",
    options: { A: "Police Power", B: "Power of Eminent Domain", C: "Power of Taxation", D: "Power of Veto" },
    correctAnswer: "D",
    explanation: "The three fundamental powers are Police Power, Eminent Domain, and Taxation.",
    category: "General Information"
  },
  {
    id: "GI-003",
    question: "What is the term of office for a Senator in the Philippines?",
    options: { A: "3 years", B: "4 years", C: "6 years", D: "9 years" },
    correctAnswer: "C",
    explanation: "Senators are elected for a term of six years.",
    category: "General Information"
  },
  {
    id: "GI-004",
    question: "Who is the Commander-in-Chief of all armed forces of the Philippines?",
    options: { A: "The Secretary of National Defense", B: "The Chief of Staff", C: "The President", D: "The Vice President" },
    correctAnswer: "C",
    explanation: "The President is the Commander-in-Chief according to the Constitution.",
    category: "General Information"
  },
  {
    id: "GI-005",
    question: "What is the minimum age to be a President of the Philippines?",
    options: { A: "35", B: "40", C: "45", D: "50" },
    correctAnswer: "B",
    explanation: "A candidate for President must be at least 40 years old on the day of the election.",
    category: "General Information"
  },
  // ... (I will add more questions in subsequent edits to reach 100)
  // For now, I'll add a representative sample and then expand.
  // Actually, I'll try to add more now.
  {
    id: "GI-006",
    question: "Which government agency is responsible for the civil service?",
    options: { A: "COMELEC", B: "COA", C: "CSC", D: "Ombudsman" },
    correctAnswer: "C",
    explanation: "The Civil Service Commission (CSC) is the central personnel agency of the government.",
    category: "General Information"
  },
  {
    id: "GI-007",
    question: "What is the national language of the Philippines?",
    options: { A: "Tagalog", B: "English", C: "Filipino", D: "Spanish" },
    correctAnswer: "C",
    explanation: "As per the 1987 Constitution, the national language is Filipino.",
    category: "General Information"
  },
  {
    id: "GI-008",
    question: "Which of the following is a constitutional commission?",
    options: { A: "Department of Justice", B: "Commission on Audit", C: "National Economic and Development Authority", D: "Department of Finance" },
    correctAnswer: "B",
    explanation: "The three Constitutional Commissions are CSC, COMELEC, and COA.",
    category: "General Information"
  },
  {
    id: "GI-009",
    question: "What is the maximum number of consecutive terms a member of the House of Representatives can serve?",
    options: { A: "2", B: "3", C: "4", D: "Unlimited" },
    correctAnswer: "B",
    explanation: "Members of the House can serve for a maximum of three consecutive terms.",
    category: "General Information"
  },
  {
    id: "GI-010",
    question: "Who has the power to declare the existence of a state of war?",
    options: { A: "The President", B: "The Congress", C: "The Supreme Court", D: "The Secretary of National Defense" },
    correctAnswer: "B",
    explanation: "The Congress, by a two-thirds vote of both Houses in joint session, has the sole power to declare the existence of a state of war.",
    category: "General Information"
  },
  // Numerical Reasoning (25 questions)
  {
    id: "NR-001",
    question: "What is 15% of 200?",
    options: { A: "20", B: "25", C: "30", D: "35" },
    correctAnswer: "C",
    explanation: "0.15 * 200 = 30.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-002",
    question: "If a shirt costs 500 pesos and is on sale for 20% off, what is the new price?",
    options: { A: "350", B: "400", C: "450", D: "480" },
    correctAnswer: "B",
    explanation: "20% of 500 is 100. 500 - 100 = 400.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-003",
    question: "What is the next number in the sequence: 2, 4, 8, 16, ...?",
    options: { A: "24", B: "30", C: "32", D: "64" },
    correctAnswer: "C",
    explanation: "The sequence doubles each time. 16 * 2 = 32.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-004",
    question: "Solve for x: 2x + 5 = 15.",
    options: { A: "5", B: "10", C: "15", D: "20" },
    correctAnswer: "A",
    explanation: "2x = 10, so x = 5.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-005",
    question: "What is the average of 10, 20, and 30?",
    options: { A: "15", B: "20", C: "25", D: "30" },
    correctAnswer: "B",
    explanation: "(10 + 20 + 30) / 3 = 60 / 3 = 20.",
    category: "Numerical Reasoning"
  },
  // Verbal Ability (25 questions)
  {
    id: "VA-001",
    question: "Choose the synonym for 'Abundant'.",
    options: { A: "Scarce", B: "Plentiful", C: "Rare", D: "Limited" },
    correctAnswer: "B",
    explanation: "Abundant means having plenty of something.",
    category: "Verbal Ability"
  },
  {
    id: "VA-002",
    question: "Choose the antonym for 'Optimistic'.",
    options: { A: "Hopeful", B: "Cheerful", C: "Pessimistic", D: "Positive" },
    correctAnswer: "C",
    explanation: "Pessimistic is the opposite of optimistic.",
    category: "Verbal Ability"
  },
  {
    id: "VA-003",
    question: "Which word is spelled correctly?",
    options: { A: "Accomodate", B: "Acommodate", C: "Accommodate", D: "Acomodate" },
    correctAnswer: "C",
    explanation: "Accommodate has two 'c's and two 'm's.",
    category: "Verbal Ability"
  },
  {
    id: "VA-004",
    question: "Identify the figure of speech: 'The stars danced playfully in the moonlit sky.'",
    options: { A: "Simile", B: "Metaphor", C: "Personification", D: "Hyperbole" },
    correctAnswer: "C",
    explanation: "Giving human qualities to non-human things is personification.",
    category: "Verbal Ability"
  },
  {
    id: "VA-005",
    question: "What is the meaning of the idiom 'Piece of cake'?",
    options: { A: "Something delicious", B: "Something easy", C: "Something small", D: "Something expensive" },
    correctAnswer: "B",
    explanation: "A piece of cake means something is very easy to do.",
    category: "Verbal Ability"
  },
  // Philippine Constitution (25 questions)
  {
    id: "PC-001",
    question: "Which article of the 1987 Constitution contains the Bill of Rights?",
    options: { A: "Article I", B: "Article II", C: "Article III", D: "Article IV" },
    correctAnswer: "C",
    explanation: "Article III is the Bill of Rights.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-002",
    question: "What is the minimum age to be a voter in the Philippines?",
    options: { A: "15", B: "18", C: "21", D: "25" },
    correctAnswer: "B",
    explanation: "Suffrage may be exercised by all citizens of the Philippines not otherwise disqualified by law, who are at least eighteen years of age.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-003",
    question: "Which power of the state allows it to take private property for public use with just compensation?",
    options: { A: "Police Power", B: "Eminent Domain", C: "Taxation", D: "Judicial Power" },
    correctAnswer: "B",
    explanation: "Eminent Domain is the power to take private property for public use.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-004",
    question: "The legislative power shall be vested in the ______.",
    options: { A: "President", B: "Supreme Court", C: "Congress of the Philippines", D: "Cabinet" },
    correctAnswer: "C",
    explanation: "Legislative power is vested in the Congress (Senate and House of Representatives).",
    category: "Philippine Constitution"
  },
  {
    id: "PC-005",
    question: "How many Senators are there in the Philippine Senate?",
    options: { A: "12", B: "24", C: "50", D: "100" },
    correctAnswer: "B",
    explanation: "The Senate is composed of twenty-four Senators.",
    category: "Philippine Constitution"
  },
  // General Information (Continued)
  {
    id: "GI-011",
    question: "What is the official name of the Philippines?",
    options: { A: "The Philippine Islands", B: "Republic of the Philippines", C: "The Philippine Republic", D: "Maharlika" },
    correctAnswer: "B",
    explanation: "The official name is the Republic of the Philippines.",
    category: "General Information"
  },
  {
    id: "GI-012",
    question: "Which branch of government interprets the laws?",
    options: { A: "Legislative", B: "Executive", C: "Judicial", D: "Administrative" },
    correctAnswer: "C",
    explanation: "The Judicial branch interprets laws and settles legal disputes.",
    category: "General Information"
  },
  {
    id: "GI-013",
    question: "Who is the current Vice President of the Philippines (as of 2024)?",
    options: { A: "Leni Robredo", B: "Sara Duterte", C: "Bongbong Marcos", D: "Alan Peter Cayetano" },
    correctAnswer: "B",
    explanation: "Sara Duterte is the Vice President elected in 2022.",
    category: "General Information"
  },
  {
    id: "GI-014",
    question: "What is the national flower of the Philippines?",
    options: { A: "Rose", B: "Sampaguita", C: "Gumamela", D: "Orchid" },
    correctAnswer: "B",
    explanation: "Sampaguita is the national flower.",
    category: "General Information"
  },
  {
    id: "GI-015",
    question: "Which of the following is a duty of every citizen?",
    options: { A: "To travel abroad", B: "To pay taxes", C: "To own a business", D: "To buy a car" },
    correctAnswer: "B",
    explanation: "Paying taxes is a fundamental duty of citizens to support the government.",
    category: "General Information"
  },
  // Numerical Reasoning (Continued)
  {
    id: "NR-006",
    question: "What is the square root of 144?",
    options: { A: "10", B: "11", C: "12", D: "14" },
    correctAnswer: "C",
    explanation: "12 * 12 = 144.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-007",
    question: "If a car travels 60 km in 1 hour, how far will it travel in 2.5 hours at the same speed?",
    options: { A: "120 km", B: "140 km", C: "150 km", D: "160 km" },
    correctAnswer: "C",
    explanation: "60 * 2.5 = 150.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-008",
    question: "What is 1/2 + 1/4?",
    options: { A: "1/6", B: "2/6", C: "3/4", D: "1/8" },
    correctAnswer: "C",
    explanation: "2/4 + 1/4 = 3/4.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-009",
    question: "A box contains 5 red balls and 3 blue balls. What is the probability of picking a red ball?",
    options: { A: "3/8", B: "5/8", C: "5/3", D: "1/2" },
    correctAnswer: "B",
    explanation: "Total balls = 8. Red balls = 5. Probability = 5/8.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-010",
    question: "What is the value of 3^3?",
    options: { A: "9", B: "18", C: "27", D: "81" },
    correctAnswer: "C",
    explanation: "3 * 3 * 3 = 27.",
    category: "Numerical Reasoning"
  },
  // Verbal Ability (Continued)
  {
    id: "VA-006",
    question: "Choose the word that best completes the sentence: 'She was so ______ that she finished the task in record time.'",
    options: { A: "Lazy", B: "Efficient", C: "Slow", D: "Careless" },
    correctAnswer: "B",
    explanation: "Efficient means achieving maximum productivity with minimum wasted effort.",
    category: "Verbal Ability"
  },
  {
    id: "VA-007",
    question: "What is the meaning of 'Incredible'?",
    options: { A: "Unbelievable", B: "Ordinary", C: "Boring", D: "Simple" },
    correctAnswer: "A",
    explanation: "Incredible means difficult to believe; extraordinary.",
    category: "Verbal Ability"
  },
  {
    id: "VA-008",
    question: "Which of these is a noun?",
    options: { A: "Run", B: "Beautiful", C: "Happiness", D: "Quickly" },
    correctAnswer: "C",
    explanation: "Happiness is an abstract noun.",
    category: "Verbal Ability"
  },
  {
    id: "VA-009",
    question: "What is the plural of 'Child'?",
    options: { A: "Childs", B: "Children", C: "Childrens", D: "Childes" },
    correctAnswer: "B",
    explanation: "Children is the irregular plural of child.",
    category: "Verbal Ability"
  },
  {
    id: "VA-010",
    question: "Identify the subject in the sentence: 'The quick brown fox jumps over the lazy dog.'",
    options: { A: "The dog", B: "The fox", C: "Jumps", D: "Lazy" },
    correctAnswer: "B",
    explanation: "The fox is the one performing the action.",
    category: "Verbal Ability"
  },
  // Philippine Constitution (Continued)
  {
    id: "PC-006",
    question: "What is the term of office for the President of the Philippines?",
    options: { A: "4 years", B: "6 years", C: "3 years", D: "9 years" },
    correctAnswer: "B",
    explanation: "The President serves a single six-year term without re-election.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-007",
    question: "Which body has the power to impeach the President?",
    options: { A: "Supreme Court", B: "Senate", C: "House of Representatives", D: "Ombudsman" },
    correctAnswer: "C",
    explanation: "The House of Representatives has the exclusive power to initiate all cases of impeachment.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-008",
    question: "Who presides over the impeachment trial of the President?",
    options: { A: "The Vice President", B: "The Speaker of the House", C: "The Chief Justice of the Supreme Court", D: "The Senate President" },
    correctAnswer: "C",
    explanation: "When the President is on trial, the Chief Justice of the Supreme Court shall preside.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-009",
    question: "What is the minimum age to be a Senator?",
    options: { A: "25", B: "30", C: "35", D: "40" },
    correctAnswer: "C",
    explanation: "A Senator must be at least 35 years of age on the day of the election.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-010",
    question: "The right of the people to be secure in their persons, houses, papers, and effects against unreasonable searches and seizures is part of ______.",
    options: { A: "Right to Information", B: "Right to Privacy", C: "Bill of Rights", D: "Social Justice" },
    correctAnswer: "C",
    explanation: "This is Section 2 of the Bill of Rights (Article III).",
    category: "Philippine Constitution"
  },
  // Adding more to reach 50...
  {
    id: "GI-016",
    question: "What is the capital of the Philippines?",
    options: { A: "Quezon City", B: "Manila", C: "Cebu", D: "Davao" },
    correctAnswer: "B",
    explanation: "Manila is the capital city.",
    category: "General Information"
  },
  {
    id: "GI-017",
    question: "Which month is the national nutrition month in the Philippines?",
    options: { A: "June", B: "July", C: "August", D: "September" },
    correctAnswer: "B",
    explanation: "July is Nutrition Month.",
    category: "General Information"
  },
  {
    id: "GI-018",
    question: "What is the smallest province in the Philippines in terms of land area?",
    options: { A: "Batanes", B: "Camiguin", C: "Siquijor", D: "Guimaras" },
    correctAnswer: "A",
    explanation: "Batanes is the smallest province.",
    category: "General Information"
  },
  {
    id: "GI-019",
    question: "Who is the national hero of the Philippines?",
    options: { A: "Andres Bonifacio", B: "Jose Rizal", C: "Apolinario Mabini", D: "Emilio Aguinaldo" },
    correctAnswer: "B",
    explanation: "Dr. Jose Rizal is the national hero.",
    category: "General Information"
  },
  {
    id: "GI-020",
    question: "What is the currency of the Philippines?",
    options: { A: "Dollar", B: "Peso", C: "Yen", D: "Euro" },
    correctAnswer: "B",
    explanation: "The Philippine Peso is the official currency.",
    category: "General Information"
  },
  // General Information (Continued to 25)
  {
    id: "GI-021",
    question: "Which of the following is the national bird of the Philippines?",
    options: { A: "Maya", B: "Philippine Eagle", C: "Parrot", D: "Crow" },
    correctAnswer: "B",
    explanation: "The Philippine Eagle is the national bird.",
    category: "General Information"
  },
  {
    id: "GI-022",
    question: "What is the largest island in the Philippines?",
    options: { A: "Mindanao", B: "Visayas", C: "Luzon", D: "Palawan" },
    correctAnswer: "C",
    explanation: "Luzon is the largest and most populous island.",
    category: "General Information"
  },
  {
    id: "GI-023",
    question: "Who was the first President of the Philippines?",
    options: { A: "Manuel L. Quezon", B: "Emilio Aguinaldo", C: "Jose P. Laurel", D: "Sergio Osmeña" },
    correctAnswer: "B",
    explanation: "Emilio Aguinaldo was the first president of the first republic.",
    category: "General Information"
  },
  {
    id: "GI-024",
    question: "What is the national tree of the Philippines?",
    options: { A: "Narra", B: "Molave", C: "Acacia", D: "Pine" },
    correctAnswer: "A",
    explanation: "Narra is the national tree.",
    category: "General Information"
  },
  {
    id: "GI-025",
    question: "Which of the following is the longest river in the Philippines?",
    options: { A: "Pasig River", B: "Cagayan River", C: "Agusan River", D: "Pampanga River" },
    correctAnswer: "B",
    explanation: "The Cagayan River is the longest river in the Philippines.",
    category: "General Information"
  },
  // Numerical Reasoning (Continued to 25)
  {
    id: "NR-011",
    question: "What is the area of a rectangle with length 10m and width 5m?",
    options: { A: "15 sqm", B: "30 sqm", C: "50 sqm", D: "100 sqm" },
    correctAnswer: "C",
    explanation: "Area = length * width = 10 * 5 = 50.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-012",
    question: "If 3x = 27, what is x?",
    options: { A: "3", B: "6", C: "9", D: "12" },
    correctAnswer: "C",
    explanation: "x = 27 / 3 = 9.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-013",
    question: "What is the perimeter of a square with side length 4cm?",
    options: { A: "8 cm", B: "12 cm", C: "16 cm", D: "20 cm" },
    correctAnswer: "C",
    explanation: "Perimeter = 4 * side = 4 * 4 = 16.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-014",
    question: "What is 25% of 80?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "C",
    explanation: "0.25 * 80 = 20.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-015",
    question: "If you buy 3 apples for 45 pesos, how much do 5 apples cost?",
    options: { A: "60 pesos", B: "75 pesos", C: "90 pesos", D: "100 pesos" },
    correctAnswer: "B",
    explanation: "One apple costs 15 pesos. 5 * 15 = 75.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-016",
    question: "What is the value of (10 + 5) * 2?",
    options: { A: "20", B: "25", C: "30", D: "35" },
    correctAnswer: "C",
    explanation: "15 * 2 = 30.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-017",
    question: "What is the next number in the sequence: 1, 3, 5, 7, ...?",
    options: { A: "8", B: "9", C: "10", D: "11" },
    correctAnswer: "B",
    explanation: "The sequence increases by 2 each time.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-018",
    question: "If a train travels at 80 km/h, how long will it take to travel 240 km?",
    options: { A: "2 hours", B: "3 hours", C: "4 hours", D: "5 hours" },
    correctAnswer: "B",
    explanation: "Time = distance / speed = 240 / 80 = 3.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-019",
    question: "What is the sum of the first 5 positive integers?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "B",
    explanation: "1 + 2 + 3 + 4 + 5 = 15.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-020",
    question: "What is 100 divided by 4?",
    options: { A: "20", B: "25", C: "30", D: "40" },
    correctAnswer: "B",
    explanation: "100 / 4 = 25.",
    category: "Numerical Reasoning"
  },
  // Verbal Ability (Continued to 25)
  {
    id: "VA-011",
    question: "Choose the correct preposition: 'The book is ______ the table.'",
    options: { A: "In", B: "On", C: "At", D: "By" },
    correctAnswer: "B",
    explanation: "We use 'on' for surfaces.",
    category: "Verbal Ability"
  },
  {
    id: "VA-012",
    question: "What is the synonym of 'Courageous'?",
    options: { A: "Fearful", B: "Brave", C: "Weak", D: "Timid" },
    correctAnswer: "B",
    explanation: "Brave is a synonym for courageous.",
    category: "Verbal Ability"
  },
  {
    id: "VA-013",
    question: "What is the antonym of 'Ancient'?",
    options: { A: "Old", B: "Modern", C: "Historic", D: "Antique" },
    correctAnswer: "B",
    explanation: "Modern is the opposite of ancient.",
    category: "Verbal Ability"
  },
  {
    id: "VA-014",
    question: "Which sentence is grammatically correct?",
    options: { A: "They is going to the park.", B: "They are going to the park.", C: "They am going to the park.", D: "They be going to the park." },
    correctAnswer: "B",
    explanation: "'They' takes the plural verb 'are'.",
    category: "Verbal Ability"
  },
  {
    id: "VA-015",
    question: "What does the prefix 'un-' mean in 'unhappy'?",
    options: { A: "Very", B: "Again", C: "Not", D: "Before" },
    correctAnswer: "C",
    explanation: "The prefix 'un-' means not.",
    category: "Verbal Ability"
  },
  {
    id: "VA-016",
    question: "Choose the correct word: 'I ______ my homework yesterday.'",
    options: { A: "Do", B: "Does", C: "Did", D: "Done" },
    correctAnswer: "C",
    explanation: "Past tense of 'do' is 'did'.",
    category: "Verbal Ability"
  },
  {
    id: "VA-017",
    question: "What is the meaning of 'Diligent'?",
    options: { A: "Lazy", B: "Hardworking", C: "Careless", D: "Fast" },
    correctAnswer: "B",
    explanation: "Diligent means showing care and effort in one's work.",
    category: "Verbal Ability"
  },
  {
    id: "VA-018",
    question: "Which of these is a verb?",
    options: { A: "Apple", B: "Run", C: "Happy", D: "Slowly" },
    correctAnswer: "B",
    explanation: "Run is an action word (verb).",
    category: "Verbal Ability"
  },
  {
    id: "VA-019",
    question: "What is the plural of 'Mouse'?",
    options: { A: "Mouses", B: "Mice", C: "Mices", D: "Mousees" },
    correctAnswer: "B",
    explanation: "Mice is the irregular plural of mouse.",
    category: "Verbal Ability"
  },
  {
    id: "VA-017",
    question: "Identify the adjective in the sentence: 'The blue sky is beautiful.'",
    options: { A: "Sky", B: "Blue", C: "Is", D: "The" },
    correctAnswer: "B",
    explanation: "Blue describes the noun sky.",
    category: "Verbal Ability"
  },
  // Philippine Constitution (Continued to 25)
  {
    id: "PC-011",
    question: "Who is the head of the Executive branch?",
    options: { A: "The Chief Justice", B: "The Senate President", C: "The President", D: "The Speaker of the House" },
    correctAnswer: "C",
    explanation: "The President is the head of the Executive branch.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-012",
    question: "What is the minimum age to be a member of the House of Representatives?",
    options: { A: "21", B: "25", C: "30", D: "35" },
    correctAnswer: "B",
    explanation: "A member of the House must be at least 25 years old.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-013",
    question: "Which body has the power of the purse?",
    options: { A: "The President", B: "The Congress", C: "The Supreme Court", D: "The Central Bank" },
    correctAnswer: "B",
    explanation: "The Congress has the power to authorize the spending of public funds.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-014",
    question: "The Supreme Court is composed of a Chief Justice and how many Associate Justices?",
    options: { A: "10", B: "12", C: "14", D: "15" },
    correctAnswer: "C",
    explanation: "The Supreme Court is composed of a Chief Justice and fourteen Associate Justices.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-015",
    question: "What is the term of office for a member of the House of Representatives?",
    options: { A: "3 years", B: "4 years", C: "6 years", D: "Unlimited" },
    correctAnswer: "A",
    explanation: "Members of the House are elected for a term of three years.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-016",
    question: "Which article of the Constitution deals with the Executive Department?",
    options: { A: "Article VI", B: "Article VII", C: "Article VIII", D: "Article IX" },
    correctAnswer: "B",
    explanation: "Article VII is about the Executive Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-017",
    question: "Which article of the Constitution deals with the Legislative Department?",
    options: { A: "Article VI", B: "Article VII", C: "Article VIII", D: "Article IX" },
    correctAnswer: "A",
    explanation: "Article VI is about the Legislative Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-018",
    question: "Which article of the Constitution deals with the Judicial Department?",
    options: { A: "Article VI", B: "Article VII", C: "Article VIII", D: "Article IX" },
    correctAnswer: "C",
    explanation: "Article VIII is about the Judicial Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-019",
    question: "Who appoints the Justices of the Supreme Court?",
    options: { A: "The Congress", B: "The President", C: "The Judicial and Bar Council", D: "The People" },
    correctAnswer: "B",
    explanation: "The President appoints the Justices from a list of nominees prepared by the JBC.",
    category: "Philippine Constitution"
  },
  {
    id: "GI-026",
    question: "What is the national motto of the Philippines?",
    options: { A: "Maka-Diyos, Maka-Tao, Makakalikasan at Makabansa", B: "Isang Bansa, Isang Diwa", C: "Bayang Magiliw", D: "Pilipinas Kong Mahal" },
    correctAnswer: "A",
    explanation: "This is the official national motto as per RA 8491.",
    category: "General Information"
  },
  {
    id: "GI-027",
    question: "What is the largest province in the Philippines in terms of land area?",
    options: { A: "Palawan", B: "Isabela", C: "Agusan del Sur", D: "Bukidnon" },
    correctAnswer: "A",
    explanation: "Palawan is the largest province by land area.",
    category: "General Information"
  },
  {
    id: "GI-028",
    question: "Who is known as the 'Sublime Paralytic'?",
    options: { A: "Jose Rizal", B: "Andres Bonifacio", C: "Apolinario Mabini", D: "Antonio Luna" },
    correctAnswer: "C",
    explanation: "Apolinario Mabini is known as the Sublime Paralytic.",
    category: "General Information"
  },
  {
    id: "GI-029",
    question: "What is the national leaf of the Philippines?",
    options: { A: "Banana", B: "Anahaw", C: "Coconut", D: "Mango" },
    correctAnswer: "B",
    explanation: "Anahaw is the national leaf.",
    category: "General Information"
  },
  {
    id: "GI-030",
    question: "Which city is known as the 'Summer Capital of the Philippines'?",
    options: { A: "Tagaytay", B: "Baguio", C: "Davao", D: "Cebu" },
    correctAnswer: "B",
    explanation: "Baguio City is the Summer Capital.",
    category: "General Information"
  },
  {
    id: "GI-031",
    question: "What is the national fish of the Philippines?",
    options: { A: "Bangus", B: "Lapu-lapu", C: "Tilapia", D: "Galunggong" },
    correctAnswer: "A",
    explanation: "Bangus (Milkfish) is the national fish.",
    category: "General Information"
  },
  {
    id: "NR-021",
    question: "What is the value of 1/2 of 1/4?",
    options: { A: "1/2", B: "1/4", C: "1/8", D: "1/16" },
    correctAnswer: "C",
    explanation: "1/2 * 1/4 = 1/8.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-022",
    question: "If a shirt costs 200 pesos and you buy 3, how much change will you get from a 1000 peso bill?",
    options: { A: "200", B: "400", C: "600", D: "800" },
    correctAnswer: "B",
    explanation: "Cost = 3 * 200 = 600. Change = 1000 - 600 = 400.",
    category: "Numerical Reasoning"
  },
  {
    id: "VA-018",
    question: "What is the synonym of 'Fragile'?",
    options: { A: "Strong", B: "Delicate", C: "Heavy", D: "Hard" },
    correctAnswer: "B",
    explanation: "Delicate is a synonym for fragile.",
    category: "Verbal Ability"
  },
  {
    id: "VA-019",
    question: "What is the antonym of 'Generous'?",
    options: { A: "Kind", B: "Selfish", C: "Giving", D: "Helpful" },
    correctAnswer: "B",
    explanation: "Selfish is the opposite of generous.",
    category: "Verbal Ability"
  },
  {
    id: "VA-020",
    question: "Which of these is a pronoun?",
    options: { A: "He", B: "Run", C: "Happy", D: "Quickly" },
    correctAnswer: "A",
    explanation: "He is a personal pronoun.",
    category: "Verbal Ability"
  },
  {
    id: "VA-021",
    question: "What is the meaning of 'Vast'?",
    options: { A: "Small", B: "Huge", C: "Narrow", D: "Tiny" },
    correctAnswer: "B",
    explanation: "Vast means very large or huge.",
    category: "Verbal Ability"
  },
  {
    id: "GI-032",
    question: "Who is the 'Father of the Philippine National Language'?",
    options: { A: "Jose Rizal", B: "Manuel L. Quezon", C: "Francisco Balagtas", D: "Lope K. Santos" },
    correctAnswer: "B",
    explanation: "Manuel L. Quezon is known as the Father of the National Language.",
    category: "General Information"
  },
  {
    id: "GI-033",
    question: "What is the national sport of the Philippines?",
    options: { A: "Basketball", B: "Arnis", C: "Boxing", D: "Billiards" },
    correctAnswer: "B",
    explanation: "Arnis is the national sport as per RA 9850.",
    category: "General Information"
  },
  {
    id: "GI-034",
    question: "Which of the following is the national gem of the Philippines?",
    options: { A: "Diamond", B: "South Sea Pearl", C: "Ruby", D: "Emerald" },
    correctAnswer: "B",
    explanation: "The South Sea Pearl is the national gem.",
    category: "General Information"
  },
  {
    id: "GI-035",
    question: "What is the national fruit of the Philippines?",
    options: { A: "Banana", B: "Mango", C: "Pineapple", D: "Durian" },
    correctAnswer: "B",
    explanation: "Mango is the national fruit.",
    category: "General Information"
  },
  {
    id: "GI-037",
    question: "What is the national leaf of the Philippines?",
    options: { A: "Banana", B: "Anahaw", C: "Coconut", D: "Mango" },
    correctAnswer: "B",
    explanation: "Anahaw is the national leaf.",
    category: "General Information"
  },
  {
    id: "GI-038",
    question: "Which city is known as the 'City of Smiles'?",
    options: { A: "Cebu", B: "Bacolod", C: "Iloilo", D: "Davao" },
    correctAnswer: "B",
    explanation: "Bacolod is known as the City of Smiles.",
    category: "General Information"
  },
  {
    id: "GI-039",
    question: "What is the national animal of the Philippines?",
    options: { A: "Carabao", B: "Tarsier", C: "Philippine Eagle", D: "Mouse Deer" },
    correctAnswer: "A",
    explanation: "The Carabao is the national animal.",
    category: "General Information"
  },
  {
    id: "GI-040",
    question: "Which of the following is the oldest city in the Philippines?",
    options: { A: "Manila", B: "Cebu City", C: "Vigan", D: "Zamboanga" },
    correctAnswer: "B",
    explanation: "Cebu City is the oldest city in the Philippines.",
    category: "General Information"
  },
  {
    id: "GI-041",
    question: "What is the national house of the Philippines?",
    options: { A: "Bahay na Bato", B: "Bahay Kubo", C: "Mansion", D: "Apartment" },
    correctAnswer: "B",
    explanation: "Bahay Kubo is the national house.",
    category: "General Information"
  },
  {
    id: "GI-042",
    question: "Which Philippine volcano is known for its perfect cone shape?",
    options: { A: "Taal", B: "Mayon", C: "Pinatubo", D: "Kanlaon" },
    correctAnswer: "B",
    explanation: "Mayon Volcano is famous for its perfect cone.",
    category: "General Information"
  },
  {
    id: "GI-043",
    question: "What is the national dance of the Philippines?",
    options: { A: "Pandanggo sa Ilaw", B: "Tinikling", C: "Cariñosa", D: "Singkil" },
    correctAnswer: "C",
    explanation: "Cariñosa is the national dance as per some traditions, though Tinikling is also very popular.",
    category: "General Information"
  },
  {
    id: "GI-044",
    question: "Which of the following is the largest lake in the Philippines?",
    options: { A: "Taal Lake", B: "Laguna de Bay", C: "Lake Lanao", D: "Lake Sebu" },
    correctAnswer: "B",
    explanation: "Laguna de Bay is the largest lake.",
    category: "General Information"
  },
  {
    id: "GI-045",
    question: "Who is the 'Great Plebeian'?",
    options: { A: "Jose Rizal", B: "Andres Bonifacio", C: "Emilio Aguinaldo", D: "Marcelo H. del Pilar" },
    correctAnswer: "B",
    explanation: "Andres Bonifacio is known as the Great Plebeian.",
    category: "General Information"
  },
  {
    id: "GI-046",
    question: "What is the national costume for men in the Philippines?",
    options: { A: "Baro't Saya", B: "Barong Tagalog", C: "Americana", D: "Camisa de Chino" },
    correctAnswer: "B",
    explanation: "Barong Tagalog is the national costume for men.",
    category: "General Information"
  },
  {
    id: "GI-047",
    question: "What is the national costume for women in the Philippines?",
    options: { A: "Baro't Saya", B: "Barong Tagalog", C: "Terno", D: "Kimona" },
    correctAnswer: "A",
    explanation: "Baro't Saya is the national costume for women.",
    category: "General Information"
  },
  {
    id: "GI-048",
    question: "Which of the following is the highest mountain in the Philippines?",
    options: { A: "Mount Pulag", B: "Mount Apo", C: "Mount Mayon", D: "Mount Dulang-dulang" },
    correctAnswer: "B",
    explanation: "Mount Apo is the highest peak.",
    category: "General Information"
  },
  {
    id: "GI-049",
    question: "What is the national anthem of the Philippines?",
    options: { A: "Bayang Magiliw", B: "Lupang Hinirang", C: "Pilipinas Kong Mahal", D: "Perlas ng Silangan" },
    correctAnswer: "B",
    explanation: "Lupang Hinirang is the official title of the national anthem.",
    category: "General Information"
  },
  {
    id: "GI-050",
    question: "Which of the following is the national hero of the Philippines?",
    options: { A: "Andres Bonifacio", B: "Jose Rizal", C: "Apolinario Mabini", D: "Emilio Aguinaldo" },
    correctAnswer: "B",
    explanation: "Dr. Jose Rizal is the national hero.",
    category: "General Information"
  },
  {
    id: "NR-023",
    question: "What is the value of 5! (5 factorial)?",
    options: { A: "20", B: "60", C: "120", D: "240" },
    correctAnswer: "C",
    explanation: "5 * 4 * 3 * 2 * 1 = 120.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-024",
    question: "If a circle has a radius of 7, what is its approximate area? (Use pi = 3.14)",
    options: { A: "43.96", B: "153.86", C: "196.00", D: "49.00" },
    correctAnswer: "B",
    explanation: "Area = pi * r^2 = 3.14 * 49 = 153.86.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-025",
    question: "Solve for y: 4y - 8 = 12.",
    options: { A: "3", B: "4", C: "5", D: "6" },
    correctAnswer: "C",
    explanation: "4y = 20, so y = 5.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-026",
    question: "What is the sum of 1/3 and 1/6?",
    options: { A: "1/9", B: "2/9", C: "1/2", D: "1/4" },
    correctAnswer: "C",
    explanation: "2/6 + 1/6 = 3/6 = 1/2.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-027",
    question: "If 10 workers can finish a job in 5 days, how many days will it take 2 workers to finish the same job?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "D",
    explanation: "Total work = 10 * 5 = 50 worker-days. 50 / 2 = 25 days.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-028",
    question: "What is the LCM of 4 and 6?",
    options: { A: "2", B: "12", C: "24", D: "48" },
    correctAnswer: "B",
    explanation: "Multiples of 4: 4, 8, 12... Multiples of 6: 6, 12... LCM is 12.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-029",
    question: "What is the GCF of 12 and 18?",
    options: { A: "2", B: "3", C: "6", D: "12" },
    correctAnswer: "C",
    explanation: "Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. GCF is 6.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-031",
    question: "What is the next number in the sequence: 1, 4, 9, 16, ...?",
    options: { A: "20", B: "24", C: "25", D: "30" },
    correctAnswer: "C",
    explanation: "The sequence is squares of integers: 1^2, 2^2, 3^2, 4^2, 5^2 = 25.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-032",
    question: "If a bag contains 3 red marbles and 7 blue marbles, what is the ratio of red to blue marbles?",
    options: { A: "3:7", B: "7:3", C: "3:10", D: "7:10" },
    correctAnswer: "A",
    explanation: "The ratio is 3 red to 7 blue.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-033",
    question: "What is the value of 2^5?",
    options: { A: "10", B: "16", C: "32", D: "64" },
    correctAnswer: "C",
    explanation: "2 * 2 * 2 * 2 * 2 = 32.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-034",
    question: "If a person earns 15,000 pesos a month and saves 10%, how much is saved in a year?",
    options: { A: "1,500", B: "15,000", C: "18,000", D: "20,000" },
    correctAnswer: "C",
    explanation: "Monthly savings = 1,500. Yearly savings = 1,500 * 12 = 18,000.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-035",
    question: "What is the sum of the interior angles of a triangle?",
    options: { A: "90 degrees", B: "180 degrees", C: "270 degrees", D: "360 degrees" },
    correctAnswer: "B",
    explanation: "The sum of angles in any triangle is 180 degrees.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-036",
    question: "What is 1/3 of 90?",
    options: { A: "20", B: "30", C: "40", D: "45" },
    correctAnswer: "B",
    explanation: "90 / 3 = 30.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-037",
    question: "If x + 10 = 2x - 5, what is x?",
    options: { A: "5", B: "10", C: "15", D: "20" },
    correctAnswer: "C",
    explanation: "Subtract x from both sides: 10 = x - 5. Add 5 to both sides: 15 = x.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-038",
    question: "What is the volume of a cube with side length 3cm?",
    options: { A: "9 cu cm", B: "18 cu cm", C: "27 cu cm", D: "36 cu cm" },
    correctAnswer: "C",
    explanation: "Volume = side^3 = 3 * 3 * 3 = 27.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-039",
    question: "What is 20% of 20% of 100?",
    options: { A: "4", B: "20", C: "40", D: "80" },
    correctAnswer: "A",
    explanation: "20% of 100 is 20. 20% of 20 is 4.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-040",
    question: "If a clock shows 3:00, what is the angle between the hour and minute hands?",
    options: { A: "45 degrees", B: "60 degrees", C: "90 degrees", D: "120 degrees" },
    correctAnswer: "C",
    explanation: "At 3:00, the hands are at right angles.",
    category: "Numerical Reasoning"
  },
  {
    id: "VA-022",
    question: "Choose the word that is spelled correctly.",
    options: { A: "Occurence", B: "Occurrence", C: "Ocurence", D: "Occurrance" },
    correctAnswer: "B",
    explanation: "Occurrence has two 'c's and two 'r's.",
    category: "Verbal Ability"
  },
  {
    id: "VA-023",
    question: "What is the synonym of 'Meticulous'?",
    options: { A: "Careless", B: "Detailed", C: "Fast", D: "Messy" },
    correctAnswer: "B",
    explanation: "Meticulous means showing great attention to detail.",
    category: "Verbal Ability"
  },
  {
    id: "VA-024",
    question: "What is the antonym of 'Arrogant'?",
    options: { A: "Proud", B: "Humble", C: "Confident", D: "Bold" },
    correctAnswer: "B",
    explanation: "Humble is the opposite of arrogant.",
    category: "Verbal Ability"
  },
  {
    id: "VA-025",
    question: "Identify the conjunction in the sentence: 'I wanted to go, but it was raining.'",
    options: { A: "Wanted", B: "Go", C: "But", D: "Raining" },
    correctAnswer: "C",
    explanation: "'But' is a coordinating conjunction.",
    category: "Verbal Ability"
  },
  {
    id: "VA-026",
    question: "What is the meaning of the idiom 'Under the weather'?",
    options: { A: "In the rain", B: "Feeling sick", C: "Happy", D: "Busy" },
    correctAnswer: "B",
    explanation: "Under the weather means feeling slightly unwell.",
    category: "Verbal Ability"
  },
  {
    id: "VA-027",
    question: "Choose the correct verb form: 'He ______ to the gym every day.'",
    options: { A: "Go", B: "Goes", C: "Going", D: "Gone" },
    correctAnswer: "B",
    explanation: "Third-person singular takes 'goes'.",
    category: "Verbal Ability"
  },
  {
    id: "VA-028",
    question: "What is the plural of 'Criterion'?",
    options: { A: "Criterions", B: "Criteria", C: "Criterias", D: "Criterium" },
    correctAnswer: "B",
    explanation: "Criteria is the plural of criterion.",
    category: "Verbal Ability"
  },
  {
    id: "VA-029",
    question: "Identify the adverb in the sentence: 'He ran quickly to the store.'",
    options: { A: "He", B: "Ran", C: "Quickly", D: "Store" },
    correctAnswer: "C",
    explanation: "Quickly describes how he ran.",
    category: "Verbal Ability"
  },
  {
    id: "NR-041",
    question: "What is the probability of rolling a 6 on a fair six-sided die?",
    options: { A: "1/2", B: "1/3", C: "1/6", D: "1/12" },
    correctAnswer: "C",
    explanation: "There is one 6 out of six possible outcomes.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-042",
    question: "If a shirt costs 400 pesos after a 20% discount, what was the original price?",
    options: { A: "480", B: "500", C: "520", D: "600" },
    correctAnswer: "B",
    explanation: "80% of original = 400. Original = 400 / 0.8 = 500.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-043",
    question: "What is the value of 0.5 * 0.5?",
    options: { A: "0.1", B: "0.25", C: "0.5", D: "1.0" },
    correctAnswer: "B",
    explanation: "0.5 * 0.5 = 0.25.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-044",
    question: "If 3x + 5 = 20, what is x?",
    options: { A: "3", B: "4", C: "5", D: "6" },
    correctAnswer: "C",
    explanation: "3x = 15, so x = 5.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-045",
    question: "What is the average of 5, 10, 15, 20, 25?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "B",
    explanation: "(5+10+15+20+25) / 5 = 75 / 5 = 15.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-046",
    question: "What is the area of a triangle with base 10cm and height 8cm?",
    options: { A: "40 sq cm", B: "80 sq cm", C: "100 sq cm", D: "120 sq cm" },
    correctAnswer: "A",
    explanation: "Area = 0.5 * base * height = 0.5 * 10 * 8 = 40.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-047",
    question: "What is the next number in the sequence: 100, 90, 80, 70, ...?",
    options: { A: "50", B: "60", C: "65", D: "75" },
    correctAnswer: "B",
    explanation: "The sequence decreases by 10 each time.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-048",
    question: "If a car travels 120 km in 2 hours, what is its average speed?",
    options: { A: "50 km/h", B: "60 km/h", C: "70 km/h", D: "80 km/h" },
    correctAnswer: "B",
    explanation: "Speed = distance / time = 120 / 2 = 60.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-049",
    question: "What is the value of 10^0?",
    options: { A: "0", B: "1", C: "10", D: "100" },
    correctAnswer: "B",
    explanation: "Any non-zero number raised to the power of 0 is 1.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-050",
    question: "What is the sum of the first 10 positive integers?",
    options: { A: "45", B: "50", C: "55", D: "60" },
    correctAnswer: "C",
    explanation: "Sum = (n * (n + 1)) / 2 = (10 * 11) / 2 = 55.",
    category: "Numerical Reasoning"
  },
  {
    id: "VA-031",
    question: "Choose the word that best completes the sentence: 'The ______ of the mountain was covered in snow.'",
    options: { A: "Base", B: "Peak", C: "Side", D: "Valley" },
    correctAnswer: "B",
    explanation: "The peak (top) of a mountain is most likely to be covered in snow.",
    category: "Verbal Ability"
  },
  {
    id: "VA-032",
    question: "What is the synonym of 'Resilient'?",
    options: { A: "Weak", B: "Flexible", C: "Tough", D: "Fragile" },
    correctAnswer: "C",
    explanation: "Resilient means able to withstand or recover quickly from difficult conditions.",
    category: "Verbal Ability"
  },
  {
    id: "VA-033",
    question: "What is the antonym of 'Vague'?",
    options: { A: "Unclear", B: "Clear", C: "Fuzzy", D: "Dim" },
    correctAnswer: "B",
    explanation: "Clear is the opposite of vague.",
    category: "Verbal Ability"
  },
  {
    id: "VA-034",
    question: "Identify the interjection in the sentence: 'Wow! That was an amazing performance.'",
    options: { A: "Wow", B: "That", C: "Amazing", D: "Performance" },
    correctAnswer: "A",
    explanation: "'Wow' is an interjection expressing surprise or admiration.",
    category: "Verbal Ability"
  },
  {
    id: "VA-035",
    question: "What is the meaning of the idiom 'Bite the bullet'?",
    options: { A: "To eat something hard", B: "To face a difficult situation with courage", C: "To be angry", D: "To be fast" },
    correctAnswer: "B",
    explanation: "Bite the bullet means to endure a painful or otherwise unpleasant situation that is seen as unavoidable.",
    category: "Verbal Ability"
  },
  {
    id: "VA-036",
    question: "Choose the correct pronoun: 'Each of the students ______ their own book.'",
    options: { A: "Has", B: "Have", C: "Having", D: "Had" },
    correctAnswer: "A",
    explanation: "'Each' is singular and takes the singular verb 'has'.",
    category: "Verbal Ability"
  },
  {
    id: "VA-037",
    question: "What is the plural of 'Phenomenon'?",
    options: { A: "Phenomenons", B: "Phenomena", C: "Phenomenas", D: "Phenomeni" },
    correctAnswer: "B",
    explanation: "Phenomena is the plural of phenomenon.",
    category: "Verbal Ability"
  },
  {
    id: "VA-038",
    question: "Identify the preposition in the sentence: 'The cat jumped over the fence.'",
    options: { A: "The", B: "Cat", C: "Jumped", D: "Over" },
    correctAnswer: "D",
    explanation: "'Over' is a preposition indicating position or movement.",
    category: "Verbal Ability"
  },
  {
    id: "VA-039",
    question: "What is the meaning of 'Eloquent'?",
    options: { A: "Quiet", B: "Fluent or persuasive in speaking or writing", C: "Confused", D: "Slow" },
    correctAnswer: "B",
    explanation: "Eloquent means fluent or persuasive in speaking or writing.",
    category: "Verbal Ability"
  },
  {
    id: "VA-040",
    question: "Which of these is a proper noun?",
    options: { A: "City", B: "Country", C: "Philippines", D: "Island" },
    correctAnswer: "C",
    explanation: "Philippines is a specific name of a country.",
    category: "Verbal Ability"
  },
  {
    id: "VA-041",
    question: "Choose the correct word: 'The ______ of the sun was blinding.'",
    options: { A: "Glare", B: "Stair", C: "Flare", D: "Gaze" },
    correctAnswer: "A",
    explanation: "Glare is a strong, blinding light.",
    category: "Verbal Ability"
  },
  {
    id: "VA-042",
    question: "What is the synonym of 'Superfluous'?",
    options: { A: "Necessary", B: "Unnecessary", C: "Small", D: "Large" },
    correctAnswer: "B",
    explanation: "Superfluous means unnecessary, especially through being more than enough.",
    category: "Verbal Ability"
  },
  {
    id: "VA-043",
    question: "What is the antonym of 'Timid'?",
    options: { A: "Shy", B: "Bold", C: "Quiet", D: "Weak" },
    correctAnswer: "B",
    explanation: "Bold is the opposite of timid.",
    category: "Verbal Ability"
  },
  {
    id: "VA-044",
    question: "Identify the article in the sentence: 'An apple a day keeps the doctor away.'",
    options: { A: "An", B: "Apple", C: "Day", D: "Keeps" },
    correctAnswer: "A",
    explanation: "'An' is an indefinite article.",
    category: "Verbal Ability"
  },
  {
    id: "VA-045",
    question: "What is the meaning of the idiom 'Break the ice'?",
    options: { A: "To freeze something", B: "To start a conversation in a social setting", C: "To be cold", D: "To break something fragile" },
    correctAnswer: "B",
    explanation: "Break the ice means to do or say something to relieve tension or get a conversation going.",
    category: "Verbal Ability"
  },
  {
    id: "VA-046",
    question: "Choose the correct word: 'I can't ______ to lose another game.'",
    options: { A: "Bare", B: "Bear", C: "Beer", D: "Boar" },
    correctAnswer: "B",
    explanation: "To 'bear' means to endure or tolerate.",
    category: "Verbal Ability"
  },
  {
    id: "VA-047",
    question: "What is the plural of 'Thesis'?",
    options: { A: "Thesises", B: "Theses", C: "Thesisi", D: "Thesies" },
    correctAnswer: "B",
    explanation: "Theses is the plural of thesis.",
    category: "Verbal Ability"
  },
  {
    id: "VA-048",
    question: "Identify the object in the sentence: 'The boy kicked the ball.'",
    options: { A: "The boy", B: "Kicked", C: "The ball", D: "Kicked the" },
    correctAnswer: "C",
    explanation: "The ball is the receiver of the action.",
    category: "Verbal Ability"
  },
  {
    id: "VA-049",
    question: "What is the meaning of 'Pragmatic'?",
    options: { A: "Idealistic", B: "Dealing with things sensibly and realistically", C: "Lazy", D: "Fast" },
    correctAnswer: "B",
    explanation: "Pragmatic means dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.",
    category: "Verbal Ability"
  },
  {
    id: "VA-050",
    question: "Which of these is a collective noun?",
    options: { A: "Bird", B: "Flock", C: "Fly", D: "Feather" },
    correctAnswer: "B",
    explanation: "Flock is a group of birds.",
    category: "Verbal Ability"
  },
  {
    id: "PC-020",
    question: "Which article of the Constitution deals with the Bill of Rights?",
    options: { A: "Article I", B: "Article II", C: "Article III", D: "Article IV" },
    correctAnswer: "C",
    explanation: "Article III is the Bill of Rights.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-021",
    question: "What is the minimum age to be a voter in the Philippines?",
    options: { A: "15", B: "18", C: "21", D: "25" },
    correctAnswer: "B",
    explanation: "Suffrage may be exercised by all citizens of the Philippines not otherwise disqualified by law, who are at least eighteen years of age.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-022",
    question: "Which power of the state allows it to take private property for public use with just compensation?",
    options: { A: "Police Power", B: "Eminent Domain", C: "Taxation", D: "Judicial Power" },
    correctAnswer: "B",
    explanation: "Eminent Domain is the power to take private property for public use.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-023",
    question: "The legislative power shall be vested in the ______.",
    options: { A: "President", B: "Supreme Court", C: "Congress of the Philippines", D: "Cabinet" },
    correctAnswer: "C",
    explanation: "Legislative power is vested in the Congress (Senate and House of Representatives).",
    category: "Philippine Constitution"
  },
  {
    id: "PC-024",
    question: "How many Senators are there in the Philippine Senate?",
    options: { A: "12", B: "24", C: "50", D: "100" },
    correctAnswer: "B",
    explanation: "The Senate is composed of twenty-four Senators.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-025",
    question: "What is the term of office for the President of the Philippines?",
    options: { A: "4 years", B: "6 years", C: "3 years", D: "9 years" },
    correctAnswer: "B",
    explanation: "The President serves a single six-year term without re-election.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-026",
    question: "Which body has the power to impeach the President?",
    options: { A: "Supreme Court", B: "Senate", C: "House of Representatives", D: "Ombudsman" },
    correctAnswer: "C",
    explanation: "The House of Representatives has the exclusive power to initiate all cases of impeachment.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-027",
    question: "Who presides over the impeachment trial of the President?",
    options: { A: "The Vice President", B: "The Speaker of the House", C: "The Chief Justice of the Supreme Court", D: "The Senate President" },
    correctAnswer: "C",
    explanation: "When the President is on trial, the Chief Justice of the Supreme Court shall preside.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-028",
    question: "What is the minimum age to be a Senator?",
    options: { A: "25", B: "30", C: "35", D: "40" },
    correctAnswer: "C",
    explanation: "A Senator must be at least 35 years of age on the day of the election.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-029",
    question: "The right of the people to be secure in their persons, houses, papers, and effects against unreasonable searches and seizures is part of ______.",
    options: { A: "Right to Information", B: "Right to Privacy", C: "Bill of Rights", D: "Social Justice" },
    correctAnswer: "C",
    explanation: "This is Section 2 of the Bill of Rights (Article III).",
    category: "Philippine Constitution"
  },
  {
    id: "PC-030",
    question: "Who is the head of the Executive branch?",
    options: { A: "The Chief Justice", B: "The Senate President", C: "The President", D: "The Speaker of the House" },
    correctAnswer: "C",
    explanation: "The President is the head of the Executive branch.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-031",
    question: "What is the minimum age to be a member of the House of Representatives?",
    options: { A: "21", B: "25", C: "30", D: "35" },
    correctAnswer: "B",
    explanation: "A member of the House must be at least 25 years old.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-032",
    question: "Which body has the power of the purse?",
    options: { A: "The President", B: "The Congress", C: "The Supreme Court", D: "The Central Bank" },
    correctAnswer: "B",
    explanation: "The Congress has the power to authorize the spending of public funds.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-033",
    question: "The Supreme Court is composed of a Chief Justice and how many Associate Justices?",
    options: { A: "10", B: "12", C: "14", D: "15" },
    correctAnswer: "C",
    explanation: "The Supreme Court is composed of a Chief Justice and fourteen Associate Justices.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-034",
    question: "What is the term of office for a member of the House of Representatives?",
    options: { A: "3 years", B: "4 years", C: "6 years", D: "Unlimited" },
    correctAnswer: "A",
    explanation: "Members of the House are elected for a term of three years.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-035",
    question: "Which article of the Constitution deals with the Executive Department?",
    options: { A: "Article VI", B: "Article VII", C: "Article VIII", D: "Article IX" },
    correctAnswer: "B",
    explanation: "Article VII is about the Executive Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-036",
    question: "Which article of the Constitution deals with the Legislative Department?",
    options: { A: "Article VI", B: "Article VII", C: "Article VIII", D: "Article IX" },
    correctAnswer: "A",
    explanation: "Article VI is about the Legislative Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-037",
    question: "Which article of the Constitution deals with the Judicial Department?",
    options: { A: "Article VI", B: "Article VII", C: "Article VIII", D: "Article IX" },
    correctAnswer: "C",
    explanation: "Article VIII is about the Judicial Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-038",
    question: "Who appoints the Justices of the Supreme Court?",
    options: { A: "The Congress", B: "The President", C: "The Judicial and Bar Council", D: "The People" },
    correctAnswer: "B",
    explanation: "The President appoints the Justices from a list of nominees prepared by the JBC.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-039",
    question: "What is the national motto of the Philippines?",
    options: { A: "Maka-Diyos, Maka-Tao, Makakalikasan at Makabansa", B: "Isang Bansa, Isang Diwa", C: "Bayang Magiliw", D: "Pilipinas Kong Mahal" },
    correctAnswer: "A",
    explanation: "This is the official national motto as per RA 8491.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-040",
    question: "Which article of the Constitution defines the national territory?",
    options: { A: "Article I", B: "Article II", C: "Article III", D: "Article IV" },
    correctAnswer: "A",
    explanation: "Article I defines the National Territory.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-041",
    question: "Which article of the Constitution defines citizenship?",
    options: { A: "Article III", B: "Article IV", C: "Article V", D: "Article VI" },
    correctAnswer: "B",
    explanation: "Article IV is about Citizenship.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-042",
    question: "Which article of the Constitution is about Suffrage?",
    options: { A: "Article IV", B: "Article V", C: "Article VI", D: "Article VII" },
    correctAnswer: "B",
    explanation: "Article V is about Suffrage.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-043",
    question: "What is the minimum age to be a Justice of the Supreme Court?",
    options: { A: "35", B: "40", C: "45", D: "50" },
    correctAnswer: "B",
    explanation: "A Justice must be at least 40 years of age.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-044",
    question: "Who has the power to grant reprieves, commutations, and pardons?",
    options: { A: "The Chief Justice", B: "The President", C: "The Congress", D: "The Ombudsman" },
    correctAnswer: "B",
    explanation: "The President has the power to grant executive clemency.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-045",
    question: "What is the maximum period for the suspension of the privilege of the writ of habeas corpus?",
    options: { A: "30 days", B: "60 days", C: "90 days", D: "120 days" },
    correctAnswer: "B",
    explanation: "The suspension shall not exceed sixty days.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-046",
    question: "Which commission is responsible for the conduct of elections?",
    options: { A: "CSC", B: "COMELEC", C: "COA", D: "CHR" },
    correctAnswer: "B",
    explanation: "The Commission on Elections (COMELEC) handles elections.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-047",
    question: "Which commission is responsible for auditing government funds?",
    options: { A: "CSC", B: "COMELEC", C: "COA", D: "NEDA" },
    correctAnswer: "C",
    explanation: "The Commission on Audit (COA) audits all government accounts.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-048",
    question: "What is the term of office for a member of a Constitutional Commission?",
    options: { A: "3 years", B: "6 years", C: "7 years", D: "9 years" },
    correctAnswer: "C",
    explanation: "Members serve a term of seven years without reappointment.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-049",
    question: "Who is the 'Ombudsman' of the Philippines?",
    options: { A: "The Tanodbayan", B: "The Sandiganbayan", C: "The Chief Justice", D: "The Solicitor General" },
    correctAnswer: "A",
    explanation: "The Office of the Ombudsman is also known as the Tanodbayan.",
    category: "Philippine Constitution"
  },
  {
    id: "GI-051",
    question: "Which Philippine president was known for the 'Filipino First Policy'?",
    options: { A: "Ramon Magsaysay", B: "Carlos P. Garcia", C: "Diosdado Macapagal", D: "Ferdinand Marcos" },
    correctAnswer: "B",
    explanation: "Carlos P. Garcia implemented the Filipino First Policy.",
    category: "General Information"
  },
  {
    id: "GI-052",
    question: "What is the national fruit of the Philippines?",
    options: { A: "Banana", B: "Mango", C: "Pineapple", D: "Durian" },
    correctAnswer: "B",
    explanation: "Mango is the national fruit.",
    category: "General Information"
  },
  {
    id: "GI-053",
    question: "Which province is known as the 'Rice Granary of the Philippines'?",
    options: { A: "Pangasinan", B: "Nueva Ecija", C: "Isabela", D: "Tarlac" },
    correctAnswer: "B",
    explanation: "Nueva Ecija is the Rice Granary of the Philippines.",
    category: "General Information"
  },
  {
    id: "GI-054",
    question: "What is the largest city in the Philippines in terms of population?",
    options: { A: "Manila", B: "Quezon City", C: "Davao City", D: "Cebu City" },
    correctAnswer: "B",
    explanation: "Quezon City is the most populous city.",
    category: "General Information"
  },
  {
    id: "GI-055",
    question: "Who is the 'Father of the Philippine Revolution'?",
    options: { A: "Jose Rizal", B: "Andres Bonifacio", C: "Emilio Aguinaldo", D: "Apolinario Mabini" },
    correctAnswer: "B",
    explanation: "Andres Bonifacio founded the Katipunan and started the revolution.",
    category: "General Information"
  },
  {
    id: "GI-056",
    question: "What is the national gem of the Philippines?",
    options: { A: "Diamond", B: "South Sea Pearl", C: "Ruby", D: "Emerald" },
    correctAnswer: "B",
    explanation: "The South Sea Pearl is the national gem.",
    category: "General Information"
  },
  {
    id: "GI-057",
    question: "Which Philippine festival is known as the 'Mother of All Festivals'?",
    options: { A: "Sinulog", B: "Ati-Atihan", C: "Dinagyang", D: "Panagbenga" },
    correctAnswer: "B",
    explanation: "Ati-Atihan is considered the Mother of All Philippine Festivals.",
    category: "General Information"
  },
  {
    id: "GI-058",
    question: "What is the national fish of the Philippines?",
    options: { A: "Bangus", B: "Lapu-lapu", C: "Tilapia", D: "Galunggong" },
    correctAnswer: "A",
    explanation: "Bangus (Milkfish) is the national fish.",
    category: "General Information"
  },
  {
    id: "GI-059",
    question: "Which body of water is located to the west of the Philippines?",
    options: { A: "Pacific Ocean", B: "West Philippine Sea", C: "Celebes Sea", D: "Sulu Sea" },
    correctAnswer: "B",
    explanation: "The West Philippine Sea (South China Sea) is to the west.",
    category: "General Information"
  },
  {
    id: "GI-060",
    question: "What is the national sport of the Philippines?",
    options: { A: "Basketball", B: "Arnis", C: "Boxing", D: "Billiards" },
    correctAnswer: "B",
    explanation: "Arnis is the national sport.",
    category: "General Information"
  },
  {
    id: "GI-061",
    question: "Who was the first woman President of the Philippines?",
    options: { A: "Gloria Macapagal Arroyo", B: "Corazon Aquino", C: "Imelda Marcos", D: "Miriam Defensor Santiago" },
    correctAnswer: "B",
    explanation: "Corazon Aquino was the first female president.",
    category: "General Information"
  },
  {
    id: "GI-062",
    question: "What is the national tree of the Philippines?",
    options: { A: "Narra", B: "Molave", C: "Acacia", D: "Pine" },
    correctAnswer: "A",
    explanation: "Narra is the national tree.",
    category: "General Information"
  },
  {
    id: "GI-063",
    question: "Which Philippine island is known as the 'Last Frontier'?",
    options: { A: "Batanes", B: "Palawan", C: "Siargao", D: "Boracay" },
    correctAnswer: "B",
    explanation: "Palawan is often called the Last Frontier.",
    category: "General Information"
  },
  {
    id: "GI-064",
    question: "What is the national bird of the Philippines?",
    options: { A: "Maya", B: "Philippine Eagle", C: "Parrot", D: "Crow" },
    correctAnswer: "B",
    explanation: "The Philippine Eagle is the national bird.",
    category: "General Information"
  },
  {
    id: "GI-065",
    question: "Which city is known as the 'Tuna Capital of the Philippines'?",
    options: { A: "Davao", B: "General Santos", C: "Zamboanga", D: "Cagayan de Oro" },
    correctAnswer: "B",
    explanation: "General Santos City is the Tuna Capital.",
    category: "General Information"
  },
  {
    id: "GI-066",
    question: "What is the national flower of the Philippines?",
    options: { A: "Rose", B: "Sampaguita", C: "Gumamela", D: "Orchid" },
    correctAnswer: "B",
    explanation: "Sampaguita is the national flower.",
    category: "General Information"
  },
  {
    id: "GI-067",
    question: "Which Philippine province is the smallest in terms of population?",
    options: { A: "Batanes", B: "Camiguin", C: "Siquijor", D: "Dinagat Islands" },
    correctAnswer: "A",
    explanation: "Batanes has the smallest population.",
    category: "General Information"
  },
  {
    id: "GI-068",
    question: "What is the national leaf of the Philippines?",
    options: { A: "Banana", B: "Anahaw", C: "Coconut", D: "Mango" },
    correctAnswer: "B",
    explanation: "Anahaw is the national leaf.",
    category: "General Information"
  },
  {
    id: "GI-069",
    question: "Who is the 'Brain of the Katipunan'?",
    options: { A: "Andres Bonifacio", B: "Emilio Jacinto", C: "Apolinario Mabini", D: "Jose Rizal" },
    correctAnswer: "B",
    explanation: "Emilio Jacinto is known as the Brain of the Katipunan.",
    category: "General Information"
  },
  {
    id: "GI-070",
    question: "What is the national house of the Philippines?",
    options: { A: "Bahay na Bato", B: "Bahay Kubo", C: "Mansion", D: "Apartment" },
    correctAnswer: "B",
    explanation: "Bahay Kubo is the national house.",
    category: "General Information"
  },
  {
    id: "GI-071",
    question: "Which Philippine volcano erupted in 1991, causing global cooling?",
    options: { A: "Mayon", B: "Taal", C: "Pinatubo", D: "Kanlaon" },
    correctAnswer: "C",
    explanation: "Mount Pinatubo's 1991 eruption was one of the largest in the 20th century.",
    category: "General Information"
  },
  {
    id: "GI-072",
    question: "What is the national animal of the Philippines?",
    options: { A: "Carabao", B: "Tarsier", C: "Philippine Eagle", D: "Mouse Deer" },
    correctAnswer: "A",
    explanation: "The Carabao is the national animal.",
    category: "General Information"
  },
  {
    id: "GI-073",
    question: "Which city is known as the 'Shoe Capital of the Philippines'?",
    options: { A: "Manila", B: "Marikina", C: "Pasig", D: "Cainta" },
    correctAnswer: "B",
    explanation: "Marikina is the Shoe Capital.",
    category: "General Information"
  },
  {
    id: "GI-074",
    question: "What is the national motto of the Philippines?",
    options: { A: "Maka-Diyos, Maka-Tao, Makakalikasan at Makabansa", B: "Isang Bansa, Isang Diwa", C: "Bayang Magiliw", D: "Pilipinas Kong Mahal" },
    correctAnswer: "A",
    explanation: "This is the official national motto.",
    category: "General Information"
  },
  {
    id: "GI-075",
    question: "Who is the 'Brain of the Revolution'?",
    options: { A: "Andres Bonifacio", B: "Emilio Jacinto", C: "Apolinario Mabini", D: "Jose Rizal" },
    correctAnswer: "C",
    explanation: "Apolinario Mabini is known as the Brain of the Revolution.",
    category: "General Information"
  },
  {
    id: "NR-051",
    question: "What is the value of 2 + 2 * 2?",
    options: { A: "4", B: "6", C: "8", D: "10" },
    correctAnswer: "B",
    explanation: "Order of operations: 2 + (2 * 2) = 2 + 4 = 6.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-052",
    question: "What is the square of 15?",
    options: { A: "125", B: "225", C: "325", D: "625" },
    correctAnswer: "B",
    explanation: "15 * 15 = 225.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-053",
    question: "If a shirt costs 300 pesos and is 50% off, what is the price?",
    options: { A: "100", B: "150", C: "200", D: "250" },
    correctAnswer: "B",
    explanation: "50% of 300 is 150.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-054",
    question: "What is the next number in the sequence: 5, 10, 20, 40, ...?",
    options: { A: "60", B: "80", C: "100", D: "120" },
    correctAnswer: "B",
    explanation: "The sequence doubles each time.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-055",
    question: "Solve for x: x/2 = 10.",
    options: { A: "5", B: "10", C: "15", D: "20" },
    correctAnswer: "D",
    explanation: "x = 10 * 2 = 20.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-056",
    question: "What is the average of 1, 2, 3, 4, 5?",
    options: { A: "2", B: "3", C: "4", D: "5" },
    correctAnswer: "B",
    explanation: "(1+2+3+4+5) / 5 = 15 / 5 = 3.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-057",
    question: "What is 10% of 500?",
    options: { A: "5", B: "50", C: "500", D: "5000" },
    correctAnswer: "B",
    explanation: "0.1 * 500 = 50.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-058",
    question: "If you have 10 apples and give away 3, how many are left?",
    options: { A: "3", B: "7", C: "10", D: "13" },
    correctAnswer: "B",
    explanation: "10 - 3 = 7.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-059",
    question: "What is 100 - 45?",
    options: { A: "45", B: "55", C: "65", D: "75" },
    correctAnswer: "B",
    explanation: "100 - 45 = 55.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-060",
    question: "What is 12 * 12?",
    options: { A: "124", B: "144", C: "164", D: "184" },
    correctAnswer: "B",
    explanation: "12 * 12 = 144.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-061",
    question: "What is the square root of 81?",
    options: { A: "7", B: "8", C: "9", D: "10" },
    correctAnswer: "C",
    explanation: "9 * 9 = 81.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-062",
    question: "If a car travels 50 km in 30 minutes, what is its speed in km/h?",
    options: { A: "50", B: "100", C: "150", D: "200" },
    correctAnswer: "B",
    explanation: "30 mins is 0.5 hours. 50 / 0.5 = 100.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-063",
    question: "What is 1/4 + 1/4?",
    options: { A: "1/8", B: "1/4", C: "1/2", D: "1" },
    correctAnswer: "C",
    explanation: "2/4 = 1/2.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-064",
    question: "What is 10^2?",
    options: { A: "10", B: "20", C: "100", D: "1000" },
    correctAnswer: "C",
    explanation: "10 * 10 = 100.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-065",
    question: "If 5x = 50, what is x?",
    options: { A: "5", B: "10", C: "15", D: "20" },
    correctAnswer: "B",
    explanation: "x = 50 / 5 = 10.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-066",
    question: "What is the perimeter of a rectangle with length 5 and width 3?",
    options: { A: "8", B: "15", C: "16", D: "20" },
    correctAnswer: "C",
    explanation: "2 * (5 + 3) = 16.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-067",
    question: "What is the area of a square with side 5?",
    options: { A: "10", B: "20", C: "25", D: "30" },
    correctAnswer: "C",
    explanation: "5 * 5 = 25.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-068",
    question: "What is 1/2 of 100?",
    options: { A: "25", B: "50", C: "75", D: "100" },
    correctAnswer: "B",
    explanation: "100 / 2 = 50.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-069",
    question: "What is 3 * 3 * 3?",
    options: { A: "9", B: "18", C: "27", D: "81" },
    correctAnswer: "C",
    explanation: "3^3 = 27.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-070",
    question: "What is 1000 / 10?",
    options: { A: "1", B: "10", C: "100", D: "1000" },
    correctAnswer: "C",
    explanation: "1000 / 10 = 100.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-071",
    question: "If you have 20 pesos and buy a candy for 5 pesos, how much is left?",
    options: { A: "5", B: "10", C: "15", D: "20" },
    correctAnswer: "C",
    explanation: "20 - 5 = 15.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-072",
    question: "What is 7 + 8?",
    options: { A: "13", B: "14", C: "15", D: "16" },
    correctAnswer: "C",
    explanation: "7 + 8 = 15.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-073",
    question: "What is 20 - 10?",
    options: { A: "5", B: "10", C: "15", D: "20" },
    correctAnswer: "B",
    explanation: "20 - 10 = 10.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-074",
    question: "What is 5 * 4?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "C",
    explanation: "5 * 4 = 20.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-075",
    question: "What is 16 / 2?",
    options: { A: "4", B: "6", C: "8", D: "10" },
    correctAnswer: "C",
    explanation: "16 / 2 = 8.",
    category: "Numerical Reasoning"
  },
  {
    id: "VA-051",
    question: "Choose the synonym for 'Happy'.",
    options: { A: "Sad", B: "Joyful", C: "Angry", D: "Tired" },
    correctAnswer: "B",
    explanation: "Joyful is a synonym for happy.",
    category: "Verbal Ability"
  },
  {
    id: "VA-052",
    question: "Choose the antonym for 'Fast'.",
    options: { A: "Quick", B: "Slow", C: "Rapid", D: "Swift" },
    correctAnswer: "B",
    explanation: "Slow is the opposite of fast.",
    category: "Verbal Ability"
  },
  {
    id: "VA-053",
    question: "Which word is a verb?",
    options: { A: "Table", B: "Run", C: "Blue", D: "Quickly" },
    correctAnswer: "B",
    explanation: "Run is an action word.",
    category: "Verbal Ability"
  },
  {
    id: "VA-054",
    question: "Which word is an adjective?",
    options: { A: "Eat", B: "Beautiful", C: "Dog", D: "Slowly" },
    correctAnswer: "B",
    explanation: "Beautiful describes a noun.",
    category: "Verbal Ability"
  },
  {
    id: "VA-055",
    question: "Which word is an adverb?",
    options: { A: "Happy", B: "Quickly", C: "Jump", D: "House" },
    correctAnswer: "B",
    explanation: "Quickly describes an action.",
    category: "Verbal Ability"
  },
  {
    id: "VA-056",
    question: "What is the plural of 'Foot'?",
    options: { A: "Foots", B: "Feet", C: "Feets", D: "Footes" },
    correctAnswer: "B",
    explanation: "Feet is the irregular plural of foot.",
    category: "Verbal Ability"
  },
  {
    id: "VA-057",
    question: "What is the past tense of 'Eat'?",
    options: { A: "Eats", B: "Eating", C: "Ate", D: "Eaten" },
    correctAnswer: "C",
    explanation: "Ate is the past tense of eat.",
    category: "Verbal Ability"
  },
  {
    id: "VA-058",
    question: "Choose the correct spelling.",
    options: { A: "Recieve", B: "Receive", C: "Receve", D: "Recive" },
    correctAnswer: "B",
    explanation: "Receive is the correct spelling.",
    category: "Verbal Ability"
  },
  {
    id: "VA-059",
    question: "What is the meaning of 'Brief'?",
    options: { A: "Long", B: "Short", C: "Fast", D: "Slow" },
    correctAnswer: "B",
    explanation: "Brief means short in duration.",
    category: "Verbal Ability"
  },
  {
    id: "VA-060",
    question: "Choose the synonym for 'Large'.",
    options: { A: "Small", B: "Big", C: "Tiny", D: "Narrow" },
    correctAnswer: "B",
    explanation: "Big is a synonym for large.",
    category: "Verbal Ability"
  },
  {
    id: "VA-061",
    question: "Choose the antonym for 'Cold'.",
    options: { A: "Cool", B: "Hot", C: "Freezing", D: "Chilly" },
    correctAnswer: "B",
    explanation: "Hot is the opposite of cold.",
    category: "Verbal Ability"
  },
  {
    id: "VA-062",
    question: "Which word is a noun?",
    options: { A: "Sing", B: "Apple", C: "Green", D: "Fast" },
    correctAnswer: "B",
    explanation: "Apple is a person, place, or thing.",
    category: "Verbal Ability"
  },
  {
    id: "VA-063",
    question: "What is the meaning of 'Ancient'?",
    options: { A: "New", B: "Old", C: "Fast", D: "Slow" },
    correctAnswer: "B",
    explanation: "Ancient means very old.",
    category: "Verbal Ability"
  },
  {
    id: "VA-064",
    question: "Choose the synonym for 'Smart'.",
    options: { A: "Dull", B: "Intelligent", C: "Slow", D: "Lazy" },
    correctAnswer: "B",
    explanation: "Intelligent is a synonym for smart.",
    category: "Verbal Ability"
  },
  {
    id: "VA-065",
    question: "Choose the antonym for 'Rich'.",
    options: { A: "Wealthy", B: "Poor", C: "Affluent", D: "Prosperous" },
    correctAnswer: "B",
    explanation: "Poor is the opposite of rich.",
    category: "Verbal Ability"
  },
  {
    id: "VA-066",
    question: "What is the plural of 'Tooth'?",
    options: { A: "Tooths", B: "Teeth", C: "Teeths", D: "Toothes" },
    correctAnswer: "B",
    explanation: "Teeth is the irregular plural of tooth.",
    category: "Verbal Ability"
  },
  {
    id: "VA-067",
    question: "What is the past tense of 'Go'?",
    options: { A: "Goes", B: "Going", C: "Went", D: "Gone" },
    correctAnswer: "C",
    explanation: "Went is the past tense of go.",
    category: "Verbal Ability"
  },
  {
    id: "VA-068",
    question: "Choose the correct spelling.",
    options: { A: "Believe", B: "Beleive", C: "Belive", D: "Beleeve" },
    correctAnswer: "A",
    explanation: "Believe is the correct spelling.",
    category: "Verbal Ability"
  },
  {
    id: "VA-069",
    question: "What is the meaning of 'Silent'?",
    options: { A: "Noisy", B: "Quiet", C: "Loud", D: "Fast" },
    correctAnswer: "B",
    explanation: "Silent means making no sound.",
    category: "Verbal Ability"
  },
  {
    id: "VA-070",
    question: "Choose the synonym for 'Quick'.",
    options: { A: "Slow", B: "Fast", C: "Lazy", D: "Heavy" },
    correctAnswer: "B",
    explanation: "Fast is a synonym for quick.",
    category: "Verbal Ability"
  },
  {
    id: "VA-071",
    question: "Choose the antonym for 'Strong'.",
    options: { A: "Powerful", B: "Weak", C: "Tough", D: "Hard" },
    correctAnswer: "B",
    explanation: "Weak is the opposite of strong.",
    category: "Verbal Ability"
  },
  {
    id: "VA-072",
    question: "Which word is a pronoun?",
    options: { A: "He", B: "Run", C: "Happy", D: "Quickly" },
    correctAnswer: "A",
    explanation: "He is a pronoun.",
    category: "Verbal Ability"
  },
  {
    id: "VA-073",
    question: "What is the meaning of 'Modern'?",
    options: { A: "Old", B: "New", C: "Ancient", D: "Historic" },
    correctAnswer: "B",
    explanation: "Modern means relating to the present or recent times.",
    category: "Verbal Ability"
  },
  {
    id: "VA-074",
    question: "Choose the synonym for 'Simple'.",
    options: { A: "Complex", B: "Easy", C: "Hard", D: "Difficult" },
    correctAnswer: "B",
    explanation: "Easy is a synonym for simple.",
    category: "Verbal Ability"
  },
  {
    id: "VA-075",
    question: "Choose the antonym for 'Success'.",
    options: { A: "Victory", B: "Failure", C: "Win", D: "Triumph" },
    correctAnswer: "B",
    explanation: "Failure is the opposite of success.",
    category: "Verbal Ability"
  },
  {
    id: "PC-051",
    question: "Which article of the Constitution is about the National Economy and Patrimony?",
    options: { A: "Article X", B: "Article XI", C: "Article XII", D: "Article XIII" },
    correctAnswer: "C",
    explanation: "Article XII is about National Economy and Patrimony.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-052",
    question: "Which article of the Constitution is about Social Justice and Human Rights?",
    options: { A: "Article XII", B: "Article XIII", C: "Article XIV", D: "Article XV" },
    correctAnswer: "B",
    explanation: "Article XIII is about Social Justice and Human Rights.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-053",
    question: "Which article of the Constitution is about Education, Science and Technology, Arts, Culture and Sports?",
    options: { A: "Article XIII", B: "Article XIV", C: "Article XV", D: "Article XVI" },
    correctAnswer: "B",
    explanation: "Article XIV is about Education, Science and Technology, Arts, Culture and Sports.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-054",
    question: "Which article of the Constitution is about the Family?",
    options: { A: "Article XIV", B: "Article XV", C: "Article XVI", D: "Article XVII" },
    correctAnswer: "B",
    explanation: "Article XV is about the Family.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-055",
    question: "Which article of the Constitution is about General Provisions?",
    options: { A: "Article XV", B: "Article XVI", C: "Article XVII", D: "Article XVIII" },
    correctAnswer: "B",
    explanation: "Article XVI is about General Provisions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-056",
    question: "Which article of the Constitution is about Amendments or Revisions?",
    options: { A: "Article XVI", B: "Article XVII", C: "Article XVIII", D: "Article XIX" },
    correctAnswer: "B",
    explanation: "Article XVII is about Amendments or Revisions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-057",
    question: "Which article of the Constitution is about Transitory Provisions?",
    options: { A: "Article XVII", B: "Article XVIII", C: "Article XIX", D: "Article XX" },
    correctAnswer: "B",
    explanation: "Article XVIII is about Transitory Provisions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-058",
    question: "Who is the 'Commander-in-Chief' of all armed forces?",
    options: { A: "The Secretary of Defense", B: "The President", C: "The Chief of Staff", D: "The Senate President" },
    correctAnswer: "B",
    explanation: "The President is the Commander-in-Chief.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-059",
    question: "What is the term of office for a Senator?",
    options: { A: "3 years", B: "6 years", C: "9 years", D: "12 years" },
    correctAnswer: "B",
    explanation: "Senators serve a term of six years.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-060",
    question: "What is the term of office for a member of the House of Representatives?",
    options: { A: "3 years", B: "6 years", C: "9 years", D: "12 years" },
    correctAnswer: "A",
    explanation: "Members of the House serve a term of three years.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-061",
    question: "How many Senators are elected every three years?",
    options: { A: "6", B: "12", C: "18", D: "24" },
    correctAnswer: "B",
    explanation: "Twelve Senators are elected every three years.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-062",
    question: "Who has the sole power to try and decide all cases of impeachment?",
    options: { A: "The Supreme Court", B: "The Senate", C: "The House of Representatives", D: "The Ombudsman" },
    correctAnswer: "B",
    explanation: "The Senate has the sole power to try impeachment cases.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-063",
    question: "What is the minimum age to be a President?",
    options: { A: "35", B: "40", C: "45", D: "50" },
    correctAnswer: "B",
    explanation: "The President must be at least 40 years old.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-064",
    question: "What is the minimum age to be a Vice President?",
    options: { A: "35", B: "40", C: "45", D: "50" },
    correctAnswer: "B",
    explanation: "The Vice President must be at least 40 years old.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-065",
    question: "What is the minimum age to be a Senator?",
    options: { A: "25", B: "30", C: "35", D: "40" },
    correctAnswer: "C",
    explanation: "A Senator must be at least 35 years old.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-066",
    question: "What is the minimum age to be a member of the House of Representatives?",
    options: { A: "21", B: "25", C: "30", D: "35" },
    correctAnswer: "B",
    explanation: "A member of the House must be at least 25 years old.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-067",
    question: "Who is the head of the Judicial branch?",
    options: { A: "The President", B: "The Chief Justice", C: "The Senate President", D: "The Speaker of the House" },
    correctAnswer: "B",
    explanation: "The Chief Justice is the head of the Supreme Court.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-068",
    question: "Which power of the state is used to regulate liberty and property for the general welfare?",
    options: { A: "Police Power", B: "Eminent Domain", C: "Taxation", D: "Judicial Power" },
    correctAnswer: "A",
    explanation: "Police Power is the power to regulate for the general welfare.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-069",
    question: "Which power of the state is used to raise revenue for government expenses?",
    options: { A: "Police Power", B: "Eminent Domain", C: "Taxation", D: "Judicial Power" },
    correctAnswer: "C",
    explanation: "Taxation is the power to raise revenue.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-070",
    question: "What is the supreme law of the land?",
    options: { A: "The Civil Code", B: "The Constitution", C: "The Penal Code", D: "The Local Government Code" },
    correctAnswer: "B",
    explanation: "The Constitution is the supreme law.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-071",
    question: "Which article of the Constitution is about the Accountability of Public Officers?",
    options: { A: "Article X", B: "Article XI", C: "Article XII", D: "Article XIII" },
    correctAnswer: "B",
    explanation: "Article XI is about the Accountability of Public Officers.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-072",
    question: "Which article of the Constitution is about Local Government?",
    options: { A: "Article IX", B: "Article X", C: "Article XI", D: "Article XII" },
    correctAnswer: "B",
    explanation: "Article X is about Local Government.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-073",
    question: "Which article of the Constitution is about the Constitutional Commissions?",
    options: { A: "Article VIII", B: "Article IX", C: "Article X", D: "Article XI" },
    correctAnswer: "B",
    explanation: "Article IX is about the Constitutional Commissions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-074",
    question: "How many Constitutional Commissions are there?",
    options: { A: "2", B: "3", C: "4", D: "5" },
    correctAnswer: "B",
    explanation: "There are three: CSC, COMELEC, and COA.",
    category: "Philippine Constitution"
  },
  {
    id: "GI-076",
    question: "Which Philippine province is known as the 'Culinary Capital of the Philippines'?",
    options: { A: "Cebu", B: "Pampanga", C: "Iloilo", D: "Bulacan" },
    correctAnswer: "B",
    explanation: "Pampanga is famous for its culinary heritage.",
    category: "General Information"
  },
  {
    id: "GI-077",
    question: "What is the national leaf of the Philippines?",
    options: { A: "Banana", B: "Anahaw", C: "Coconut", D: "Mango" },
    correctAnswer: "B",
    explanation: "Anahaw is the national leaf.",
    category: "General Information"
  },
  {
    id: "GI-078",
    question: "Who is the 'Great Plebeian'?",
    options: { A: "Jose Rizal", B: "Andres Bonifacio", C: "Emilio Aguinaldo", D: "Marcelo H. del Pilar" },
    correctAnswer: "B",
    explanation: "Andres Bonifacio is known as the Great Plebeian.",
    category: "General Information"
  },
  {
    id: "GI-079",
    question: "Which Philippine volcano is known for its perfect cone shape?",
    options: { A: "Taal", B: "Mayon", C: "Pinatubo", D: "Kanlaon" },
    correctAnswer: "B",
    explanation: "Mayon Volcano is famous for its perfect cone.",
    category: "General Information"
  },
  {
    id: "GI-080",
    question: "What is the national dance of the Philippines?",
    options: { A: "Pandanggo sa Ilaw", B: "Tinikling", C: "Cariñosa", D: "Singkil" },
    correctAnswer: "C",
    explanation: "Cariñosa is the national dance.",
    category: "General Information"
  },
  {
    id: "GI-081",
    question: "Which Philippine city is known as the 'City of Pines'?",
    options: { A: "Tagaytay", B: "Baguio", C: "Davao", D: "Malaybalay" },
    correctAnswer: "B",
    explanation: "Baguio is the City of Pines.",
    category: "General Information"
  },
  {
    id: "GI-082",
    question: "What is the national animal of the Philippines?",
    options: { A: "Carabao", B: "Tarsier", C: "Philippine Eagle", D: "Mouse Deer" },
    correctAnswer: "A",
    explanation: "The Carabao is the national animal.",
    category: "General Information"
  },
  {
    id: "GI-083",
    question: "Which Philippine province is known as the 'Bicol Express' origin?",
    options: { A: "Albay", B: "Camarines Sur", C: "Sorsogon", D: "Masbate" },
    correctAnswer: "A",
    explanation: "Albay is often associated with the spicy Bicolano dish.",
    category: "General Information"
  },
  {
    id: "GI-084",
    question: "What is the national house of the Philippines?",
    options: { A: "Bahay na Bato", B: "Bahay Kubo", C: "Mansion", D: "Apartment" },
    correctAnswer: "B",
    explanation: "Bahay Kubo is the national house.",
    category: "General Information"
  },
  {
    id: "GI-085",
    question: "Which Philippine city is known as the 'City of Smiles'?",
    options: { A: "Cebu", B: "Bacolod", C: "Iloilo", D: "Davao" },
    correctAnswer: "B",
    explanation: "Bacolod is known as the City of Smiles.",
    category: "General Information"
  },
  {
    id: "GI-086",
    question: "What is the national fruit of the Philippines?",
    options: { A: "Banana", B: "Mango", C: "Pineapple", D: "Durian" },
    correctAnswer: "B",
    explanation: "Mango is the national fruit.",
    category: "General Information"
  },
  {
    id: "GI-087",
    question: "Who is the 'Father of the Philippine National Anthem'?",
    options: { A: "Julian Felipe", B: "Jose Palma", C: "Juan Luna", D: "Antonio Luna" },
    correctAnswer: "A",
    explanation: "Julian Felipe composed the music of the national anthem.",
    category: "General Information"
  },
  {
    id: "GI-088",
    question: "What is the national gem of the Philippines?",
    options: { A: "Diamond", B: "South Sea Pearl", C: "Ruby", D: "Emerald" },
    correctAnswer: "B",
    explanation: "The South Sea Pearl is the national gem.",
    category: "General Information"
  },
  {
    id: "GI-089",
    question: "Which Philippine festival is held in honor of the Santo Niño in Cebu?",
    options: { A: "Sinulog", B: "Ati-Atihan", C: "Dinagyang", D: "Panagbenga" },
    correctAnswer: "A",
    explanation: "Sinulog is held in Cebu City.",
    category: "General Information"
  },
  {
    id: "GI-090",
    question: "What is the national fish of the Philippines?",
    options: { A: "Bangus", B: "Lapu-lapu", C: "Tilapia", D: "Galunggong" },
    correctAnswer: "A",
    explanation: "Bangus (Milkfish) is the national fish.",
    category: "General Information"
  },
  {
    id: "GI-091",
    question: "Which Philippine province is known as the 'Sugar Bowl of the Philippines'?",
    options: { A: "Iloilo", B: "Negros Occidental", C: "Tarlac", D: "Pampanga" },
    correctAnswer: "B",
    explanation: "Negros Occidental is the Sugar Bowl of the Philippines.",
    category: "General Information"
  },
  {
    id: "GI-092",
    question: "What is the national sport of the Philippines?",
    options: { A: "Basketball", B: "Arnis", C: "Boxing", D: "Billiards" },
    correctAnswer: "B",
    explanation: "Arnis is the national sport.",
    category: "General Information"
  },
  {
    id: "GI-093",
    question: "Who was the first President of the Philippines?",
    options: { A: "Jose Rizal", B: "Emilio Aguinaldo", C: "Manuel L. Quezon", D: "Andres Bonifacio" },
    correctAnswer: "B",
    explanation: "Emilio Aguinaldo was the first president.",
    category: "General Information"
  },
  {
    id: "GI-094",
    question: "What is the national tree of the Philippines?",
    options: { A: "Narra", B: "Molave", C: "Acacia", D: "Pine" },
    correctAnswer: "A",
    explanation: "Narra is the national tree.",
    category: "General Information"
  },
  {
    id: "GI-095",
    question: "Which Philippine island is known for its Chocolate Hills?",
    options: { A: "Cebu", B: "Bohol", C: "Leyte", D: "Samar" },
    correctAnswer: "B",
    explanation: "Bohol is famous for the Chocolate Hills.",
    category: "General Information"
  },
  {
    id: "GI-096",
    question: "What is the national bird of the Philippines?",
    options: { A: "Maya", B: "Philippine Eagle", C: "Parrot", D: "Crow" },
    correctAnswer: "B",
    explanation: "The Philippine Eagle is the national bird.",
    category: "General Information"
  },
  {
    id: "GI-097",
    question: "Which Philippine city is known as the 'Summer Capital of the Philippines'?",
    options: { A: "Tagaytay", B: "Baguio", C: "Davao", D: "Malaybalay" },
    correctAnswer: "B",
    explanation: "Baguio is the Summer Capital.",
    category: "General Information"
  },
  {
    id: "GI-098",
    question: "What is the national flower of the Philippines?",
    options: { A: "Rose", B: "Sampaguita", C: "Gumamela", D: "Orchid" },
    correctAnswer: "B",
    explanation: "Sampaguita is the national flower.",
    category: "General Information"
  },
  {
    id: "GI-099",
    question: "Which Philippine province is known as the 'Marble Capital of the Philippines'?",
    options: { A: "Romblon", B: "Mindoro", C: "Palawan", D: "Aklan" },
    correctAnswer: "A",
    explanation: "Romblon is the Marble Capital.",
    category: "General Information"
  },
  {
    id: "GI-100",
    question: "What is the national animal of the Philippines?",
    options: { A: "Carabao", B: "Tarsier", C: "Philippine Eagle", D: "Mouse Deer" },
    correctAnswer: "A",
    explanation: "The Carabao is the national animal.",
    category: "General Information"
  },
  {
    id: "NR-076",
    question: "What is 15 + 25?",
    options: { A: "30", B: "35", C: "40", D: "45" },
    correctAnswer: "C",
    explanation: "15 + 25 = 40.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-077",
    question: "What is 50 - 15?",
    options: { A: "25", B: "30", C: "35", D: "40" },
    correctAnswer: "C",
    explanation: "50 - 15 = 35.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-078",
    question: "What is 6 * 7?",
    options: { A: "36", B: "42", C: "48", D: "54" },
    correctAnswer: "B",
    explanation: "6 * 7 = 42.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-079",
    question: "What is 81 / 9?",
    options: { A: "7", B: "8", C: "9", D: "10" },
    correctAnswer: "C",
    explanation: "81 / 9 = 9.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-080",
    question: "What is 1/2 + 1/2?",
    options: { A: "1/4", B: "1/2", C: "1", D: "2" },
    correctAnswer: "C",
    explanation: "1/2 + 1/2 = 1.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-081",
    question: "What is 10 * 10?",
    options: { A: "20", B: "100", C: "1000", D: "10000" },
    correctAnswer: "B",
    explanation: "10 * 10 = 100.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-082",
    question: "What is 100 / 4?",
    options: { A: "20", B: "25", C: "30", D: "40" },
    correctAnswer: "B",
    explanation: "100 / 4 = 25.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-083",
    question: "What is 2^3?",
    options: { A: "4", B: "6", C: "8", D: "10" },
    correctAnswer: "C",
    explanation: "2 * 2 * 2 = 8.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-084",
    question: "What is 3^2?",
    options: { A: "3", B: "6", C: "9", D: "12" },
    correctAnswer: "C",
    explanation: "3 * 3 = 9.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-085",
    question: "What is 5!?",
    options: { A: "20", B: "60", C: "120", D: "240" },
    correctAnswer: "C",
    explanation: "5 * 4 * 3 * 2 * 1 = 120.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-086",
    question: "What is 0.5 as a percentage?",
    options: { A: "5%", B: "50%", C: "500%", D: "0.5%" },
    correctAnswer: "B",
    explanation: "0.5 * 100 = 50%.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-087",
    question: "What is 25% of 200?",
    options: { A: "25", B: "50", C: "75", D: "100" },
    correctAnswer: "B",
    explanation: "0.25 * 200 = 50.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-088",
    question: "What is 1/3 of 30?",
    options: { A: "3", B: "10", C: "15", D: "20" },
    correctAnswer: "B",
    explanation: "30 / 3 = 10.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-089",
    question: "What is 10 + 20 + 30?",
    options: { A: "40", B: "50", C: "60", D: "70" },
    correctAnswer: "C",
    explanation: "10 + 20 + 30 = 60.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-090",
    question: "What is 100 - 1?",
    options: { A: "90", B: "99", C: "100", D: "101" },
    correctAnswer: "B",
    explanation: "100 - 1 = 99.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-091",
    question: "What is 12 / 3?",
    options: { A: "2", B: "3", C: "4", D: "5" },
    correctAnswer: "C",
    explanation: "12 / 3 = 4.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-092",
    question: "What is 5 * 5?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "D",
    explanation: "5 * 5 = 25.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-093",
    question: "What is 100 + 100?",
    options: { A: "100", B: "200", C: "300", D: "400" },
    correctAnswer: "B",
    explanation: "100 + 100 = 200.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-094",
    question: "What is 10 - 5?",
    options: { A: "2", B: "5", C: "7", D: "10" },
    correctAnswer: "B",
    explanation: "10 - 5 = 5.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-095",
    question: "What is 2 * 10?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "C",
    explanation: "2 * 10 = 20.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-096",
    question: "What is 50 / 2?",
    options: { A: "15", B: "20", C: "25", D: "30" },
    correctAnswer: "C",
    explanation: "50 / 2 = 25.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-097",
    question: "What is 1 + 1?",
    options: { A: "1", B: "2", C: "3", D: "4" },
    correctAnswer: "B",
    explanation: "1 + 1 = 2.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-098",
    question: "What is 10 / 2?",
    options: { A: "2", B: "4", C: "5", D: "6" },
    correctAnswer: "C",
    explanation: "10 / 2 = 5.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-099",
    question: "What is 3 * 4?",
    options: { A: "7", B: "10", C: "12", D: "15" },
    correctAnswer: "C",
    explanation: "3 * 4 = 12.",
    category: "Numerical Reasoning"
  },
  {
    id: "NR-100",
    question: "What is 100 / 10?",
    options: { A: "1", B: "10", C: "100", D: "1000" },
    correctAnswer: "B",
    explanation: "100 / 10 = 10.",
    category: "Numerical Reasoning"
  },
  {
    id: "VA-076",
    question: "Choose the synonym for 'Small'.",
    options: { A: "Large", B: "Tiny", C: "Big", D: "Huge" },
    correctAnswer: "B",
    explanation: "Tiny is a synonym for small.",
    category: "Verbal Ability"
  },
  {
    id: "VA-077",
    question: "Choose the antonym for 'Hot'.",
    options: { A: "Warm", B: "Cold", C: "Boiling", D: "Burning" },
    correctAnswer: "B",
    explanation: "Cold is the opposite of hot.",
    category: "Verbal Ability"
  },
  {
    id: "VA-078",
    question: "Which word is a noun?",
    options: { A: "Sing", B: "Dog", C: "Green", D: "Fast" },
    correctAnswer: "B",
    explanation: "Dog is a noun.",
    category: "Verbal Ability"
  },
  {
    id: "VA-079",
    question: "Which word is a verb?",
    options: { A: "Apple", B: "Jump", C: "Blue", D: "Quickly" },
    correctAnswer: "B",
    explanation: "Jump is a verb.",
    category: "Verbal Ability"
  },
  {
    id: "VA-080",
    question: "Which word is an adjective?",
    options: { A: "Eat", B: "Red", C: "House", D: "Slowly" },
    correctAnswer: "B",
    explanation: "Red is an adjective.",
    category: "Verbal Ability"
  },
  {
    id: "VA-081",
    question: "Which word is an adverb?",
    options: { A: "Happy", B: "Slowly", C: "Run", D: "Tree" },
    correctAnswer: "B",
    explanation: "Slowly is an adverb.",
    category: "Verbal Ability"
  },
  {
    id: "VA-082",
    question: "What is the plural of 'Mouse'?",
    options: { A: "Mouses", B: "Mice", C: "Mices", D: "Mousees" },
    correctAnswer: "B",
    explanation: "Mice is the plural of mouse.",
    category: "Verbal Ability"
  },
  {
    id: "VA-083",
    question: "What is the past tense of 'Drink'?",
    options: { A: "Drinks", B: "Drinking", C: "Drank", D: "Drunk" },
    correctAnswer: "C",
    explanation: "Drank is the past tense of drink.",
    category: "Verbal Ability"
  },
  {
    id: "VA-084",
    question: "Choose the correct spelling.",
    options: { A: "Calendar", B: "Calender", C: "Calandar", D: "Calendur" },
    correctAnswer: "A",
    explanation: "Calendar is the correct spelling.",
    category: "Verbal Ability"
  },
  {
    id: "VA-085",
    question: "What is the meaning of 'Grateful'?",
    options: { A: "Angry", B: "Thankful", C: "Sad", D: "Tired" },
    correctAnswer: "B",
    explanation: "Grateful means thankful.",
    category: "Verbal Ability"
  },
  {
    id: "VA-086",
    question: "Choose the synonym for 'Beautiful'.",
    options: { A: "Ugly", B: "Pretty", C: "Plain", D: "Dull" },
    correctAnswer: "B",
    explanation: "Pretty is a synonym for beautiful.",
    category: "Verbal Ability"
  },
  {
    id: "VA-087",
    question: "Choose the antonym for 'Light'.",
    options: { A: "Bright", B: "Dark", C: "White", D: "Clear" },
    correctAnswer: "B",
    explanation: "Dark is the opposite of light.",
    category: "Verbal Ability"
  },
  {
    id: "VA-088",
    question: "Which word is a noun?",
    options: { A: "Run", B: "Book", C: "Fast", D: "Slow" },
    correctAnswer: "B",
    explanation: "Book is a noun.",
    category: "Verbal Ability"
  },
  {
    id: "VA-089",
    question: "Which word is a verb?",
    options: { A: "House", B: "Sing", C: "Green", D: "Happy" },
    correctAnswer: "B",
    explanation: "Sing is a verb.",
    category: "Verbal Ability"
  },
  {
    id: "VA-090",
    question: "Which word is an adjective?",
    options: { A: "Eat", B: "Tall", C: "Dog", D: "Quickly" },
    correctAnswer: "B",
    explanation: "Tall is an adjective.",
    category: "Verbal Ability"
  },
  {
    id: "VA-091",
    question: "Which word is an adverb?",
    options: { A: "Happy", B: "Fast", C: "Run", D: "Tree" },
    correctAnswer: "B",
    explanation: "Fast can be an adverb.",
    category: "Verbal Ability"
  },
  {
    id: "VA-092",
    question: "What is the plural of 'Child'?",
    options: { A: "Childs", B: "Children", C: "Childrens", D: "Childes" },
    correctAnswer: "B",
    explanation: "Children is the plural of child.",
    category: "Verbal Ability"
  },
  {
    id: "VA-093",
    question: "What is the past tense of 'Sleep'?",
    options: { A: "Sleeps", B: "Sleeping", C: "Slept", D: "Sleeped" },
    correctAnswer: "C",
    explanation: "Slept is the past tense of sleep.",
    category: "Verbal Ability"
  },
  {
    id: "VA-094",
    question: "Choose the correct spelling.",
    options: { A: "Library", B: "Libery", C: "Librery", D: "Libray" },
    correctAnswer: "A",
    explanation: "Library is the correct spelling.",
    category: "Verbal Ability"
  },
  {
    id: "VA-095",
    question: "What is the meaning of 'Enormous'?",
    options: { A: "Small", B: "Large", C: "Fast", D: "Slow" },
    correctAnswer: "B",
    explanation: "Enormous means very large.",
    category: "Verbal Ability"
  },
  {
    id: "VA-096",
    question: "Choose the synonym for 'Angry'.",
    options: { A: "Happy", B: "Mad", C: "Sad", D: "Glad" },
    correctAnswer: "B",
    explanation: "Mad is a synonym for angry.",
    category: "Verbal Ability"
  },
  {
    id: "VA-097",
    question: "Choose the antonym for 'Old'.",
    options: { A: "Ancient", B: "New", C: "Historic", D: "Aged" },
    correctAnswer: "B",
    explanation: "New is the opposite of old.",
    category: "Verbal Ability"
  },
  {
    id: "VA-098",
    question: "Which word is a noun?",
    options: { A: "Run", B: "Car", C: "Fast", D: "Slow" },
    correctAnswer: "B",
    explanation: "Car is a noun.",
    category: "Verbal Ability"
  },
  {
    id: "VA-099",
    question: "Which word is a verb?",
    options: { A: "House", B: "Dance", C: "Green", D: "Happy" },
    correctAnswer: "B",
    explanation: "Dance is a verb.",
    category: "Verbal Ability"
  },
  {
    id: "VA-100",
    question: "Which word is an adjective?",
    options: { A: "Eat", B: "Short", C: "Dog", D: "Quickly" },
    correctAnswer: "B",
    explanation: "Short is an adjective.",
    category: "Verbal Ability"
  },
  {
    id: "PC-076",
    question: "Which article of the Constitution is about the National Territory?",
    options: { A: "Article I", B: "Article II", C: "Article III", D: "Article IV" },
    correctAnswer: "A",
    explanation: "Article I is about National Territory.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-077",
    question: "Which article of the Constitution is about the Declaration of Principles and State Policies?",
    options: { A: "Article I", B: "Article II", C: "Article III", D: "Article IV" },
    correctAnswer: "B",
    explanation: "Article II is about Declaration of Principles and State Policies.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-078",
    question: "Which article of the Constitution is about the Bill of Rights?",
    options: { A: "Article I", B: "Article II", C: "Article III", D: "Article IV" },
    correctAnswer: "C",
    explanation: "Article III is about the Bill of Rights.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-079",
    question: "Which article of the Constitution is about Citizenship?",
    options: { A: "Article III", B: "Article IV", C: "Article V", D: "Article VI" },
    correctAnswer: "B",
    explanation: "Article IV is about Citizenship.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-080",
    question: "Which article of the Constitution is about Suffrage?",
    options: { A: "Article IV", B: "Article V", C: "Article VI", D: "Article VII" },
    correctAnswer: "B",
    explanation: "Article V is about Suffrage.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-081",
    question: "Which article of the Constitution is about the Legislative Department?",
    options: { A: "Article V", B: "Article VI", C: "Article VII", D: "Article VIII" },
    correctAnswer: "B",
    explanation: "Article VI is about the Legislative Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-082",
    question: "Which article of the Constitution is about the Executive Department?",
    options: { A: "Article VI", B: "Article VII", C: "Article VIII", D: "Article IX" },
    correctAnswer: "B",
    explanation: "Article VII is about the Executive Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-083",
    question: "Which article of the Constitution is about the Judicial Department?",
    options: { A: "Article VII", B: "Article VIII", C: "Article IX", D: "Article X" },
    correctAnswer: "B",
    explanation: "Article VIII is about the Judicial Department.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-084",
    question: "Which article of the Constitution is about the Constitutional Commissions?",
    options: { A: "Article VIII", B: "Article IX", C: "Article X", D: "Article XI" },
    correctAnswer: "B",
    explanation: "Article IX is about the Constitutional Commissions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-085",
    question: "Which article of the Constitution is about Local Government?",
    options: { A: "Article IX", B: "Article X", C: "Article XI", D: "Article XII" },
    correctAnswer: "B",
    explanation: "Article X is about Local Government.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-086",
    question: "Which article of the Constitution is about Accountability of Public Officers?",
    options: { A: "Article X", B: "Article XI", C: "Article XII", D: "Article XIII" },
    correctAnswer: "B",
    explanation: "Article XI is about Accountability of Public Officers.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-087",
    question: "Which article of the Constitution is about National Economy and Patrimony?",
    options: { A: "Article XI", B: "Article XII", C: "Article XIII", D: "Article XIV" },
    correctAnswer: "B",
    explanation: "Article XII is about National Economy and Patrimony.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-088",
    question: "Which article of the Constitution is about Social Justice and Human Rights?",
    options: { A: "Article XII", B: "Article XIII", C: "Article XIV", D: "Article XV" },
    correctAnswer: "B",
    explanation: "Article XIII is about Social Justice and Human Rights.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-089",
    question: "Which article of the Constitution is about Education, Science and Technology, Arts, Culture and Sports?",
    options: { A: "Article XIII", B: "Article XIV", C: "Article XV", D: "Article XVI" },
    correctAnswer: "B",
    explanation: "Article XIV is about Education, Science and Technology, Arts, Culture and Sports.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-090",
    question: "Which article of the Constitution is about the Family?",
    options: { A: "Article XIV", B: "Article XV", C: "Article XVI", D: "Article XVII" },
    correctAnswer: "B",
    explanation: "Article XV is about the Family.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-091",
    question: "Which article of the Constitution is about General Provisions?",
    options: { A: "Article XV", B: "Article XVI", C: "Article XVII", D: "Article XVIII" },
    correctAnswer: "B",
    explanation: "Article XVI is about General Provisions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-092",
    question: "Which article of the Constitution is about Amendments or Revisions?",
    options: { A: "Article XVI", B: "Article XVII", C: "Article XVIII", D: "Article XIX" },
    correctAnswer: "B",
    explanation: "Article XVII is about Amendments or Revisions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-093",
    question: "Which article of the Constitution is about Transitory Provisions?",
    options: { A: "Article XVII", B: "Article XVIII", C: "Article XIX", D: "Article XX" },
    correctAnswer: "B",
    explanation: "Article XVIII is about Transitory Provisions.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-094",
    question: "Who is the head of the Executive branch?",
    options: { A: "The President", B: "The Vice President", C: "The Senate President", D: "The Speaker of the House" },
    correctAnswer: "A",
    explanation: "The President is the head of the Executive branch.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-095",
    question: "Who is the head of the Legislative branch?",
    options: { A: "The President", B: "The Senate President and Speaker of the House", C: "The Chief Justice", D: "The Ombudsman" },
    correctAnswer: "B",
    explanation: "The Senate President and Speaker of the House head the two chambers of Congress.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-096",
    question: "Who is the head of the Judicial branch?",
    options: { A: "The President", B: "The Chief Justice", C: "The Senate President", D: "The Speaker of the House" },
    correctAnswer: "B",
    explanation: "The Chief Justice heads the Supreme Court.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-097",
    question: "What is the term of office for the President?",
    options: { A: "3 years", B: "6 years", C: "9 years", D: "12 years" },
    correctAnswer: "B",
    explanation: "The President serves a single six-year term.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-098",
    question: "What is the term of office for a Senator?",
    options: { A: "3 years", B: "6 years", C: "9 years", D: "12 years" },
    correctAnswer: "B",
    explanation: "Senators serve a term of six years.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-099",
    question: "What is the term of office for a member of the House of Representatives?",
    options: { A: "3 years", B: "6 years", C: "9 years", D: "12 years" },
    correctAnswer: "A",
    explanation: "Members of the House serve a term of three years.",
    category: "Philippine Constitution"
  },
  {
    id: "PC-100",
    question: "What is the supreme law of the land?",
    options: { A: "The Civil Code", B: "The Constitution", C: "The Penal Code", D: "The Local Government Code" },
    correctAnswer: "B",
    explanation: "The Constitution is the supreme law.",
    category: "Philippine Constitution"
  },
  // Mathematics (10 questions)
  {
    id: "MATH-001",
    question: "Solve for x: 2x + 5 = 15",
    options: { A: "5", B: "10", C: "15", D: "20" },
    correctAnswer: "A",
    explanation: "2x = 15 - 5; 2x = 10; x = 5.",
    category: "Mathematics"
  },
  {
    id: "MATH-002",
    question: "What is the area of a circle with a radius of 7 units? (Use π ≈ 22/7)",
    options: { A: "44 sq units", B: "154 sq units", C: "196 sq units", D: "616 sq units" },
    correctAnswer: "B",
    explanation: "Area = πr² = (22/7) * 7 * 7 = 154.",
    category: "Mathematics"
  },
  {
    id: "MATH-003",
    question: "If the sum of two numbers is 30 and their difference is 10, what is the larger number?",
    options: { A: "10", B: "15", C: "20", D: "25" },
    correctAnswer: "C",
    explanation: "x + y = 30; x - y = 10; 2x = 40; x = 20.",
    category: "Mathematics"
  },
  {
    id: "MATH-004",
    question: "What is the square root of 625?",
    options: { A: "15", B: "25", C: "35", D: "45" },
    correctAnswer: "B",
    explanation: "25 * 25 = 625.",
    category: "Mathematics"
  },
  {
    id: "MATH-005",
    question: "A triangle has sides of 3, 4, and 5 units. What type of triangle is it?",
    options: { A: "Equilateral", B: "Isosceles", C: "Right-angled", D: "Obtuse" },
    correctAnswer: "C",
    explanation: "3² + 4² = 5² (9 + 16 = 25), so it's a right triangle.",
    category: "Mathematics"
  },
  {
    id: "MATH-006",
    question: "What is the value of 5!",
    options: { A: "25", B: "60", C: "100", D: "120" },
    correctAnswer: "D",
    explanation: "5! = 5 * 4 * 3 * 2 * 1 = 120.",
    category: "Mathematics"
  },
  {
    id: "MATH-007",
    question: "If a car travels 240 km in 4 hours, what is its average speed?",
    options: { A: "40 km/h", B: "50 km/h", C: "60 km/h", D: "70 km/h" },
    correctAnswer: "C",
    explanation: "Speed = Distance / Time = 240 / 4 = 60.",
    category: "Mathematics"
  },
  {
    id: "MATH-008",
    question: "What is the value of x in the equation x² - 9 = 0?",
    options: { A: "3", B: "9", C: "27", D: "81" },
    correctAnswer: "A",
    explanation: "x² = 9; x = ±3. Option A is 3.",
    category: "Mathematics"
  },
  {
    id: "MATH-009",
    question: "What is the perimeter of a rectangle with length 10 cm and width 5 cm?",
    options: { A: "15 cm", B: "25 cm", C: "30 cm", D: "50 cm" },
    correctAnswer: "C",
    explanation: "Perimeter = 2 * (L + W) = 2 * (10 + 5) = 30.",
    category: "Mathematics"
  },
  {
    id: "MATH-010",
    question: "What is 2³ * 3²?",
    options: { A: "12", B: "36", C: "72", D: "144" },
    correctAnswer: "C",
    explanation: "2³ = 8; 3² = 9; 8 * 9 = 72.",
    category: "Mathematics"
  },
  // English Grammar (Sample)
  {
    id: "EG-001",
    question: "Which of the following sentences is grammatically correct?",
    options: { A: "She don't like apples.", B: "He doesn't likes apples.", C: "They doesn't like apples.", D: "She doesn't like apples." },
    correctAnswer: "D",
    explanation: "The third-person singular 'she' takes 'does not' or 'doesn't' followed by the base form of the verb.",
    category: "English Grammar"
  },
  {
    id: "EG-002",
    question: "Choose the correct preposition: 'I am interested ___ learning new things.'",
    options: { A: "on", B: "at", C: "in", D: "for" },
    correctAnswer: "C",
    explanation: "The adjective 'interested' is typically followed by the preposition 'in'.",
    category: "English Grammar"
  },
  // English Vocabulary (Sample)
  {
    id: "EV-001",
    question: "What is a synonym for the word 'ABUNDANT'?",
    options: { A: "Scarce", B: "Plentiful", C: "Limited", D: "Rare" },
    correctAnswer: "B",
    explanation: "'Abundant' means existing or available in large quantities; 'plentiful' is a synonym.",
    category: "English Vocabulary"
  },
  {
    id: "EV-002",
    question: "What is the antonym of 'GENEROUS'?",
    options: { A: "Kind", B: "Selfish", C: "Giving", D: "Charitable" },
    correctAnswer: "B",
    explanation: "'Generous' means showing a readiness to give more of something; 'selfish' is the opposite.",
    category: "English Vocabulary"
  }
];
