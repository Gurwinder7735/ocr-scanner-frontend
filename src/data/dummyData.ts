// ─── Institution ───────────────────────────────────────────────────────────
export const institution = {
  name: "Your Coaching Institute",           // replaced by client's name in production
  shortName: "Appmotiv OMR",
  logo: "/logo.svg",
  city: "Mumbai",
  state: "Maharashtra",
  board: "CBSE / JEE / NEET",
  established: 2020,
  contact: "+91-22-40001234",
  email: "demo@appmotiv.com",
  website: "appmotiv.com",
  machineId: "OMR-AMT-2024-001",
  softwareVersion: "v3.4.2",
};

// ─── Current Student Result ─────────────────────────────────────────────────
export const currentResult = {
  student: {
    id: "STU-2024-0842",
    name: "Arjun Sharma",
    rollNumber: "JEE-2025-0842",
    batch: "JEE Advanced 2025",
    section: "A",
    photo: null,
    dob: "2007-03-15",
    phone: "+91-9876543210",
    email: "arjun.sharma@student.demo.in",
    parentName: "Rajesh Sharma",
    address: "42, Vaishali Nagar, Jaipur - 302021",
  },
  exam: {
    id: "EXAM-JEE-PT4-2025",
    name: "JEE Main Practice Test – 4",
    date: "2025-06-28",
    time: "09:00 AM",
    duration: "3 Hours",
    totalQuestions: 90,
    totalMarks: 300,
    passingMarks: 120,
    negativeMarking: -1,
    positiveMarking: 4,
  },
  answers: {
    correct: 61,
    wrong: 18,
    skipped: 11,
    totalAttempted: 79,
  },
  score: {
    obtained: 226,
    total: 300,
    percentage: 75.3,
    rank: 12,
    totalStudents: 284,
    percentile: 95.8,
    status: "Pass" as const,
    grade: "A",
  },
  subjects: [
    {
      name: "Physics",
      icon: "atom",
      color: "#3b82f6",
      questions: 30,
      attempted: 28,
      correct: 22,
      wrong: 6,
      skipped: 2,
      marksObtained: 82,
      totalMarks: 120,
      accuracy: 78.6,
      difficulty: "High",
      performance: "Good",
      percentile: 91,
      rank: 24,
    },
    {
      name: "Chemistry",
      icon: "flask",
      color: "#10b981",
      questions: 30,
      attempted: 27,
      correct: 21,
      wrong: 6,
      skipped: 3,
      marksObtained: 78,
      totalMarks: 120,
      accuracy: 77.8,
      difficulty: "Medium",
      performance: "Good",
      percentile: 88,
      rank: 31,
    },
    {
      name: "Mathematics",
      icon: "calculator",
      color: "#8b5cf6",
      questions: 30,
      attempted: 24,
      correct: 18,
      wrong: 6,
      skipped: 6,
      marksObtained: 66,
      totalMarks: 120,
      accuracy: 75.0,
      difficulty: "Very High",
      performance: "Average",
      percentile: 82,
      rank: 51,
    },
  ],
  aiInsights: {
    confidenceScore: 87,
    overallSummary:
      "Arjun demonstrates strong command over Physics and Chemistry fundamentals. Mathematics problem-solving speed needs improvement, particularly in Calculus and Coordinate Geometry. With focused practice on weak chapters, a top-10 rank in JEE Main is achievable.",
    strengths: [
      "Electrostatics & Electrodynamics",
      "Modern Physics",
      "Organic Chemistry – Named Reactions",
      "P-Block Elements",
      "Trigonometry & Inverse Functions",
    ],
    weakAreas: [
      "Rotational Mechanics",
      "Chemical Equilibrium",
      "Definite Integration",
      "Coordinate Geometry – Ellipse & Hyperbola",
      "Waves & Sound",
    ],
    recommendedChapters: [
      { chapter: "Rotational Dynamics", subject: "Physics", priority: "High", hours: 12 },
      { chapter: "Chemical Equilibrium", subject: "Chemistry", priority: "High", hours: 8 },
      { chapter: "Definite Integrals", subject: "Mathematics", priority: "High", hours: 15 },
      { chapter: "Simple Harmonic Motion", subject: "Physics", priority: "Medium", hours: 6 },
      { chapter: "Ellipse & Hyperbola", subject: "Mathematics", priority: "Medium", hours: 10 },
    ],
    practiceHours: {
      Physics: 8,
      Chemistry: 6,
      Mathematics: 14,
    },
    nextTestDate: "2025-07-12",
    predictedScore: {
      min: 240,
      max: 265,
      likely: 252,
    },
  },
  scanMetadata: {
    scannedAt: "2025-06-28T09:47:23Z",
    processingTime: 4.2,
    ocrConfidence: 99.1,
    sheetsDetected: 1,
    machineName: "OMR-PRO X1",
    operatorId: "OPR-012",
  },
};

