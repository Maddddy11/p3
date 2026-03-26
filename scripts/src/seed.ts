import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

const DEFAULT_PASSWORD = "ProTech@2026";
const ADMIN_PASSWORD = "Admin@ProTech2026!";

function hash(pw: string) {
  return bcrypt.hashSync(pw, 10);
}

const judges = [
  { username: "judge01", name: "Dr. Hema Karande",       track: "AISense (T1)",  secretKey: "PT26-HEMA-1" },
  { username: "judge02", name: "Dr. Sagar Pande",         track: "AISense (T1)",  secretKey: "PT26-SAGA-2" },
  { username: "judge03", name: "Dr. Sumanto Dutta",       track: "AISense (T1)",  secretKey: "PT26-SUMA-3" },
  { username: "judge04", name: "Dr. Aditya Jain",         track: "ENSmart (T2)",  secretKey: "PT26-ADIT-4" },
  { username: "judge05", name: "Dr. Jayshree Pande",      track: "ENSmart (T2)",  secretKey: "PT26-JAYS-5" },
  { username: "judge06", name: "Prof. Pawan Upadhye",     track: "ENSmart (T2)",  secretKey: "PT26-PAWA-6" },
  { username: "judge07", name: "Dr. Jitendra Raipurohit", track: "CSSDG (T3)",    secretKey: "PT26-JITE-7" },
  { username: "judge08", name: "Dr. Sudhanshu Gonge",     track: "CSSDG (T3)",    secretKey: "PT26-SUDH-8" },
  { username: "judge09", name: "Dr. Nilima Zade",         track: "CSSDG (T3)",    secretKey: "PT26-NILI-9" },
  { username: "judge10", name: "Dr. Dipti Theng",         track: "CSHealth (T4)", secretKey: "PT26-DIPT-10" },
  { username: "judge11", name: "Dr. Saiprasad Potharaju", track: "CSHealth (T4)", secretKey: "PT26-SAIP-11" },
  { username: "judge12", name: "Dr. Ranjeet Bidwe",       track: "CSHealth (T4)", secretKey: "PT26-RANJ-12" },
  { username: "judge13", name: "Prof. Usha Jogalekar",    track: "CSHealth (T4)", secretKey: "PT26-USHA-13" },
  { username: "judge14", name: "Prof. Amol Kamble",       track: "CSHealth (T4)", secretKey: "PT26-AMOL-14" },
  { username: "judge15", name: "Prof. Arijit Dutta",      track: "CSHealth (T4)", secretKey: "PT26-ARIJ-15" },
  { username: "judge16", name: "Dr. Javed Sayyad",        track: "RA (T5)",       secretKey: "PT26-JAVE-16" },
  { username: "judge17", name: "Dr. Ramesh B. T.",        track: "RA (T5)",       secretKey: "PT26-RAME-17" },
  { username: "judge18", name: "Dr. Mahesh Singh",        track: "RA (T5)",       secretKey: "PT26-MAHE-18" },
  { username: "judge19", name: "Dr. Santosh Bagewadi",    track: "RA (T5)",       secretKey: "PT26-SANT-19" },
  { username: "judge20", name: "Dr. Sanjay Kulkarni",     track: "MECV (T6)",     secretKey: "PT26-SANJ-20" },
  { username: "judge21", name: "Dr. Anirban Sur",         track: "MECV (T6)",     secretKey: "PT26-ANIR-21" },
  { username: "judge22", name: "Dr. Vinayak Hiremath",    track: "MECV (T6)",     secretKey: "PT26-VINA-22" },
  { username: "judge23", name: "Demo Judge 1",            track: "Demo",          secretKey: "DEMO-1" },
  { username: "judge24", name: "Demo Judge 2",            track: "Demo",          secretKey: "DEMO-2" },
];

async function seed() {
  console.log("Seeding database...");

  const [existingAdmin] = await db.select().from(usersTable).where(eq(usersTable.username, "protech_admin")).limit(1);
  if (!existingAdmin) {
    await db.insert(usersTable).values({
      username: "protech_admin",
      passwordHash: hash(ADMIN_PASSWORD),
      name: "ProTech Admin",
      role: "admin",
      track: null,
      secretKey: null,
      isFirstLogin: false,
    });
    console.log("Admin created");
  } else {
    console.log("Admin already exists, skipping");
  }

  for (const judge of judges) {
    const [existing] = await db.select().from(usersTable).where(eq(usersTable.username, judge.username)).limit(1);
    if (!existing) {
      await db.insert(usersTable).values({
        username: judge.username,
        passwordHash: hash(DEFAULT_PASSWORD),
        name: judge.name,
        role: "judge",
        track: judge.track,
        secretKey: judge.secretKey,
        isFirstLogin: true,
      });
      console.log(`Created ${judge.username}: ${judge.name}`);
    } else {
      console.log(`${judge.username} already exists, skipping`);
    }
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
