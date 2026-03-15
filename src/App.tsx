/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Library,
  BarChart3, 
  ChevronRight, 
  BrainCircuit,
  History,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Bot,
  Loader2,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Settings2,
  Shield,
  Award,
  Save,
  PlayCircle,
  Trophy,
  Zap,
  Star,
  Medal,
  Brain,
  Users,
  Flame,
  Settings,
  Moon,
  Sun,
  Volume2,
  Type as TypeIcon,
  Bell,
  Newspaper,
  Scale
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { VocabularySRS } from './components/VocabularySRS';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { geminiService } from './services/geminiService';
import { Question, TestResult, AppTab, Difficulty, ExamHistory, SavedExamState, UserStats, Badge, LeaderboardEntry, UserSettings } from './types';
import { ResultsSummary } from './components/ResultsSummary';

const TUTORIAL_DETAILS: Record<string, string> = {
  "General Information": `
# General Information: Comprehensive Study Guide

Welcome back to the basics! General Information in the Civil Service Exam covers the fundamental laws and current issues that every Filipino citizen and public servant should know.

### 1. The 1987 Philippine Constitution: The Supreme Law
The Constitution is the framework of our government. Think of it as the "House Rules" for the entire country.
*   **The Preamble**: "We, the sovereign Filipino people..." This is the introduction that states the goals of the Constitution: to build a just and humane society.
*   **Article III: Bill of Rights**: This is the most important part for the exam. It protects YOU from the government.
    *   *Section 1*: Due Process and Equal Protection.
    *   *Section 2*: Search and Seizure (You need a warrant!).
    *   *Section 4*: Freedom of Speech and Press.
    *   *Section 6*: Liberty of Abode and Travel.
*   **The Three Branches of Government**:
    1.  **Legislative (Congress)**: Makes laws. Composed of the Senate (24 members) and House of Representatives.
    2.  **Executive (President)**: Carries out laws. The President is the Head of State and Commander-in-Chief.
    3.  **Judicial (Supreme Court)**: Interprets laws. Settles actual controversies.

### 2. RA 6713: Code of Conduct and Ethical Standards
This law dictates how government employees should behave.
*   **The 8 Norms of Conduct**:
    1.  *Commitment to Public Interest*: Public over private.
    2.  *Professionalism*: High degree of skill and dedication.
    3.  *Justness and Sincerity*: No discrimination.
    4.  *Political Neutrality*: Service regardless of party.
    5.  *Responsiveness to the Public*: Be helpful and quick.
    6.  *Nationalism and Patriotism*: Love for country.
    7.  *Commitment to Democracy*: Uphold democratic ways.
    8.  *Simple Living*: Don't be flashy with wealth.

### 3. Environmental Protection and Conservation
*   **Climate Change**: The long-term shift in temperatures and weather patterns.
*   **RA 9003**: Ecological Solid Waste Management Act. Reduce, Reuse, Recycle!
*   **Global Warming**: The heating of Earth's climate system due to human activities (primarily fossil fuel burning).

### 4. Peace and Human Rights Concepts
*   **Human Rights**: Inherent to all human beings, regardless of race, sex, nationality, etc.
*   **Universal Declaration of Human Rights (UDHR)**: The global standard for human rights.
  `,
  "Numerical Reasoning": `
# Numerical Reasoning: Back to Math Class

Numerical reasoning isn't just about calculating; it's about logic with numbers. Let's refresh those high school math skills!

### 1. The MDAS/PEMDAS Rule
The order of operations is crucial. If you do it wrong, the whole answer is wrong.
*   **P**arentheses / **B**rackets
*   **E**xponents / **O**rdinals
*   **M**ultiplication and **D**ivision (Left to Right)
*   **A**ddition and **S**ubtraction (Left to Right)
*   *Example*: 10 + 5 * 2 = 20 (Correct), NOT 30.

### 2. Fractions, Decimals, and Percentages
These are three ways to say the same thing.
*   **Fractions**: 1/2, 3/4, 5/8. To add/subtract, you MUST have a Common Denominator.
*   **Decimals**: 0.5, 0.75, 0.625. Align the decimal points when adding or subtracting.
*   **Percentages**: 50%, 75%, 62.5%. "Percent" means "per 100".
*   *Conversion Tip*: To turn a decimal to a percent, move the point two places to the right (0.25 = 25%).

### 3. Ratios and Proportions
*   **Ratio**: A comparison of two numbers (e.g., 2:3 or 2/3).
*   **Proportion**: An equation stating two ratios are equal (e.g., 2/3 = 4/6).
*   *Word Problem Example*: If 3 apples cost 15 pesos, how much for 5 apples?
    *   Set it up: 3/15 = 5/x -> 3x = 75 -> x = 25 pesos.

### 4. Number Series and Patterns
Look for the "Gap" between numbers.
*   *Arithmetic*: Constant addition (2, 5, 8, 11... gap is +3).
*   *Geometric*: Constant multiplication (2, 4, 8, 16... gap is *2).
*   *Squares/Cubes*: (1, 4, 9, 16... these are 1², 2², 3², 4²).

### 5. Data Interpretation
Don't be intimidated by graphs!
*   **Bar Graphs**: Compare quantities.
*   **Line Graphs**: Show changes over time.
*   **Pie Charts**: Show parts of a whole (percentages).
  `,
  "Verbal Ability": `
# Verbal Ability: Reading & Logic Masterclass

Verbal ability tests your command of the language and your ability to process information. It's like a high school literature and logic class combined.

### 1. Reading Comprehension: The "Active Reading" Strategy
Don't just read words; look for meaning.
*   **Identify the Main Idea**: This is the "Point" of the paragraph. It's usually in the **Topic Sentence** (first sentence) or the **Concluding Sentence** (last sentence).
*   **Supporting Details**: These are the facts, examples, or evidence that back up the main idea.
*   **Inference**: Reading "between the lines." The author doesn't say it directly, but implies it.
    *   *Example*: "The ground was wet and people were carrying umbrellas." -> *Inference*: It was raining.
*   **Tone and Purpose**: Is the author trying to inform, persuade, or entertain? Is the tone serious, sarcastic, or joyful?

### 2. Paragraph Organization
Think of a paragraph like a story with a beginning, middle, and end.
*   **Step 1**: Find the **Topic Sentence**. It introduces the subject and doesn't start with transition words like "However" or "Therefore."
*   **Step 2**: Look for **Transition Words**.
    *   *Time*: First, then, finally, after.
    *   *Contrast*: But, however, although, on the other hand.
    *   *Addition*: Also, moreover, furthermore.
    *   *Result*: Therefore, as a result, consequently.
*   **Step 3**: Ensure a logical flow. Does it make sense?

### 3. Critical Reasoning
*   **Syllogisms**: Logical arguments.
    *   *Major Premise*: All men are mortal.
    *   *Minor Premise*: Socrates is a man.
    *   *Conclusion*: Therefore, Socrates is mortal.
*   **Assumptions**: Something taken for granted as true.
*   **Conclusions**: The final decision or judgment reached by reasoning.

### 4. Word Relationships (Analogies)
Analogies test your ability to see patterns in relationships.
*   **Synonym Relationship**: Happy : Joyful :: Sad : Depressed.
*   **Antonym Relationship**: Hot : Cold :: Up : Down.
*   **Part to Whole**: Wheel : Car :: Wing : Airplane.
*   **Tool to Worker**: Hammer : Carpenter :: Scalpel : Surgeon.
*   **Cause and Effect**: Virus : Illness :: Rain : Flood.
  `,
  "Philippine Constitution": `
# Philippine Constitution: A Deep Dive for Citizens

The Constitution is the "Soul" of our nation. Let's break down the key articles you'll encounter in the exam.

### 1. Article III: The Bill of Rights
This is the heart of the Constitution. It protects your life, liberty, and property.
*   **Due Process**: No one can be punished without a fair trial.
*   **Equal Protection**: Laws must apply to everyone equally.
*   **Warrantless Arrests**: Only allowed in specific cases (like caught in the act). Otherwise, a judge must sign a warrant.
*   **Right to Bail**: The right to be released from custody while waiting for trial (except for capital offenses).
*   **Right against Self-Incrimination**: "You have the right to remain silent."

### 2. Article VI, VII, and VIII: The Three Branches
*   **Legislative (Art. VI)**: The power to make, alter, and repeal laws.
    *   *Senate*: 24 Senators, 6-year term, max 2 consecutive terms.
    *   *House*: District and Party-list Reps, 3-year term, max 3 consecutive terms.
*   **Executive (Art. VII)**: The power to implement laws.
    *   *President*: 6-year term, NO reelection.
    *   *Qualifications*: Natural-born citizen, 40 years old, resident for 10 years.
*   **Judicial (Art. VIII)**: The power to interpret laws.
    *   *Supreme Court*: 1 Chief Justice and 14 Associate Justices.

### 3. Article IX: Constitutional Commissions
These are independent bodies that ensure the government works fairly.
*   **Civil Service Commission (CSC)**: The central personnel agency. They handle the exam you're taking!
*   **Commission on Elections (COMELEC)**: Handles all elections.
*   **Commission on Audit (COA)**: The "Watchdog" of government funds. They check where the money goes.

### 4. Article II: Declaration of Principles
*   **Section 1**: "The Philippines is a democratic and republican State. Sovereignty resides in the people..."
*   **Section 6**: Separation of Church and State.
  `,
  "Mathematics": `
# Mathematics: The Universal Language

Math in the CSE is practical. It's about shapes, formulas, and solving for the unknown.

### 1. Geometry: Shapes and Space
*   **Perimeter**: The distance around a shape. Just add all the sides!
*   **Area**: The space inside a shape.
    *   *Rectangle*: Length × Width.
    *   *Triangle*: 1/2 × Base × Height.
    *   *Circle*: π × radius² (π is approx 3.14).
*   **Volume**: Space inside a 3D object.
    *   *Cube/Box*: Length × Width × Height.
    *   *Cylinder*: π × r² × h.

### 2. Algebra: Solving for 'x'
Algebra is like a balance scale. Whatever you do to one side, you MUST do to the other.
*   *Example*: 2x + 5 = 15.
    1.  Subtract 5 from both sides: 2x = 10.
    2.  Divide both sides by 2: x = 5.
*   **Factoring**: Breaking down an expression (e.g., x² - 9 = (x+3)(x-3)).

### 3. Statistics and Probability
*   **Mean**: The average. Sum of all numbers divided by the count.
*   **Median**: The middle number when they are in order.
*   **Mode**: The number that appears most often.
*   **Probability**: The chance of something happening (Desired outcomes / Total outcomes).

### 4. Word Problems (The "Translate" Method)
*   "Is" means **=**
*   "Of" means **×**
*   "More than" means **+**
*   "Less than" means **-**
*   *Example*: "Five more than twice a number is 15." -> 2x + 5 = 15.
  `,
  "English Grammar": `
# English Grammar: Writing with Precision

Grammar is the set of rules for our language. Mastering these will make your writing and speaking professional.

### 1. Subject-Verb Agreement (The Golden Rule)
A singular subject needs a singular verb; a plural subject needs a plural verb.
*   *Singular*: The **student** (S) **studies** (V). (Singular verbs usually end in 's').
*   *Plural*: The **students** (P) **study** (V).
*   **Tricky Subjects**:
    *   *Everyone/Someone/Each*: Always singular. ("Everyone **is** here.")
    *   *Either/Or*: The verb agrees with the subject CLOSER to it. ("Either the teacher or the **students are** going.")
    *   *Together with/As well as*: These don't change the subject. ("The teacher, along with her students, **is** coming.")
*   **More Examples & Deep Dive**:
    *   *Collective Nouns*: Nouns like "team", "family", "committee" are usually singular if they act as one unit. ("The team **is** practicing.")
    *   *Nouns that look plural but are singular*: "Mathematics", "News", "Civics", "Physics". ("The news **is** shocking.")
    *   *Indefinite Pronouns*: "Each", "neither", "either", "anybody", "everyone" are singular. ("Neither of the options **is** acceptable.")
    *   *Compound Subjects with 'And'*: Usually plural. ("The cat and the dog **are** playing.")
    *   *Inverted Sentences*: The verb still agrees with the subject even if it comes after. ("There **are** many reasons to study.")

### 2. Verb Tenses: The Timeline of Action
*   **Simple Present**: Habitual actions. ("I **eat** breakfast every day.")
*   **Simple Past**: Completed actions. ("I **ate** breakfast yesterday.")
*   **Simple Future**: Actions that will happen. ("I **will eat** breakfast tomorrow.")
*   **Present Perfect**: Actions that started in the past and continue, or happened at an indefinite time. ("I **have eaten** already.")
*   **Past Perfect**: An action that happened BEFORE another action in the past. ("I **had eaten** before he arrived.")

### 3. Pronouns: Replacing the Noun
*   **Subjective**: I, You, He, She, It, We, They. (Used as the subject: "**She** is nice.")
*   **Objective**: Me, You, Him, Her, It, Us, Them. (Used as the object: "He likes **her**.")
*   **Possessive**: My, Your, His, Her, Its, Our, Their. (Shows ownership: "**Her** book.")
*   **Who vs. Whom**: Use 'Who' if you can replace it with 'He'. Use 'Whom' if you can replace it with 'Him'.

### 4. Prepositions: Direction and Location
*   **In**: For months, years, and enclosed spaces. ("In January," "In the box.")
*   **On**: For days, dates, and surfaces. ("On Monday," "On the table.")
*   **At**: For specific times and specific locations. ("At 5 PM," "At the mall.")

### 5. Common Errors to Avoid
*   **Dangling Modifiers**: "Walking down the street, the trees were beautiful." (The trees weren't walking!). *Fix*: "Walking down the street, I saw beautiful trees."
*   **Run-on Sentences**: Joining two sentences without punctuation. *Fix*: Use a period, semicolon, or a comma with a conjunction.
  `,
  "English Vocabulary": `
# English Vocabulary: Building Your Word Power

A strong vocabulary is your best tool for communication. Let's expand your word bank!

### 1. Synonyms and Antonyms
*   **Synonyms**: Words with the same or similar meanings.
    *   *Vast* = Huge, Immense, Enormous.
    *   *Fragile* = Delicate, Weak, Breakable.
*   **Antonyms**: Words with opposite meanings.
    *   *Optimistic* (Positive) vs. *Pessimistic* (Negative).
    *   *Arrogant* (Proud) vs. *Humble* (Modest).

### 2. Context Clues: The Detective Method
When you see a word you don't know, look at the words around it.
*   **Definition Clue**: The word is defined in the sentence. ("The **lexicon**, or dictionary, was heavy.")
*   **Example Clue**: Examples are given. ("He liked **citrus** fruits, such as oranges and lemons.")
*   **Contrast Clue**: The opposite is given. ("Unlike his **gregarious** brother, John was very shy.")

### 3. Word Roots, Prefixes, and Suffixes
*   **Prefixes** (Beginning):
    *   *Un/In/Dis*: Not (Unhappy, Invisible, Disagree).
    *   *Pre*: Before (Preheat, Preview).
    *   *Post*: After (Postpone, Post-war).
*   **Suffixes** (End):
    *   *Less*: Without (Hopeless, Fearless).
    *   *Ful*: Full of (Joyful, Careful).
    *   *Ology*: Study of (Biology, Psychology).
*   **Roots** (Middle):
    *   *Bene*: Good (Benefit, Benevolent).
    *   *Mal*: Bad (Malice, Malfunction).
    *   *Dict*: Speak (Dictate, Prediction).

### 4. Idiomatic Expressions
These are phrases where the meaning isn't literal.
*   **Piece of cake**: Very easy.
*   **Under the weather**: Feeling sick.
*   **Break a leg**: Good luck.
*   **Call it a day**: Stop working for the day.
  `,
  "Philippine History": `
# Philippine History: Our Journey to Sovereignty

Understanding our past is key to understanding our present. Let's review the major eras of Philippine history.

### 1. Pre-Colonial Era
*   **Barangay System**: The basic unit of government, led by a Datu.
*   **Social Classes**: Maharlika (Nobles), Timawa (Freemen), and Alipin (Dependents).
*   **Trade**: Active trade with China, India, and neighboring Southeast Asian nations.

### 2. Spanish Colonial Period (1521-1898)
*   **Arrival of Magellan (1521)**: The first recorded European contact.
*   **Christianization**: The spread of Catholicism across the archipelago.
*   **Encomienda System**: A labor system that led to abuses.
*   **Propaganda Movement**: Led by Rizal, del Pilar, and Jaena, seeking reforms from Spain.
*   **Philippine Revolution (1896)**: Led by the Katipunan (KKK) under Bonifacio and later Aguinaldo.

### 3. American Period (1898-1946)
*   **Treaty of Paris (1898)**: Spain ceded the Philippines to the US.
*   **Philippine-American War**: A struggle for independence against the new colonizers.
*   **Public Education**: Introduction of the English language and the public school system (Thomasites).
*   **Commonwealth Government**: A transition period led by Manuel L. Quezon.

### 4. Japanese Occupation (1942-1945)
*   **World War II**: The Philippines was a major battleground.
*   **Resistance**: Guerilla movements fought against Japanese forces.

### 5. Post-War Independence and Modern Era
*   **Independence (July 4, 1946)**: Recognition of sovereignty by the US.
*   **Martial Law Era**: The presidency of Ferdinand Marcos and the subsequent People Power Revolution (1986).
  `,
  "Current Events": `
# Current Events: Staying Informed

The Civil Service Exam often includes questions about recent significant events in the Philippines and the world.

### 1. Government Appointments and Changes
*   Be aware of the current Cabinet members and heads of major government agencies (CSC, COMELEC, COA).
*   Recent laws passed by Congress and signed by the President.

### 2. Economic Indicators
*   Inflation rates and GDP growth.
*   Major infrastructure projects (e.g., "Build, Better, More").

### 3. International Relations
*   The Philippines' role in ASEAN.
*   Territorial disputes in the West Philippine Sea.

### 4. Social and Health Issues
*   Public health updates and vaccination programs.
*   Educational reforms (e.g., MATATAG Curriculum).

### 5. Tips for Staying Updated
*   Read reputable news websites daily.
*   Follow official government social media pages.
*   Watch or listen to news broadcasts.
  `,
  "General Principles of Law": `
# General Principles of Law: A Foundation for Public Service

As a future civil servant, understanding basic legal principles is essential.

### 1. Ignorantia Legis Non Excusat
*   "Ignorance of the law excuses no one." Everyone is presumed to know the law.

### 2. Due Process of Law
*   No person shall be deprived of life, liberty, or property without a fair legal process. This includes the right to be heard.

### 3. Presumption of Innocence
*   Every person accused of a crime is presumed innocent until proven guilty beyond a reasonable doubt.

### 4. Hierarchy of Laws
*   **Constitution**: The supreme law of the land.
*   **Statutes**: Laws passed by Congress.
*   **Administrative Rules**: Regulations issued by government agencies.
*   **Ordinances**: Laws passed by local government units (LGUs).

### 5. Obligations and Contracts
*   **Obligation**: A juridical necessity to give, to do, or not to do.
*   **Contract**: A meeting of minds between two persons whereby one binds himself, with respect to the other, to give something or to render some service.

### 6. Public Trust
*   "Public office is a public trust." Public officers and employees must at all times be accountable to the people.
  `
};

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [loading, setLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState<string | null>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isExamActive, setIsExamActive] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<string | null>(null);
  const [hintLoading, setHintLoading] = useState(false);
  const [savedStudyPlan, setSavedStudyPlan] = useState<string | null>(null);
  const [examHistory, setExamHistory] = useState<ExamHistory[]>([]);
  const [seenQuestionIds, setSeenQuestionIds] = useState<string[]>([]);
  const [savedExamState, setSavedExamState] = useState<SavedExamState | null>(null);
  const [currentCategory, setCurrentCategory] = useState<string>('General Information');
  const [userStats, setUserStats] = useState<UserStats>({
    points: 0,
    level: 1,
    badges: [],
    streak: 0,
    completedTutorials: []
  });
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [settings, setSettings] = useState<UserSettings>({
    theme: 'dark',
    notifications: true,
    soundEnabled: true,
    fontSize: 'medium'
  });
  const [selectedHistoryExam, setSelectedHistoryExam] = useState<ExamHistory | null>(null);
  const [selectedTutorial, setSelectedTutorial] = useState<string | null>(null);

  const completeTutorial = (title: string) => {
    if (userStats.completedTutorials?.includes(title)) return;

    const newPoints = userStats.points + 50;
    const newLevel = Math.floor(newPoints / 500) + 1;
    
    setUserStats(prev => ({
      ...prev,
      points: newPoints,
      level: newLevel,
      completedTutorials: [...(prev.completedTutorials || []), title]
    }));

    // Add a small notification or effect here if desired
  };

  // Theme effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else if (settings.theme === 'light') {
      root.classList.remove('dark');
    } else {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      if (systemTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [settings.theme]);

  // Feedback State
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const [isExamFinished, setIsExamFinished] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load data from localStorage
  useEffect(() => {
    const savedDifficulty = localStorage.getItem('csme_difficulty') as Difficulty;
    if (savedDifficulty) {
      setDifficulty(savedDifficulty);
    }
    const savedHistory = localStorage.getItem('csme_history');
    if (savedHistory) {
      try {
        setExamHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
    const savedPlan = localStorage.getItem('csme_study_plan');
    if (savedPlan) {
      setSavedStudyPlan(savedPlan);
    }
    const savedSeenIds = localStorage.getItem('csme_seen_ids');
    if (savedSeenIds) {
      try {
        setSeenQuestionIds(JSON.parse(savedSeenIds));
      } catch (e) {
        console.error("Failed to parse seen IDs", e);
      }
    }
    const savedExam = localStorage.getItem('csme_saved_exam');
    if (savedExam) {
      try {
        setSavedExamState(JSON.parse(savedExam));
      } catch (e) {
        console.error("Failed to parse saved exam", e);
      }
    }
    const savedStats = localStorage.getItem('csme_user_stats');
    if (savedStats) {
      try {
        setUserStats(JSON.parse(savedStats));
      } catch (e) {
        console.error("Failed to parse stats", e);
      }
    }
    const savedSettings = localStorage.getItem('csme_user_settings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
    
    // Simulate initial loading for better UX
    const timer = setTimeout(() => setIsInitialLoad(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const mocks: LeaderboardEntry[] = [
      { id: '1', name: 'Juan Dela Cruz', points: 12500, level: 15 },
      { id: '2', name: 'Maria Santos', points: 10200, level: 12 },
      { id: '3', name: 'Jose Rizal', points: 9800, level: 11 },
      { id: '4', name: 'Elena Gilbert', points: 8500, level: 10 },
      { id: '5', name: 'Stefan Salvatore', points: 7200, level: 9 },
      { id: 'current', name: 'You (Scholar)', points: userStats.points, level: userStats.level, isCurrentUser: true }
    ].sort((a, b) => b.points - a.points);
    setLeaderboard(mocks);
  }, [userStats.points, userStats.level]);

  // Save difficulty to localStorage
  useEffect(() => {
    localStorage.setItem('csme_difficulty', difficulty);
  }, [difficulty]);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('csme_history', JSON.stringify(examHistory));
  }, [examHistory]);

  // Save study plan to localStorage
  useEffect(() => {
    if (savedStudyPlan) {
      localStorage.setItem('csme_study_plan', savedStudyPlan);
    }
  }, [savedStudyPlan]);

  // Save seen IDs to localStorage
  useEffect(() => {
    localStorage.setItem('csme_seen_ids', JSON.stringify(seenQuestionIds));
  }, [seenQuestionIds]);

  useEffect(() => {
    localStorage.setItem('csme_user_stats', JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem('csme_user_settings', JSON.stringify(settings));
    // Apply theme
    if (settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  // Auto-save exam state
  useEffect(() => {
    if (isExamActive && questions.length > 0) {
      const state: SavedExamState = {
        questions,
        currentQuestionIndex,
        testResults,
        timeLeft,
        category: currentCategory,
        difficulty
      };
      localStorage.setItem('csme_saved_exam', JSON.stringify(state));
    }
  }, [isExamActive, questions, currentQuestionIndex, testResults, timeLeft, currentCategory, difficulty]);

  const endExam = (finalResults: TestResult[]) => {
    setIsExamActive(false);
    setIsExamFinished(true);
    setIsTimerRunning(false);
    setHint(null);
    setSelectedAnswer(null);
    setShowFeedback(false);
    localStorage.removeItem('csme_saved_exam');
    setSavedExamState(null);
    saveToHistory(finalResults);
    generateAnalytics(finalResults);
    awardPoints(finalResults);
  };

  // Timer Logic
  useEffect(() => {
    if (isTimerRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      
      if (isExamActive) {
        // Auto-finish exam when time runs out
        const remainingResults: TestResult[] = [...testResults];
        
        // Process current and all remaining questions
        for (let i = currentQuestionIndex; i < questions.length; i++) {
          const q = questions[i];
          const isCurrent = i === currentQuestionIndex;
          remainingResults.push({
            question: q.question,
            userAnswer: (isCurrent && selectedAnswer) ? selectedAnswer : 'No Answer',
            correctAnswer: q.correctAnswer,
            isCorrect: (isCurrent && selectedAnswer) ? selectedAnswer === q.correctAnswer : false,
            category: q.category
          });
        }
        
        setTestResults(remainingResults);
        endExam(remainingResults);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, timeLeft, isExamActive, questions, currentQuestionIndex, selectedAnswer, testResults]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startExam = async (category: string) => {
    setLoading(true);
    setLoadingMessage("AI is crafting your custom exam questions...");
    setCurrentCategory(category);
    setIsExamFinished(false);
    setAnalytics(null);
    setTestResults([]);
    setHint(null);
    setSelectedAnswer(null);
    setShowFeedback(false);
    localStorage.removeItem('csme_saved_exam');
    setSavedExamState(null);
    
    try {
      // Always use AI generation which has internal fallback to bank
      const qs = await geminiService.generateMockQuestions(category, difficulty, 10, seenQuestionIds);
      
      setQuestions(qs);
      
      // Add new question IDs to seen list
      const newIds = qs.map(q => q.id);
      setSeenQuestionIds(prev => {
        const updated = [...new Set([...prev, ...newIds])];
        // Keep only last 1000 to avoid bloat (bank is ~400)
        return updated.slice(-1000);
      });

      setCurrentQuestionIndex(0);
      setIsExamActive(true);
      
      // Set timer based on difficulty (e.g., 2 mins per question)
      const initialTime = qs.length * 120; 
      setTimeLeft(initialTime);
      setIsTimerRunning(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setLoadingMessage(null);
    }
  };

  const resumeExam = () => {
    if (!savedExamState) return;
    setQuestions(savedExamState.questions);
    setCurrentQuestionIndex(savedExamState.currentQuestionIndex);
    setTestResults(savedExamState.testResults);
    setTimeLeft(savedExamState.timeLeft);
    setCurrentCategory(savedExamState.category);
    setDifficulty(savedExamState.difficulty);
    setIsExamActive(true);
    setIsExamFinished(false);
    setIsTimerRunning(true);
    setActiveTab('exam');
  };

  const handleAnswerSelection = (answer: string) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    const currentQ = questions[currentQuestionIndex];
    const result: TestResult = {
      question: currentQ.question,
      userAnswer: selectedAnswer!,
      correctAnswer: currentQ.correctAnswer,
      isCorrect: selectedAnswer === currentQ.correctAnswer,
      category: currentQ.category
    };

    const newResults = [...testResults, result];
    setTestResults(newResults);

    if (currentQuestionIndex < questions.length - 1) {
      setHint(null);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      endExam(newResults);
    }
  };

  const awardPoints = (results: TestResult[]) => {
    const correctCount = results.filter(r => r.isCorrect).length;
    const basePoints = correctCount * 100;
    const difficultyBonus = difficulty === 'Hard' ? 1.5 : difficulty === 'Medium' ? 1.2 : 1;
    const speedBonus = timeLeft > (questions.length * 60) ? 200 : 0;
    const totalEarned = Math.round(basePoints * difficultyBonus) + speedBonus;

    setUserStats(prev => {
      const newPoints = prev.points + totalEarned;
      const newLevel = Math.floor(newPoints / 1000) + 1;
      
      // Check for badges
      const newBadges = [...prev.badges];
      const badgeDefinitions = [
        { id: 'first_exam', name: 'First Step', description: 'Completed your first mock exam', icon: '🎯' },
        { id: 'perfect_score', name: 'Perfect 10', description: 'Got a perfect score in an exam', icon: '🔥' },
        { id: 'numerical_master', name: 'Math Wizard', description: 'Mastered Numerical Reasoning', icon: '🧮' },
        { id: 'level_5', name: 'Dedicated Scholar', description: 'Reached Level 5', icon: '📜' }
      ];

      if (!newBadges.find(b => b.id === 'first_exam')) {
        newBadges.push({ ...badgeDefinitions[0], unlockedAt: new Date().toISOString() });
      }
      if (correctCount === results.length && !newBadges.find(b => b.id === 'perfect_score')) {
        newBadges.push({ ...badgeDefinitions[1], unlockedAt: new Date().toISOString() });
      }
      if (newLevel >= 5 && !newBadges.find(b => b.id === 'level_5')) {
        newBadges.push({ ...badgeDefinitions[3], unlockedAt: new Date().toISOString() });
      }

      return {
        ...prev,
        points: newPoints,
        level: newLevel,
        badges: newBadges,
        streak: prev.streak + 1 // Simplified streak
      };
    });
  };

  const saveToHistory = (results: TestResult[]) => {
    const correctCount = results.filter(r => r.isCorrect).length;
    const correctCats: Record<string, number> = {};
    const incorrectCats: Record<string, number> = {};

    results.forEach(r => {
      if (r.isCorrect) {
        correctCats[r.category] = (correctCats[r.category] || 0) + 1;
      } else {
        incorrectCats[r.category] = (incorrectCats[r.category] || 0) + 1;
      }
    });

    const newEntry: ExamHistory = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      category: questions[0]?.category || 'Mixed',
      difficulty,
      score: correctCount,
      total: results.length,
      correctCategories: correctCats,
      incorrectCategories: incorrectCats,
      results
    };

    setExamHistory(prev => [newEntry, ...prev].slice(0, 20)); // Keep last 20
  };

  const getHint = async () => {
    setHintLoading(true);
    try {
      const currentQ = questions[currentQuestionIndex];
      const h = await geminiService.getSocraticHint(currentQ.question, currentQ.options);
      setHint(h || 'No hint available.');
    } catch (error) {
      console.error(error);
      setHint('Failed to get hint. Please try again.');
    } finally {
      setHintLoading(false);
    }
  };

  const getExplanation = async (question: string, userAnswer: string, correctAnswer: string) => {
    return await geminiService.getExplanation(question, userAnswer, correctAnswer);
  };

  const generateAnalytics = async (results: TestResult[]) => {
    setAnalyticsLoading(true);
    try {
      // Simplify results for faster AI processing
      const summary = results.map(r => ({
        category: r.category,
        isCorrect: r.isCorrect
      }));
      const analysis = await geminiService.analyzePerformance(summary);
      setAnalytics(analysis || 'Analysis failed.');
      if (analysis) {
        setSavedStudyPlan(analysis);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const Skeleton = ({ className }: { className?: string }) => (
    <div className={cn("animate-pulse bg-slate-200 dark:bg-slate-800 rounded-xl", className)} />
  );

  const NavItem = ({ id, icon: Icon, label }: { id: AppTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={cn(
        "flex flex-col items-center justify-center p-2 md:p-3 rounded-xl md:rounded-2xl transition-all duration-300 gap-0.5 md:gap-1 flex-1 md:flex-none",
        activeTab === id 
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
      )}
    >
      <Icon size={18} className="md:w-5 md:h-5" />
      <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-center">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
      {/* Sidebar Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 md:relative md:w-24 bg-white dark:bg-slate-900 border-t md:border-t-0 md:border-r border-slate-200 dark:border-slate-800 p-2 md:p-4 flex md:flex-col justify-center md:justify-start gap-4 md:gap-6 z-50">
        <div className="hidden md:flex items-center justify-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-200">
            <Shield size={32} strokeWidth={2.5} />
          </div>
        </div>
        <NavItem id="dashboard" icon={BarChart3} label="Stats" />
        <NavItem id="exam" icon={BookOpen} label="Exam" />
        <NavItem id="tutorials" icon={Library} label="Study" />
        <NavItem id="leaderboard" icon={Trophy} label="Rank" />
        <NavItem id="settings" icon={Settings} label="Settings" />
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 overflow-y-auto max-w-5xl mx-auto w-full">
        <AnimatePresence mode="popLayout">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="space-y-8"
            >
              <header className="px-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-200 shrink-0">
                      <Shield size={28} className="md:hidden" />
                      <Shield size={40} className="hidden md:block" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h1 className="text-2xl md:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight uppercase">THE CIVIL SERVICE MOCK EXAM AI</h1>
                      <p className="text-indigo-600 mt-1 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em]">BY CGPALABS</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="glass-card px-4 py-2 flex items-center gap-3 border-indigo-100">
                      {isInitialLoad ? (
                        <Skeleton className="w-10 h-10 rounded-full" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-100">
                          {userStats.level}
                        </div>
                      )}
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Level</p>
                        {isInitialLoad ? (
                          <Skeleton className="h-4 w-16 mt-1" />
                        ) : (
                          <p className="text-sm font-bold text-slate-900">{userStats.points.toLocaleString()} XP</p>
                        )}
                      </div>
                    </div>
                    <div className="glass-card px-4 py-2 flex items-center gap-3 border-amber-100">
                      {isInitialLoad ? (
                        <Skeleton className="w-10 h-10 rounded-full" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-100">
                          <Flame size={20} />
                        </div>
                      )}
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Streak</p>
                        {isInitialLoad ? (
                          <Skeleton className="h-4 w-12 mt-1" />
                        ) : (
                          <p className="text-sm font-bold text-slate-900">{userStats.streak} Days</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest">
                  <Sparkles size={12} className="md:w-3.5 md:h-3.5" /> 400+ Questions Loaded
                </div>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-display font-bold flex items-center gap-2">
                      <BarChart3 size={20} className="text-indigo-600" /> Performance History
                    </h2>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Last 10 Exams</div>
                  </div>
                  <div className="h-[250px] w-full">
                    {isInitialLoad ? (
                      <div className="h-full flex flex-col gap-4">
                        <Skeleton className="h-full w-full" />
                      </div>
                    ) : examHistory.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={[...examHistory].reverse().slice(-10)}>
                          <defs>
                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="date" 
                            tick={{ fontSize: 10, fill: '#94a3b8' }}
                            tickFormatter={(str) => new Date(str).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                          />
                          <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                            itemStyle={{ fontWeight: 'bold', color: '#4f46e5' }}
                            labelStyle={{ marginBottom: '4px', color: '#64748b', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="score" 
                            stroke="#4f46e5" 
                            strokeWidth={4} 
                            dot={{ r: 6, fill: '#4f46e5', strokeWidth: 3, stroke: '#fff' }}
                            activeDot={{ r: 8, strokeWidth: 0 }}
                            animationDuration={1500}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                        No exam data yet. Start your first test!
                      </div>
                    )}
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                    <Award size={20} className="text-indigo-600" /> Mastery Levels
                  </h2>
                  <div className="h-[250px] w-full">
                    {isInitialLoad ? (
                      <div className="h-full space-y-4">
                        {[1, 2, 3, 4, 5].map(i => (
                          <div key={i} className="flex items-center gap-4">
                            <Skeleton className="h-3 w-16" />
                            <Skeleton className="h-4 flex-1" />
                          </div>
                        ))}
                      </div>
                    ) : examHistory.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart 
                          layout="vertical"
                          data={[
                            { name: 'Gen Info', score: Math.round((examHistory.reduce((acc, curr) => acc + (curr.correctCategories['General Information'] || 0), 0) / Math.max(1, examHistory.reduce((acc, curr) => acc + ((curr.correctCategories['General Information'] || 0) + (curr.incorrectCategories['General Information'] || 0)), 0))) * 100) },
                            { name: 'Numerical', score: Math.round((examHistory.reduce((acc, curr) => acc + (curr.correctCategories['Numerical Reasoning'] || 0), 0) / Math.max(1, examHistory.reduce((acc, curr) => acc + ((curr.correctCategories['Numerical Reasoning'] || 0) + (curr.incorrectCategories['Numerical Reasoning'] || 0)), 0))) * 100) },
                            { name: 'Verbal', score: Math.round((examHistory.reduce((acc, curr) => acc + (curr.correctCategories['Verbal Ability'] || 0), 0) / Math.max(1, examHistory.reduce((acc, curr) => acc + ((curr.correctCategories['Verbal Ability'] || 0) + (curr.incorrectCategories['Verbal Ability'] || 0)), 0))) * 100) },
                            { name: 'Constitution', score: Math.round((examHistory.reduce((acc, curr) => acc + (curr.correctCategories['Philippine Constitution'] || 0), 0) / Math.max(1, examHistory.reduce((acc, curr) => acc + ((curr.correctCategories['Philippine Constitution'] || 0) + (curr.incorrectCategories['Philippine Constitution'] || 0)), 0))) * 100) },
                            { name: 'Math', score: Math.round((examHistory.reduce((acc, curr) => acc + (curr.correctCategories['Mathematics'] || 0), 0) / Math.max(1, examHistory.reduce((acc, curr) => acc + ((curr.correctCategories['Mathematics'] || 0) + (curr.incorrectCategories['Mathematics'] || 0)), 0))) * 100) },
                            { name: 'Grammar', score: Math.round((examHistory.reduce((acc, curr) => acc + (curr.correctCategories['English Grammar'] || 0), 0) / Math.max(1, examHistory.reduce((acc, curr) => acc + ((curr.correctCategories['English Grammar'] || 0) + (curr.incorrectCategories['English Grammar'] || 0)), 0))) * 100) },
                            { name: 'Vocab', score: Math.round((examHistory.reduce((acc, curr) => acc + (curr.correctCategories['English Vocabulary'] || 0), 0) / Math.max(1, examHistory.reduce((acc, curr) => acc + ((curr.correctCategories['English Vocabulary'] || 0) + (curr.incorrectCategories['English Vocabulary'] || 0)), 0))) * 100) },
                          ]}
                          margin={{ left: -20 }}
                        >
                          <XAxis type="number" domain={[0, 100]} hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={10} width={70} />
                          <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white p-2 rounded-lg shadow-xl border border-slate-50">
                                    <p className="text-xs font-bold text-indigo-600">{payload[0].value}% Mastery</p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={16}>
                            {
                              [0, 1, 2, 3, 4, 5, 6].map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={['#4f46e5', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1', '#f43f5e'][index]} />
                              ))
                            }
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                        Complete exams to see mastery.
                      </div>
                    )}
                  </div>
                  <div className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-2">
                    {[
                      { name: 'Gen Info', color: 'bg-indigo-600' },
                      { name: 'Numerical', color: 'bg-violet-500' },
                      { name: 'Verbal', color: 'bg-pink-500' },
                      { name: 'Constitution', color: 'bg-amber-500' },
                      { name: 'Math', color: 'bg-emerald-500' },
                      { name: 'Grammar', color: 'bg-indigo-500' },
                      { name: 'Vocab', color: 'bg-rose-500' },
                    ].map((cat) => (
                      <div key={cat.name} className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-500">
                        <div className={cn("w-2 h-2 rounded-full", cat.color)} />
                        {cat.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <div className="glass-card p-4 md:p-6 flex flex-col justify-between">
                  <div className="bg-emerald-100 text-emerald-700 w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4">
                    <CheckCircle2 size={20} className="md:w-6 md:h-6" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">Total Correct</p>
                    <p className="text-2xl md:text-3xl font-display font-bold text-slate-900 mt-1">
                      {examHistory.reduce((acc, curr) => acc + curr.score, 0)}
                    </p>
                  </div>
                </div>
                
                <div className="glass-card p-4 md:p-6 flex flex-col justify-between">
                  <div className="bg-indigo-100 text-indigo-700 w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4">
                    <History size={20} className="md:w-6 md:h-6" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">Exams Taken</p>
                    <p className="text-2xl md:text-3xl font-display font-bold text-slate-900 mt-1">{examHistory.length}</p>
                  </div>
                </div>

                <div className="glass-card p-4 md:p-6 flex flex-col justify-between">
                  <div className="bg-amber-100 text-amber-700 w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4">
                    <Award size={20} className="md:w-6 md:h-6" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">Avg Score</p>
                    <p className="text-2xl md:text-3xl font-display font-bold text-slate-900 mt-1">
                      {examHistory.length > 0 
                        ? Math.round((examHistory.reduce((acc, curr) => acc + (curr.score/curr.total), 0) / examHistory.length) * 100)
                        : 0}%
                    </p>
                  </div>
                </div>

                <div className="glass-card p-4 md:p-6 flex flex-col justify-between">
                  <div className="bg-rose-100 text-rose-700 w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4">
                    <XCircle size={20} className="md:w-6 md:h-6" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">Weak Area</p>
                    <p className="text-sm md:text-base font-display font-bold text-slate-900 mt-1 truncate">
                      {(() => {
                        const weakAreas: Record<string, number> = {};
                        examHistory.forEach(h => {
                          Object.entries(h.incorrectCategories).forEach(([cat, count]) => {
                            weakAreas[cat] = (weakAreas[cat] || 0) + count;
                          });
                        });
                        const sorted = Object.entries(weakAreas).sort((a, b) => b[1] - a[1]);
                        return sorted.length > 0 ? sorted[0][0] : 'None yet';
                      })()}
                    </p>
                  </div>
                </div>
              </div>

              {isInitialLoad ? (
                <div className="glass-card p-6">
                  <Skeleton className="h-6 w-48 mb-6" />
                  <div className="flex flex-wrap gap-4">
                    {[1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-40" />)}
                  </div>
                </div>
              ) : userStats.badges.length > 0 && (
                <div className="glass-card p-6">
                  <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                    <Medal size={20} className="text-indigo-600" /> Recent Achievements
                  </h2>
                  <div className="flex flex-wrap gap-4">
                    {userStats.badges.map(badge => (
                      <motion.div 
                        key={badge.id}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm"
                      >
                        <div className="text-2xl">{badge.icon}</div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{badge.name}</p>
                          <p className="text-[10px] text-slate-500">{badge.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {isInitialLoad ? (
                <div className="glass-card p-8">
                  <Skeleton className="h-8 w-48 mb-6" />
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                  </div>
                </div>
              ) : examHistory.length > 0 && (
                <div className="glass-card p-4 md:p-8">
                  <h2 className="text-xl md:text-2xl font-display font-bold mb-4 md:mb-6 flex items-center gap-2">
                    <History className="text-indigo-600" /> Exam History
                  </h2>
                  <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
                    <table className="w-full text-left min-w-[500px] md:min-w-0">
                      <thead>
                        <tr className="text-slate-500 text-[10px] md:text-xs uppercase tracking-widest border-b border-slate-100">
                          <th className="pb-3 md:pb-4 font-bold">Date</th>
                          <th className="pb-3 md:pb-4 font-bold">Category</th>
                          <th className="pb-3 md:pb-4 font-bold">Difficulty</th>
                          <th className="pb-3 md:pb-4 font-bold text-right">Score</th>
                          <th className="pb-3 md:pb-4 font-bold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {examHistory.map((entry) => (
                          <tr key={entry.id} className="group hover:bg-slate-50/50 transition-colors">
                            <td className="py-3 md:py-4 text-xs md:text-sm text-slate-600 whitespace-nowrap">{entry.date}</td>
                            <td className="py-3 md:py-4 text-xs md:text-sm font-medium text-slate-900">{entry.category}</td>
                            <td className="py-3 md:py-4">
                              <span className={cn(
                                "px-1.5 md:px-2 py-0.5 md:py-1 rounded-md text-[9px] md:text-[10px] font-bold uppercase",
                                entry.difficulty === 'Easy' ? "bg-emerald-50 text-emerald-600" :
                                entry.difficulty === 'Medium' ? "bg-amber-50 text-amber-600" :
                                "bg-rose-50 text-rose-600"
                              )}>
                                {entry.difficulty}
                              </span>
                            </td>
                            <td className="py-3 md:py-4 text-xs md:text-sm font-bold text-slate-900 text-right">
                              {entry.score} / {entry.total}
                            </td>
                            <td className="py-3 md:py-4 text-right">
                              <button 
                                onClick={() => setSelectedHistoryExam(entry)}
                                className="text-[10px] md:text-xs font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-wider"
                              >
                                Review
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {savedStudyPlan && (
                <div className="glass-card p-8 prose prose-slate max-w-none border-l-4 border-l-indigo-500">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-display font-bold flex items-center gap-2 m-0">
                      <Sparkles className="text-indigo-600" /> Your Custom Study Plan
                    </h2>
                    <button 
                      onClick={() => { setSavedStudyPlan(null); localStorage.removeItem('civicmind_study_plan'); }}
                      className="text-xs font-bold text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      Clear Plan
                    </button>
                  </div>
                  <Markdown>{savedStudyPlan}</Markdown>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-4 md:p-8">
                  {isInitialLoad ? (
                    <div className="space-y-6">
                      <div className="flex justify-between">
                        <Skeleton className="h-6 w-40" />
                        <Skeleton className="h-6 w-24" />
                      </div>
                      <div className="space-y-3">
                        {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <h2 className="text-lg md:text-xl font-display font-bold">Quick Start Mock Exam</h2>
                        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg md:rounded-xl self-start sm:self-auto">
                          {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((d) => (
                            <button
                              key={d}
                              onClick={() => setDifficulty(d)}
                              className={cn(
                                "px-2 md:px-3 py-1 text-[10px] md:text-xs font-bold rounded-md md:rounded-lg transition-all",
                                difficulty === d 
                                  ? "bg-white text-indigo-600 shadow-sm" 
                                  : "text-slate-500 hover:text-slate-700"
                              )}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2 md:space-y-3">
                        <button
                          onClick={() => { setActiveTab('exam'); startExam('Mixed'); }}
                          className="w-full flex items-center justify-between p-3 md:p-4 rounded-lg md:rounded-xl border border-indigo-200 bg-indigo-50/50 dark:border-indigo-900/40 hover:border-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <Sparkles size={18} className="text-indigo-600" />
                            <span className="text-sm md:text-base font-bold text-indigo-900 dark:text-indigo-100">Mixed / Random AI Exam</span>
                          </div>
                          <ChevronRight size={16} className="text-indigo-400 group-hover:text-indigo-600 transition-colors md:w-5 md:h-5" />
                        </button>
                        {['General Information', 'Numerical Reasoning', 'Verbal Ability', 'Philippine Constitution', 'English Grammar', 'English Vocabulary'].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => { setActiveTab('exam'); startExam(cat); }}
                            className="w-full flex items-center justify-between p-3 md:p-4 rounded-lg md:rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all group"
                          >
                            <span className="text-sm md:text-base font-medium text-slate-700 dark:text-slate-200">{cat}</span>
                            <ChevronRight size={16} className="text-slate-400 group-hover:text-indigo-600 transition-colors md:w-5 md:h-5" />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <div className="glass-card p-4 md:p-8 bg-indigo-900 text-white border-none overflow-hidden relative">
                  {isInitialLoad ? (
                    <div className="space-y-6">
                      <Skeleton className="h-6 w-32 bg-indigo-800" />
                      <Skeleton className="h-20 w-full bg-indigo-800" />
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10 rounded-full bg-indigo-800" />
                        <div className="space-y-2">
                          <Skeleton className="h-3 w-20 bg-indigo-800" />
                          <Skeleton className="h-3 w-32 bg-indigo-800" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Sparkles size={120} />
                      </div>
                      <h2 className="text-lg md:text-xl font-display font-bold mb-3 md:mb-4 flex items-center gap-2">
                        <Bot size={20} className="text-indigo-300" /> AI Tutor Tip
                      </h2>
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="text-indigo-100 text-sm md:text-base leading-relaxed italic relative z-10"
                      >
                        "Focus on the 'Why' behind the law, not just the 'What'. Civil service exams test your ability to apply regulations to real-world administrative scenarios."
                      </motion.p>
                      <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-indigo-800 flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-indigo-700 flex items-center justify-center shrink-0">
                          <Bot size={16} className="md:w-5 md:h-5" />
                        </div>
                        <div>
                          <p className="text-xs md:text-sm font-bold">CSME AI</p>
                          <p className="text-[10px] md:text-xs text-indigo-300">Your Socratic Guide by CGPalabs</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'tutorials' && (
            <motion.div
              key="tutorials"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="space-y-8"
            >
              <header className="px-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">STUDY GUIDE & TUTORIALS</h1>
                  <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">Master every subject of the Civil Service Exam with our comprehensive tutorials and expert strategies.</p>
                </div>
                {selectedTutorial && (
                  <button 
                    onClick={() => setSelectedTutorial(null)}
                    className="flex items-center gap-2 text-indigo-600 font-bold hover:underline self-start md:self-auto"
                  >
                    <ArrowLeft size={18} /> Back to Library
                  </button>
                )}
              </header>

              <AnimatePresence mode="wait">
                {!selectedTutorial ? (
                  <motion.div
                    key="tutorial-list"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.1, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    {/* General Exam Strategy */}
                    <div className="glass-card p-6 md:p-8 border-indigo-100 dark:border-indigo-900/30 col-span-1 md:col-span-2">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 dark:shadow-none">
                          <Zap size={24} />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-slate-900 dark:text-white">How to Answer the Exam</h2>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Expert strategies for success</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <h3 className="font-bold text-indigo-600 dark:text-indigo-400 text-sm uppercase tracking-wider">Time Management</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Don't spend more than 1 minute per question. If stuck, mark it and move on. Return to it later if time permits.</p>
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-bold text-indigo-600 dark:text-indigo-400 text-sm uppercase tracking-wider">Process of Elimination</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Cross out obviously wrong answers first. This increases your chances of picking the correct one from the remaining choices.</p>
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-bold text-indigo-600 dark:text-indigo-400 text-sm uppercase tracking-wider">Read Carefully</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Watch out for "NOT", "EXCEPT", and "ALWAYS". These words change the entire meaning of the question.</p>
                        </div>
                      </div>
                    </div>

                    {/* Subject Specific Tutorials */}
                    {[
                      {
                        title: "General Information",
                        icon: Shield,
                        color: "bg-blue-500",
                        content: "Focus on the 1987 Philippine Constitution, RA 6713 (Code of Conduct), Peace and Human Rights, and Environmental issues."
                      },
                      {
                        title: "Numerical Reasoning",
                        icon: BrainCircuit,
                        color: "bg-violet-500",
                        content: "Master basic arithmetic, percentages, ratios, and simple algebra. Practice word problems and data interpretation."
                      },
                      {
                        title: "Verbal Ability",
                        icon: TypeIcon,
                        color: "bg-pink-500",
                        content: "Improve reading comprehension by identifying the main idea. Study paragraph organization and logical reasoning."
                      },
                      {
                        title: "Philippine Constitution",
                        icon: Award,
                        color: "bg-amber-500",
                        content: "Study the Preamble, Bill of Rights (Article III), and the Three Branches of Government."
                      },
                      {
                        title: "Mathematics",
                        icon: HelpCircle,
                        color: "bg-emerald-500",
                        content: "Review geometry formulas, basic statistics, and algebraic expressions. Practice solving for 'x'."
                      },
                      {
                        title: "English Grammar",
                        icon: CheckCircle2,
                        color: "bg-indigo-500",
                        content: "Master subject-verb agreement, verb tenses, and correct usage of pronouns and prepositions."
                      },
                      {
                        title: "English Vocabulary",
                        icon: Sparkles,
                        color: "bg-rose-500",
                        content: "Expand your vocabulary through synonyms and antonyms. Practice analogies and context clues."
                      },
                      {
                        title: "Philippine History",
                        icon: History,
                        color: "bg-orange-500",
                        content: "A journey from pre-colonial times to the modern era. Key events, figures, and turning points."
                      },
                      {
                        title: "Current Events",
                        icon: Newspaper,
                        color: "bg-cyan-500",
                        content: "Stay updated with the latest news, government appointments, and global issues affecting the Philippines."
                      },
                      {
                        title: "General Principles of Law",
                        icon: Scale,
                        color: "bg-slate-700",
                        content: "Foundational legal concepts every civil servant must know, from due process to public trust."
                      }
                    ].map((tutorial, idx) => {
                      const isCompleted = userStats.completedTutorials?.includes(tutorial.title);
                      return (
                        <button 
                          key={idx} 
                          onClick={() => setSelectedTutorial(tutorial.title)}
                          className={cn(
                            "glass-card p-6 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all group text-left relative overflow-hidden",
                            isCompleted && "border-emerald-200 dark:border-emerald-900/30 bg-emerald-50/30 dark:bg-emerald-900/10"
                          )}
                        >
                          {isCompleted && (
                            <div className="absolute top-0 right-0 bg-emerald-500 text-white px-3 py-1 text-[10px] font-bold rounded-bl-lg flex items-center gap-1">
                              <CheckCircle2 size={10} /> COMPLETED
                            </div>
                          )}
                          <div className="flex items-start gap-4">
                            <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0 shadow-md", tutorial.color)}>
                              <tutorial.icon size={20} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{tutorial.title}</h3>
                                <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400 transition-transform group-hover:translate-x-1" />
                              </div>
                              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{tutorial.content}</p>
                              <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                                <span>{isCompleted ? "Review Tutorial" : "Start Learning"}</span>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="tutorial-detail"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.1, ease: "easeOut" }}
                    className="glass-card p-6 md:p-10 border-indigo-100 dark:border-indigo-900/30"
                  >
                    <div className="markdown-body prose dark:prose-invert max-w-none">
                      <Markdown>{TUTORIAL_DETAILS[selectedTutorial] || "Coming soon..."}</Markdown>
                    </div>

                    <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
                      {selectedTutorial === 'English Vocabulary' ? (
                        <div className="space-y-8">
                          <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                            <div className="relative z-10 space-y-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                                  <Brain size={20} />
                                </div>
                                <h3 className="text-2xl font-display font-bold">Vocabulary Mastery</h3>
                              </div>
                              <p className="text-indigo-100 max-w-xl">
                                Use our Spaced Repetition System (SRS) to memorize difficult words. The algorithm will schedule reviews based on how well you remember each word.
                              </p>
                            </div>
                          </div>
                          <VocabularySRS />
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-full flex items-center justify-center">
                              <Sparkles size={24} />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 dark:text-white">Mastered this subject?</h4>
                              <p className="text-sm text-slate-500">Complete the tutorial to earn 50 XP points!</p>
                            </div>
                          </div>
                          
                          {userStats.completedTutorials?.includes(selectedTutorial) ? (
                            <div className="flex items-center gap-2 text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-900/20 px-6 py-3 rounded-xl">
                              <CheckCircle2 size={20} /> Tutorial Completed!
                            </div>
                          ) : (
                            <button
                              onClick={() => completeTutorial(selectedTutorial)}
                              className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group"
                            >
                              Mark as Completed <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-amber-100">
                  <Trophy size={40} />
                </div>
                <h1 className="text-3xl font-display font-bold">Global Leaderboard</h1>
                <p className="text-slate-500">Compete with other scholars across the Philippines</p>
              </div>

              <div className="glass-card overflow-hidden border-none shadow-2xl shadow-indigo-100/50">
                <div className="bg-indigo-600 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl">
                        #?
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Your Rank</p>
                        <p className="text-lg font-bold">Keep studying to rank up!</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Total XP</p>
                      <p className="text-2xl font-display font-bold">{userStats.points.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-0">
                  {leaderboard.map((entry, index) => (
                    <div 
                      key={entry.id} 
                      className={cn(
                        "flex items-center justify-between p-6 border-b border-slate-50 last:border-0 transition-colors hover:bg-slate-50",
                        index === 0 && "bg-amber-50/30",
                        entry.isCurrentUser && "bg-indigo-50 border-l-4 border-l-indigo-600"
                      )}
                    >
                      <div className="flex items-center gap-6">
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                          index === 0 ? "bg-amber-400 text-white" :
                          index === 1 ? "bg-slate-300 text-white" :
                          index === 2 ? "bg-amber-600 text-white" :
                          "bg-slate-100 text-slate-500"
                        )}>
                          {index + 1}
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                            <Users size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{entry.name}</p>
                            <p className="text-xs text-slate-500">Level {entry.level}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-indigo-600">{entry.points.toLocaleString()} XP</p>
                        <div className="flex items-center gap-1 justify-end mt-1">
                          {[1, 2, 3].map(i => (
                            <Star key={i} size={10} className={index < 3 ? "text-amber-400 fill-amber-400" : "text-slate-200"} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 text-center space-y-2 border-indigo-100">
                  <Zap className="mx-auto text-indigo-600" size={32} />
                  <h3 className="font-bold">Daily Quests</h3>
                  <p className="text-xs text-slate-500">Complete 3 exams today to earn 500 bonus XP</p>
                </div>
                <div className="glass-card p-6 text-center space-y-2 border-emerald-100">
                  <Users className="mx-auto text-emerald-600" size={32} />
                  <h3 className="font-bold">Study Groups</h3>
                  <p className="text-xs text-slate-500">Coming soon: Join groups and compete together</p>
                </div>
                <div className="glass-card p-6 text-center space-y-2 border-amber-100">
                  <Star className="mx-auto text-amber-600" size={32} />
                  <h3 className="font-bold">Season Rewards</h3>
                  <p className="text-xs text-slate-500">Top 10 players this month get exclusive badges</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="space-y-8"
            >
              <header className="px-1">
                <h1 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-none">Settings</h1>
                <p className="text-slate-500 mt-2">Customize your learning experience</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Theme Settings */}
                <div className="glass-card p-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                      <Sun size={20} />
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900">Appearance</h2>
                      <p className="text-xs text-slate-500">Choose how the app looks</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {(['light', 'dark', 'system'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setSettings(prev => ({ ...prev, theme: t }))}
                        className={cn(
                          "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                          settings.theme === t 
                            ? "border-indigo-600 bg-indigo-50 text-indigo-600" 
                            : "border-slate-100 bg-white text-slate-500 hover:border-slate-200"
                        )}
                        aria-pressed={settings.theme === t}
                      >
                        {t === 'light' && <Sun size={20} />}
                        {t === 'dark' && <Moon size={20} />}
                        {t === 'system' && <Settings2 size={20} />}
                        <span className="text-[10px] font-bold uppercase tracking-wider">{t}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="glass-card p-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                      <Bell size={20} />
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900">Notifications</h2>
                      <p className="text-xs text-slate-500">Stay updated on your progress</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Bell size={18} className="text-slate-400" />
                      <span className="text-sm font-medium text-slate-700">Push Notifications</span>
                    </div>
                    <button
                      onClick={() => setSettings(prev => ({ ...prev, notifications: !prev.notifications }))}
                      className={cn(
                        "w-12 h-6 rounded-full transition-colors relative",
                        settings.notifications ? "bg-indigo-600" : "bg-slate-300"
                      )}
                      aria-label="Toggle notifications"
                    >
                      <div className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                        settings.notifications ? "left-7" : "left-1"
                      )} />
                    </button>
                  </div>
                </div>

                {/* Sound Settings */}
                <div className="glass-card p-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                      <Volume2 size={20} />
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900">Sound & Audio</h2>
                      <p className="text-xs text-slate-500">Manage audio feedback</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Volume2 size={18} className="text-slate-400" />
                      <span className="text-sm font-medium text-slate-700">Sound Effects</span>
                    </div>
                    <button
                      onClick={() => setSettings(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
                      className={cn(
                        "w-12 h-6 rounded-full transition-colors relative",
                        settings.soundEnabled ? "bg-indigo-600" : "bg-slate-300"
                      )}
                      aria-label="Toggle sound effects"
                    >
                      <div className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                        settings.soundEnabled ? "left-7" : "left-1"
                      )} />
                    </button>
                  </div>
                </div>

                {/* Accessibility Settings */}
                <div className="glass-card p-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
                      <TypeIcon size={20} />
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900">Accessibility</h2>
                      <p className="text-xs text-slate-500">Adjust text and readability</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Font Size</p>
                    <div className="grid grid-cols-3 gap-3">
                      {(['small', 'medium', 'large'] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => setSettings(prev => ({ ...prev, fontSize: s }))}
                          className={cn(
                            "px-4 py-2 rounded-xl border-2 transition-all text-xs font-bold uppercase tracking-wider",
                            settings.fontSize === s 
                              ? "border-indigo-600 bg-indigo-50 text-indigo-600" 
                              : "border-slate-100 bg-white text-slate-500 hover:border-slate-200"
                          )}
                          aria-pressed={settings.fontSize === s}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 bg-indigo-600 text-white text-center space-y-4">
                <Shield size={40} className="mx-auto text-indigo-200" />
                <h3 className="text-xl font-display font-bold">Privacy & Security</h3>
                <p className="text-indigo-100 text-sm max-w-md mx-auto">Your data is stored locally on your device. We don't track your personal information or store your exam results on our servers.</p>
                <button 
                  onClick={() => {
                    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
                      localStorage.clear();
                      window.location.reload();
                    }
                  }}
                  className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  Reset All Data
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'exam' && (
            <motion.div
              key="exam"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="space-y-6"
            >
              {!isExamActive ? (
                isExamFinished ? (
                  <ResultsSummary 
                    results={testResults}
                    difficulty={difficulty}
                    timeLeft={timeLeft}
                    totalQuestions={questions.length}
                    analytics={analytics}
                    analyticsLoading={analyticsLoading}
                    onRestart={() => setIsExamFinished(false)}
                    onGetExplanation={getExplanation}
                  />
                ) : (
                  <div className="text-center py-20 space-y-6">
                    <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                      <BookOpen size={40} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold">Ready for a Mock Exam?</h2>
                    <p className="text-slate-500 max-w-md mx-auto text-sm md:text-base px-4">Select a category and difficulty to begin your timed mock test. Our AI will guide you with hints if you get stuck.</p>
                    
                    {savedExamState && (
                      <div className="max-w-md mx-auto w-full px-4">
                        <button 
                          onClick={resumeExam}
                          className="w-full flex items-center justify-between p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-200 hover:bg-indigo-100 transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200">
                              <PlayCircle size={24} />
                            </div>
                            <div className="text-left">
                              <p className="text-sm font-bold text-indigo-900">Resume Previous Exam</p>
                              <p className="text-[10px] text-indigo-600 uppercase font-bold tracking-wider">
                                {savedExamState.category} • {savedExamState.testResults.length}/{savedExamState.questions.length} Questions
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="text-indigo-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    )}
                    
                      <div className="flex flex-col items-center gap-3 md:gap-4 px-2">
                        <div className="flex items-center gap-2 md:gap-3 bg-white p-1.5 md:p-2 rounded-xl md:rounded-2xl border border-slate-200 shadow-sm w-full max-w-xs md:max-w-none justify-center">
                          <Settings2 size={16} className="text-slate-400 ml-1 md:ml-2" />
                          <span className="text-xs md:text-sm font-bold text-slate-600 mr-1 md:mr-2">Difficulty:</span>
                          {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((d) => (
                            <button
                              key={d}
                              onClick={() => setDifficulty(d)}
                              className={cn(
                                "px-3 md:px-4 py-1.5 md:py-2 text-[10px] md:text-sm font-bold rounded-lg md:rounded-xl transition-all",
                                difficulty === d 
                                  ? "bg-indigo-600 text-white shadow-md" 
                                  : "text-slate-500 hover:bg-slate-100"
                              )}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap justify-center gap-2 md:gap-4 px-2">
                        <button 
                          onClick={() => startExam('Mixed')} 
                          className="btn-primary bg-gradient-to-r from-indigo-600 to-violet-600 text-xs md:text-sm px-4 md:px-6 py-2 md:py-3 shadow-lg shadow-indigo-200"
                          aria-label="Start Mixed Random exam"
                        >
                          <Sparkles size={16} className="inline mr-2" /> Mixed / Random
                        </button>
                        {['General Information', 'Numerical Reasoning', 'Verbal Ability', 'Philippine Constitution', 'Mathematics', 'English Grammar', 'English Vocabulary'].map((cat) => (
                          <button 
                            key={cat} 
                            onClick={() => startExam(cat)} 
                            className="btn-primary text-xs md:text-sm px-4 md:px-6 py-2 md:py-3"
                            aria-label={`Start ${cat} exam`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                )
              ) : (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <button onClick={() => { setIsExamActive(false); setIsTimerRunning(false); }} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 text-sm md:text-base self-start md:self-auto">
                      <ArrowLeft size={18} /> Exit Exam
                    </button>
                    
                    {/* Enhanced Timer UI */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 w-full md:w-auto">
                      <div className={cn(
                        "flex items-center gap-2 md:gap-3 px-4 md:px-6 py-1.5 md:py-2 rounded-xl md:rounded-2xl border-2 transition-all duration-300 w-full sm:w-auto justify-center",
                        timeLeft < 30 ? "bg-rose-100 border-rose-400 text-rose-700 animate-pulse shadow-lg shadow-rose-200" :
                        timeLeft < 60 ? "bg-rose-50 border-rose-200 text-rose-600 animate-pulse" : 
                        "bg-white border-slate-200 text-slate-700"
                      )}>
                        <Timer size={18} className={cn("md:w-5 md:h-5", isTimerRunning ? "animate-spin-slow" : "")} />
                        <span className="text-lg md:text-xl font-display font-bold tabular-nums">
                          {formatTime(timeLeft)}
                        </span>
                        <div className="flex items-center gap-1 border-l border-slate-200 pl-2 md:pl-3 ml-1">
                          <button 
                            onClick={() => setIsTimerRunning(!isTimerRunning)}
                            className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                            title={isTimerRunning ? "Pause" : "Resume"}
                          >
                            {isTimerRunning ? <Pause size={14} className="md:w-4 md:h-4" /> : <Play size={14} className="md:w-4 md:h-4" />}
                          </button>
                          <button 
                            onClick={() => {
                              const initialTime = questions.length * 120;
                              setTimeLeft(initialTime);
                              setIsTimerRunning(false);
                            }}
                            className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Reset Timer"
                          >
                            <RotateCcw size={14} className="md:w-4 md:h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="px-4 py-1.5 bg-slate-200 rounded-full text-[10px] md:text-xs font-bold text-slate-600 uppercase tracking-widest w-full sm:w-auto text-center">
                        Question {currentQuestionIndex + 1} of {questions.length}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-8">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                      className="h-full bg-indigo-600"
                    />
                  </div>

                  <div className="glass-card p-4 md:p-8">
                    <h3 className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed mb-6 md:mb-8">
                      {questions[currentQuestionIndex].question}
                    </h3>

                    <div className="grid grid-cols-1 gap-3 md:gap-4">
                      {Object.entries(questions[currentQuestionIndex].options).map(([key, value]) => {
                        const isSelected = selectedAnswer === key;
                        const isCorrect = questions[currentQuestionIndex].correctAnswer === key;
                        
                        return (
                          <button
                            key={key}
                            onClick={() => handleAnswerSelection(key)}
                            disabled={showFeedback}
                            className={cn(
                              "flex items-center gap-3 md:gap-4 p-3 md:p-5 rounded-xl md:rounded-2xl border-2 transition-all text-left group",
                              !showFeedback && "border-slate-100 hover:border-indigo-600 hover:bg-indigo-50",
                              showFeedback && isCorrect && "border-emerald-500 bg-emerald-50",
                              showFeedback && isSelected && !isCorrect && "border-rose-500 bg-rose-50",
                              showFeedback && !isSelected && !isCorrect && "border-slate-100 opacity-50"
                            )}
                          >
                            <span className={cn(
                              "w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center font-bold transition-colors text-sm md:text-base",
                              !showFeedback && "bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white",
                              showFeedback && isCorrect && "bg-emerald-500 text-white",
                              showFeedback && isSelected && !isCorrect && "bg-rose-500 text-white",
                              showFeedback && !isSelected && !isCorrect && "bg-slate-100"
                            )}>
                              {key}
                            </span>
                            <span className={cn(
                              "flex-1 font-medium text-sm md:text-base",
                              !showFeedback && "text-slate-700",
                              showFeedback && isCorrect && "text-emerald-700",
                              showFeedback && isSelected && !isCorrect && "text-rose-700",
                              showFeedback && !isSelected && !isCorrect && "text-slate-400"
                            )}>
                              {value}
                            </span>
                            {showFeedback && isCorrect && <CheckCircle2 className="text-emerald-500" size={18} />}
                            {showFeedback && isSelected && !isCorrect && <XCircle className="text-rose-500" size={18} />}
                          </button>
                        );
                      })}
                    </div>

                    {showFeedback && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 md:mt-8 p-4 md:p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl md:rounded-2xl border border-slate-100 dark:border-slate-800"
                      >
                        <div className="flex items-start gap-3 md:gap-4">
                          <div className={cn(
                            "w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0",
                            selectedAnswer === questions[currentQuestionIndex].correctAnswer ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                          )}>
                            {selectedAnswer === questions[currentQuestionIndex].correctAnswer ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm md:text-base">
                              {selectedAnswer === questions[currentQuestionIndex].correctAnswer ? "Correct!" : "Incorrect"}
                            </h4>
                            <div className="space-y-3">
                              <div className="flex items-center gap-2 text-xs md:text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                                <Sparkles size={14} />
                                Detailed Explanation
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm leading-relaxed bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                                {questions[currentQuestionIndex].explanation}
                              </p>
                              {selectedAnswer !== questions[currentQuestionIndex].correctAnswer && (
                                <p className="text-[10px] md:text-xs text-slate-500 italic">
                                  Tip: The correct answer is <span className="font-bold text-emerald-600">{questions[currentQuestionIndex].correctAnswer}</span>.
                                </p>
                              )}
                            </div>
                          </div>
                          <button 
                            onClick={nextQuestion}
                            className="btn-primary p-2 rounded-lg self-start"
                          >
                            <ArrowRight size={18} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
                      <button 
                        onClick={getHint}
                        disabled={hintLoading}
                        className="flex items-center gap-2 text-indigo-600 font-bold hover:underline disabled:opacity-50 text-sm md:text-base"
                      >
                        {hintLoading ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            <span>AI is thinking...</span>
                          </>
                        ) : (
                          <>
                            <HelpCircle size={18} className="md:w-5 md:h-5" /> 
                            <span className="hidden sm:inline">Need a Socratic Hint?</span>
                            <span className="sm:hidden">Get Hint</span>
                          </>
                        )}
                      </button>
                    </div>

                    <AnimatePresence>
                      {hint && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-6 p-6 bg-amber-50 border border-amber-100 rounded-2xl text-amber-900 italic overflow-hidden"
                        >
                          <div className="flex gap-3">
                            <Bot className="text-amber-600 shrink-0" size={20} />
                            <p>{hint}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-white/40 backdrop-blur-[2px] z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white p-8 rounded-[2rem] shadow-2xl flex flex-col items-center gap-6 max-w-sm w-full text-center border border-slate-100"
          >
            <div className="relative">
              <div className="w-16 h-16 border-4 border-indigo-100 rounded-full animate-pulse" />
              <Loader2 className="animate-spin text-indigo-600 absolute inset-0 m-auto" size={32} />
            </div>
            <div className="space-y-2">
              <p className="font-display font-bold text-slate-900 text-lg uppercase tracking-tight">
                {loadingMessage || "AI is thinking..."}
              </p>
              <p className="text-slate-500 text-xs font-medium leading-relaxed">
                This might take a few seconds as we process your request with our advanced language models.
              </p>
            </div>
          </motion.div>
        </div>
      )}
      {/* Review Modal */}
      <AnimatePresence>
        {selectedHistoryExam && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
                <div>
                  <h2 className="text-xl font-display font-bold">Exam Review</h2>
                  <p className="text-xs text-indigo-100 uppercase tracking-widest font-bold mt-1">
                    {selectedHistoryExam.category} • {selectedHistoryExam.date}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedHistoryExam(null)}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score</p>
                    <p className="text-xl font-bold text-slate-900">{selectedHistoryExam.score} / {selectedHistoryExam.total}</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Difficulty</p>
                    <p className="text-xl font-bold text-slate-900">{selectedHistoryExam.difficulty}</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accuracy</p>
                    <p className="text-xl font-bold text-slate-900">{Math.round((selectedHistoryExam.score / selectedHistoryExam.total) * 100)}%</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
                    <p className={cn(
                      "text-xl font-bold",
                      (selectedHistoryExam.score / selectedHistoryExam.total) >= 0.75 ? "text-emerald-600" : "text-rose-600"
                    )}>
                      {(selectedHistoryExam.score / selectedHistoryExam.total) >= 0.75 ? "Passed" : "Failed"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-slate-700 uppercase text-xs tracking-widest">Question Breakdown</h3>
                  {selectedHistoryExam.results.map((res, i) => (
                    <div key={i} className={cn(
                      "bg-white p-6 rounded-2xl border-l-4 shadow-sm",
                      res.isCorrect ? "border-l-emerald-500" : "border-l-rose-500"
                    )}>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <p className="font-medium text-slate-800">{i + 1}. {res.question}</p>
                        {res.isCorrect ? (
                          <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                        ) : (
                          <XCircle size={20} className="text-rose-500 shrink-0" />
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className={cn(
                          "p-3 rounded-xl",
                          res.isCorrect ? "bg-emerald-50 border border-emerald-100" : "bg-rose-50 border border-rose-100"
                        )}>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Your Answer</p>
                          <p className={cn("font-bold", res.isCorrect ? "text-emerald-700" : "text-rose-700")}>{res.userAnswer}</p>
                        </div>
                        {!res.isCorrect && (
                          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Correct Answer</p>
                            <p className="font-bold text-emerald-700">{res.correctAnswer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 bg-white flex justify-end">
                <button 
                  onClick={() => setSelectedHistoryExam(null)}
                  className="btn-primary px-8"
                >
                  Close Review
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