// ─── Students List ──────────────────────────────────────────────────────────
export const studentsList = [
  { id: "STU-001", name: "Arjun Sharma", roll: "JEE-2025-0842", batch: "JEE Advanced 2025", section: "A", lastScore: 226, lastRank: 12, tests: 8, avg: 211, trend: "up" },
  { id: "STU-002", name: "Priya Verma", roll: "JEE-2025-0156", batch: "JEE Advanced 2025", section: "A", lastScore: 248, lastRank: 3, tests: 9, avg: 239, trend: "up" },
  { id: "STU-003", name: "Rahul Gupta", roll: "JEE-2025-0374", batch: "JEE Advanced 2025", section: "B", lastScore: 198, lastRank: 42, tests: 7, avg: 187, trend: "down" },
  { id: "STU-004", name: "Sneha Patel", roll: "NEET-2025-0291", batch: "NEET 2025", section: "C", lastScore: 620, lastRank: 7, tests: 10, avg: 598, trend: "up" },
  { id: "STU-005", name: "Vikram Singh", roll: "JEE-2025-0508", batch: "JEE Advanced 2025", section: "B", lastScore: 234, lastRank: 8, tests: 8, avg: 228, trend: "stable" },
  { id: "STU-006", name: "Ananya Roy", roll: "NEET-2025-0445", batch: "NEET 2025", section: "C", lastScore: 585, lastRank: 19, tests: 6, avg: 571, trend: "up" },
  { id: "STU-007", name: "Karan Mehta", roll: "JEE-2025-0617", batch: "JEE Advanced 2025", section: "A", lastScore: 212, lastRank: 27, tests: 9, avg: 204, trend: "stable" },
  { id: "STU-008", name: "Divya Nair", roll: "NEET-2025-0138", batch: "NEET 2025", section: "C", lastScore: 645, lastRank: 2, tests: 11, avg: 631, trend: "up" },
  { id: "STU-009", name: "Rohit Kumar", roll: "JEE-2025-0729", batch: "JEE Mains 2025", section: "D", lastScore: 176, lastRank: 68, tests: 5, avg: 164, trend: "down" },
  { id: "STU-010", name: "Meera Joshi", roll: "JEE-2025-0834", batch: "JEE Mains 2025", section: "D", lastScore: 191, lastRank: 53, tests: 7, avg: 183, trend: "up" },
  { id: "STU-011", name: "Aditya Bhatt", roll: "JEE-2025-0922", batch: "JEE Advanced 2025", section: "B", lastScore: 256, lastRank: 1, tests: 10, avg: 247, trend: "up" },
  { id: "STU-012", name: "Kavya Reddy", roll: "NEET-2025-0562", batch: "NEET 2025", section: "C", lastScore: 601, lastRank: 11, tests: 8, avg: 589, trend: "stable" },
];

// ─── Admin Dashboard Stats ──────────────────────────────────────────────────
export const adminStats = {
  studentsToday: 47,
  averageScore: 218,
  highestScore: 289,
  lowestScore: 134,
  avgProcessingTime: 4.7,
  pendingScans: 3,
  totalStudents: 284,
  totalExams: 24,
  passRate: 83.2,
  totalScansToday: 52,
};

// ─── Daily Tests Chart Data ─────────────────────────────────────────────────
export const dailyTestsData = [
  { day: "Mon", tests: 38, passed: 32 },
  { day: "Tue", tests: 45, passed: 39 },
  { day: "Wed", tests: 52, passed: 44 },
  { day: "Thu", tests: 41, passed: 35 },
  { day: "Fri", tests: 67, passed: 58 },
  { day: "Sat", tests: 83, passed: 71 },
  { day: "Sun", tests: 47, passed: 39 },
];

