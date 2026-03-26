import { db, teamsTable, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const cssdgTeams = [
  { teamId: "CSSDG001", teamName: "Anonyx", theme: "CSSDG" },
  { teamId: "CSSDG002", teamName: "Suraksha: Digital Safety for Personal Media", theme: "CSSDG" },
  { teamId: "CSSDG003", teamName: "Apka Rakshak", theme: "CSSDG" },
  { teamId: "CSSDG004", teamName: "Agriculture Equipment Rental System", theme: "CSSDG" },
  { teamId: "CSSDG005", teamName: "Cyber Security Game", theme: "CSSDG" },
  { teamId: "CSSDG006", teamName: "VoteChain – Blockchain-Based Secure Voting System", theme: "CSSDG" },
  { teamId: "CSSDG007", teamName: "Blockchain-Based Supply Chain Transparency for Agricultural Produce", theme: "CSSDG" },
  { teamId: "CSSDG008", teamName: "LocateNow: AI-Enabled Public Safety System", theme: "CSSDG" },
  { teamId: "CSSDG009", teamName: "Digital FIR System", theme: "CSSDG" },
  { teamId: "CSSDG010", teamName: "Real Time Code Editor", theme: "CSSDG" },
  { teamId: "CSSDG011", teamName: "Cybersecurity Simulation Game", theme: "CSSDG" },
  { teamId: "CSSDG012", teamName: "Freelancer Website for Artists", theme: "CSSDG" },
  { teamId: "CSSDG013", teamName: "Study Point: A Hybrid AI-Based Smart Tutor", theme: "CSSDG" },
  { teamId: "CSSDG014", teamName: "Padloc: Secure Personal Vault", theme: "CSSDG" },
  { teamId: "CSSDG015", teamName: "Secure Hash-based Immutable Evidence Locker and Database", theme: "CSSDG" },
  { teamId: "CSSDG016", teamName: "EduVeda: Offline Multilingual AI-Powered Education System", theme: "CSSDG" },
  { teamId: "CSSDG017", teamName: "FixServe: OnDemand Electronic Repair Management System", theme: "CSSDG" },
  { teamId: "CSSDG018", teamName: "Smart Attainment CO PO Mapping and Analysis System", theme: "CSSDG" },
  { teamId: "CSSDG019", teamName: "Solar Laboratory Setup for Academic and Research Applications", theme: "CSSDG" },
  { teamId: "CSSDG020", teamName: "Income Expense and Tracker System", theme: "CSSDG" },
  { teamId: "CSSDG021", teamName: "Skill Swap: A Community Platform", theme: "CSSDG" },
  { teamId: "CSSDG022", teamName: "Dual Battery Switching and IoT-Based Smart Solar-Powered School Bus", theme: "CSSDG" },
  { teamId: "CSSDG023", teamName: "Book My Parcel", theme: "CSSDG" },
  { teamId: "CSSDG024", teamName: "DocKeys: Unified Platform For Verifying Docs And Government Scheme Advisory", theme: "CSSDG" },
  { teamId: "CSSDG025", teamName: "Smart Cab System Using Barcode Scan", theme: "CSSDG" },
  { teamId: "CSSDG026", teamName: "GovGuru - Your Smart Guide to Government Services", theme: "CSSDG" },
  { teamId: "CSSDG027", teamName: "StockSense AI-Powered Prediction with Real-Time News Intelligence", theme: "CSSDG" },
  { teamId: "CSSDG028", teamName: "Agriculture Trimmer", theme: "CSSDG" },
  { teamId: "CSSDG029", teamName: "Prisoner Tracking System", theme: "CSSDG" },
  { teamId: "CSSDG030", teamName: "Eco-Friendly Multi-Fuel Biomass Pellets", theme: "CSSDG" },
  { teamId: "CSSDG031", teamName: "Smart Door Lock System Using OTP and Password", theme: "CSSDG" },
];

const cshealthTeams = [
  { teamId: "CSHealth001", teamName: "MediHelp", theme: "CSHealth" },
  { teamId: "CSHealth002", teamName: "StayPass: Hostel Entry-Exit System", theme: "CSHealth" },
  { teamId: "CSHealth003", teamName: "ML-Based Assistive Tool for Retina Pigmentosa", theme: "CSHealth" },
  { teamId: "CSHealth004", teamName: "AI Based Driving Assistant for Neurodivergent Individuals", theme: "CSHealth" },
  { teamId: "CSHealth005", teamName: "Agro Crops Organic Farming", theme: "CSHealth" },
  { teamId: "CSHealth006", teamName: "Blockchain-Based Medical Records", theme: "CSHealth" },
  { teamId: "CSHealth007", teamName: "Shrimati Setu", theme: "CSHealth" },
  { teamId: "CSHealth008", teamName: "ESP32-Based Real-Time Rider Monitoring and Safety Helmet", theme: "CSHealth" },
  { teamId: "CSHealth009", teamName: "Augmented Reality", theme: "CSHealth" },
  { teamId: "CSHealth010", teamName: "Agro Grain Handling Automation System", theme: "CSHealth" },
  { teamId: "CSHealth011", teamName: "Multi Service Application", theme: "CSHealth" },
  { teamId: "CSHealth012", teamName: "TRUDrive", theme: "CSHealth" },
  { teamId: "CSHealth013", teamName: "Smart Blind Stick", theme: "CSHealth" },
  { teamId: "CSHealth014", teamName: "WorkForce", theme: "CSHealth" },
  { teamId: "CSHealth015", teamName: "AuraNav – 360° Wearable Guidance System for the Visually Impaired", theme: "CSHealth" },
  { teamId: "CSHealth016", teamName: "Sense Fit: Low-Cost Embedded AI Wearable for Worker Safety", theme: "CSHealth" },
  { teamId: "CSHealth017", teamName: "Dual Refrigeration System Using Peltier Plate", theme: "CSHealth" },
  { teamId: "CSHealth018", teamName: "CAMPABOOK: IoT Kit for Safety and Booking of Vehicle", theme: "CSHealth" },
  { teamId: "CSHealth019", teamName: "EOG-Controlled Smart Wheelchair with Health Monitoring", theme: "CSHealth" },
  { teamId: "CSHealth020", teamName: "AI-Based Fingerprint Recognition For Blood Group & Emergency Healthcare", theme: "CSHealth" },
  { teamId: "CSHealth021", teamName: "Development of a Digital Mental Health and Psychological Support System", theme: "CSHealth" },
  { teamId: "CSHealth022", teamName: "Drowsiness Alert Glasses", theme: "CSHealth" },
  { teamId: "CSHealth023", teamName: "FoodBridge", theme: "CSHealth" },
  { teamId: "CSHealth024", teamName: "Hybrid Diagnostic Multimodel Embedding", theme: "CSHealth" },
  { teamId: "CSHealth025", teamName: "CyberShield", theme: "CSHealth" },
  { teamId: "CSHealth026", teamName: "Code Ignite", theme: "CSHealth" },
  { teamId: "CSHealth027", teamName: "Anti-Stamped Detection & Prevention using AI", theme: "CSHealth" },
  { teamId: "CSHealth028", teamName: "Swasthyapad: Smart Dispenser", theme: "CSHealth" },
  { teamId: "CSHealth029", teamName: "FitVision", theme: "CSHealth" },
  { teamId: "CSHealth030", teamName: "Bio-Sentry: IoT-Enabled Dielectric Sensing Sleeve for Medical Waste", theme: "CSHealth" },
  { teamId: "CSHealth031", teamName: "Self-Grooming AI Assistant", theme: "CSHealth" },
  { teamId: "CSHealth032", teamName: "Automated Sign Language Rendering System", theme: "CSHealth" },
  { teamId: "CSHealth033", teamName: "Guestra", theme: "CSHealth" },
  { teamId: "CSHealth034", teamName: "Disaster Response Underwater ROV with Rapid Deployment System", theme: "CSHealth" },
  { teamId: "CSHealth035", teamName: "Fresh Local", theme: "CSHealth" },
  { teamId: "CSHealth036", teamName: "BlockEstate", theme: "CSHealth" },
  { teamId: "CSHealth037", teamName: "Multi-Model Smart Wheelchair", theme: "CSHealth" },
  { teamId: "CSHealth038", teamName: "A Holistic Female Health And Period Tracker", theme: "CSHealth" },
  { teamId: "CSHealth039", teamName: "Bomb Detecting and Defusing Multifunctional Smart Shoes", theme: "CSHealth" },
  { teamId: "CSHealth040", teamName: "Pancreatic Cancer Detection System", theme: "CSHealth" },
  { teamId: "CSHealth041", teamName: "AI Powered Mental Health Monitoring System", theme: "CSHealth" },
  { teamId: "CSHealth042", teamName: "TalkGenius: AI That Turns Potential into Presence", theme: "CSHealth" },
  { teamId: "CSHealth043", teamName: "DairyGuard: AI-Based Food Quality Monitoring and Spoilage Detection", theme: "CSHealth" },
  { teamId: "CSHealth044", teamName: "VCOLLAB", theme: "CSHealth" },
  { teamId: "CSHealth045", teamName: "Smart Glove: Real-Time Sign Language Translator", theme: "CSHealth" },
  { teamId: "CSHealth046", teamName: "Medicine Reminder with Notify", theme: "CSHealth" },
  { teamId: "CSHealth047", teamName: "Quiet2Loud", theme: "CSHealth" },
];

async function seedTeams() {
  console.log("Seeding teams...");

  // Insert all teams
  const allTeams = [...cssdgTeams, ...cshealthTeams];
  for (const team of allTeams) {
    await db.insert(teamsTable).values(team).onConflictDoUpdate({
      target: teamsTable.teamId,
      set: { teamName: team.teamName, theme: team.theme },
    });
  }
  console.log(`Inserted ${allTeams.length} teams`);

  // Get judge IDs for T3 (judge07, judge08, judge09)
  const j07 = await db.select().from(usersTable).where(eq(usersTable.username, "judge07")).limit(1);
  const j08 = await db.select().from(usersTable).where(eq(usersTable.username, "judge08")).limit(1);
  const j09 = await db.select().from(usersTable).where(eq(usersTable.username, "judge09")).limit(1);

  // Get judge IDs for T4 (judge10–judge15)
  const j10 = await db.select().from(usersTable).where(eq(usersTable.username, "judge10")).limit(1);
  const j11 = await db.select().from(usersTable).where(eq(usersTable.username, "judge11")).limit(1);
  const j12 = await db.select().from(usersTable).where(eq(usersTable.username, "judge12")).limit(1);
  const j13 = await db.select().from(usersTable).where(eq(usersTable.username, "judge13")).limit(1);
  const j14 = await db.select().from(usersTable).where(eq(usersTable.username, "judge14")).limit(1);
  const j15 = await db.select().from(usersTable).where(eq(usersTable.username, "judge15")).limit(1);

  // Assign T3 teams: split 31 teams among 3 judges (~10-11 each)
  // judge07: CSSDG001-010, judge08: CSSDG011-020, judge09: CSSDG021-031
  for (const team of cssdgTeams) {
    const num = parseInt(team.teamId.replace("CSSDG", ""));
    let judgeId: number;
    if (num <= 10) judgeId = j07[0].id;
    else if (num <= 20) judgeId = j08[0].id;
    else judgeId = j09[0].id;

    await db.update(teamsTable)
      .set({ assignedJudgeId: judgeId })
      .where(eq(teamsTable.teamId, team.teamId));
  }
  console.log("T3 (CSSDG) teams assigned to judge07/08/09");

  // Assign T4 teams: split 47 teams among 6 judges (~7-8 each)
  // j10: 001-008, j11: 009-016, j12: 017-024, j13: 025-032, j14: 033-040, j15: 041-047
  for (const team of cshealthTeams) {
    const num = parseInt(team.teamId.replace("CSHealth", ""));
    let judgeId: number;
    if (num <= 8) judgeId = j10[0].id;
    else if (num <= 16) judgeId = j11[0].id;
    else if (num <= 24) judgeId = j12[0].id;
    else if (num <= 32) judgeId = j13[0].id;
    else if (num <= 40) judgeId = j14[0].id;
    else judgeId = j15[0].id;

    await db.update(teamsTable)
      .set({ assignedJudgeId: judgeId })
      .where(eq(teamsTable.teamId, team.teamId));
  }
  console.log("T4 (CSHealth) teams assigned to judge10–15");

  console.log("Done!");
  process.exit(0);
}

seedTeams().catch(err => { console.error(err); process.exit(1); });