// ─── Score Distribution ─────────────────────────────────────────────────────
export const scoreDistribution = [
  { range: "0-100", count: 8, color: "#ef4444" },
  { range: "101-150", count: 21, color: "#f97316" },
  { range: "151-180", count: 34, color: "#eab308" },
  { range: "181-210", count: 62, color: "#84cc16" },
  { range: "211-240", count: 87, color: "#22c55e" },
  { range: "241-270", count: 51, color: "#10b981" },
  { range: "271-300", count: 21, color: "#14b8a6" },
];

// ─── Subject Performance ────────────────────────────────────────────────────
export const subjectPerformance = [
  { subject: "Physics", avg: 72, highest: 95, lowest: 32, pass: 78 },
  { subject: "Chemistry", avg: 68, highest: 98, lowest: 28, pass: 74 },
  { subject: "Mathematics", avg: 61, highest: 97, lowest: 18, pass: 65 },
  { subject: "Biology", avg: 75, highest: 99, lowest: 41, pass: 82 },
];

// ─── Top Performers ─────────────────────────────────────────────────────────
export const topPerformers = [
  { rank: 1, name: "Aditya Bhatt", score: 289, batch: "JEE Advanced 2025", percentile: 99.2 },
  { rank: 2, name: "Divya Nair", score: 271, batch: "NEET 2025", percentile: 98.7 },
  { rank: 3, name: "Priya Verma", score: 266, batch: "JEE Advanced 2025", percentile: 98.2 },
  { rank: 4, name: "Sneha Patel", score: 258, batch: "NEET 2025", percentile: 97.8 },
  { rank: 5, name: "Vikram Singh", score: 247, batch: "JEE Advanced 2025", percentile: 97.1 },
];

// ─── Weak Topics ─────────────────────────────────────────────────────────────
export const weakTopics = [
  { topic: "Rotational Mechanics", subject: "Physics", failRate: 68, avgScore: 32 },
  { topic: "Definite Integration", subject: "Mathematics", failRate: 72, avgScore: 28 },
  { topic: "Chemical Equilibrium", subject: "Chemistry", failRate: 61, avgScore: 35 },
  { topic: "Coordinate Geometry", subject: "Mathematics", failRate: 58, avgScore: 38 },
  { topic: "Thermodynamics", subject: "Physics", failRate: 54, avgScore: 41 },
];

// ─── Exams List ──────────────────────────────────────────────────────────────
export const examsList = [
  {
    id: "EXAM-001",
    name: "JEE Main Practice Test – 4",
    type: "JEE Main",
    date: "2025-06-28",
    time: "09:00 AM",
    duration: "3 Hours",
    totalQ: 90,
    totalMarks: 300,
    batch: "JEE Advanced 2025",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    status: "Completed",
    studentsAppeared: 47,
    avgScore: 218,
  },
  {
    id: "EXAM-002",
    name: "NEET Mock Test – 7",
    type: "NEET",
    date: "2025-06-25",
    time: "10:00 AM",
    duration: "3 Hours 20 Minutes",
    totalQ: 180,
    totalMarks: 720,
    batch: "NEET 2025",
    subjects: ["Physics", "Chemistry", "Biology"],
    status: "Completed",
    studentsAppeared: 39,
    avgScore: 512,
  },
  {
    id: "EXAM-003",
    name: "JEE Advanced Full Syllabus",
    type: "JEE Advanced",
    date: "2025-07-05",
    time: "09:00 AM",
    duration: "3 Hours",
    totalQ: 54,
    totalMarks: 183,
    batch: "JEE Advanced 2025",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    status: "Scheduled",
    studentsAppeared: 0,
    avgScore: 0,
  },
  {
    id: "EXAM-004",
    name: "JEE Mains Unit Test – Physics",
    type: "Unit Test",
    date: "2025-07-02",
    time: "11:00 AM",
    duration: "1 Hour",
    totalQ: 30,
    totalMarks: 120,
    batch: "JEE Mains 2025",
    subjects: ["Physics"],
    status: "Scheduled",
    studentsAppeared: 0,
    avgScore: 0,
  },
  {
    id: "EXAM-005",
    name: "NEET Biology Full Mock",
    type: "Unit Test",
    date: "2025-06-20",
    time: "10:00 AM",
    duration: "1 Hour 30 Minutes",
    totalQ: 100,
    totalMarks: 400,
    batch: "NEET 2025",
    subjects: ["Biology"],
    status: "Completed",
    studentsAppeared: 41,
    avgScore: 298,
  },
];

// ─── Analytics Data ──────────────────────────────────────────────────────────
export const batchComparison = [
  { batch: "JEE Adv 2025", avgScore: 238, passRate: 88, tests: 24 },
  { batch: "JEE Mains 2025", avgScore: 192, passRate: 79, tests: 18 },
  { batch: "NEET 2025", avgScore: 597, passRate: 84, tests: 21 },
  { batch: "Foundation XI", avgScore: 156, passRate: 71, tests: 12 },
];

export const performanceTrend = [
  { month: "Jan", jee: 198, neet: 541, foundation: 142 },
  { month: "Feb", jee: 204, neet: 558, foundation: 148 },
  { month: "Mar", jee: 211, neet: 567, foundation: 151 },
  { month: "Apr", jee: 219, neet: 574, foundation: 155 },
  { month: "May", jee: 224, neet: 583, foundation: 151 },
  { month: "Jun", jee: 231, neet: 591, foundation: 158 },
];

export const questionWiseAnalysis = [
  { q: "Q1", correct: 89, wrong: 7, skip: 4 },
  { q: "Q5", correct: 78, wrong: 14, skip: 8 },
  { q: "Q10", correct: 62, wrong: 28, skip: 10 },
  { q: "Q15", correct: 45, wrong: 38, skip: 17 },
  { q: "Q20", correct: 71, wrong: 19, skip: 10 },
  { q: "Q25", correct: 54, wrong: 31, skip: 15 },
  { q: "Q30", correct: 83, wrong: 11, skip: 6 },
];

// ─── Student Performance Timeline ────────────────────────────────────────────
export const studentTimeline = [
  { test: "PT-1", score: 178, rank: 34, percentile: 88 },
  { test: "PT-2", score: 192, rank: 28, percentile: 90 },
  { test: "PT-3", score: 204, rank: 21, percentile: 92 },
  { test: "PT-4", score: 198, rank: 25, percentile: 91 },
  { test: "PT-5", score: 211, rank: 18, percentile: 93 },
  { test: "PT-6", score: 219, rank: 15, percentile: 94 },
  { test: "PT-7", score: 214, rank: 17, percentile: 94 },
  { test: "PT-8", score: 226, rank: 12, percentile: 95.8 },
];

// ─── Achievements ─────────────────────────────────────────────────────────────
export const achievements = [
  { title: "Top 10 Rank", description: "Achieved rank in top 10 in PT-8", date: "Jun 28", icon: "trophy", color: "#f59e0b" },
  { title: "Consistency Star", description: "8 consecutive tests attempted", date: "Jun 28", icon: "star", color: "#8b5cf6" },
  { title: "Physics Champion", description: "90%+ accuracy in Physics 3 times", date: "Jun 15", icon: "zap", color: "#3b82f6" },
  { title: "Rapid Improver", description: "Score improved by 48 points this month", date: "Jun 10", icon: "trending-up", color: "#10b981" },
];

// ─── Machine/Settings ─────────────────────────────────────────────────────────
export const machineSettings = {
  scanner: {
    model: "OMR-PRO X1 Dual Feed",
    dpi: 600,
    colorMode: "Grayscale",
    feedType: "Auto",
    sheetsPerMinute: 45,
    status: "Online",
    lastCalibrated: "2025-06-25",
    totalScanned: 12847,
  },
  printer: {
    model: "Epson L3110 Thermal",
    paperSize: "A4 / Thermal 80mm",
    status: "Online",
    inkLevel: 78,
    lastPrintJob: "2025-06-28 09:51 AM",
    totalPrinted: 8421,
  },
  hardware: {
    raspberryPiModel: "Raspberry Pi 4B (8GB)",
    os: "Raspberry Pi OS 64-bit",
    ipAddress: "192.168.1.105",
    macAddress: "DC:A6:32:XX:XX:XX",
    cpuTemp: 42,
    cpuUsage: 18,
    ramUsage: 34,
    storageUsed: 22,
    storageFree: 234,
    uptime: "14d 6h 22m",
    lastReboot: "2025-06-14 08:00 AM",
    networkStatus: "Connected",
    signalStrength: "Strong",
  },
  software: {
    version: "v3.4.2",
    buildDate: "2025-06-01",
    aiModelVersion: "OMR-AI-v2.1",
    lastUpdated: "2025-06-15",
    licenseType: "Enterprise",
    licenseExpiry: "2026-12-31",
    autoUpdate: true,
  },
};
