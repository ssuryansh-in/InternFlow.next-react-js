import { PrismaClient } from "@prisma/client";
import { scryptSync, randomBytes } from "node:crypto";

const prisma = new PrismaClient();

const ADMIN_ACCOUNT = {
  name: "System Administrator",
  email: "devanshbaghel78@gmail.com",
  password: "Devansh@1811",
};

const SUPERVISOR_ACCOUNT = {
  name: "Industry Supervisor",
  email: "devanshbaghel18@gmail.com",
  password: "Devansh@1811",
};

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  console.log("Setting up Admin and Supervisor accounts in SQLite...\n");

  const adminEmail = ADMIN_ACCOUNT.email.trim().toLowerCase();
  const supervisorEmail = SUPERVISOR_ACCOUNT.email.trim().toLowerCase();

  await prisma.user.updateMany({
    where: {
      role: "ADMIN",
      email: { not: adminEmail },
    },
    data: { role: "STUDENT" },
  });

  await prisma.user.updateMany({
    where: {
      role: "SUPERVISOR",
      email: { not: supervisorEmail },
    },
    data: { role: "STUDENT" },
  });

  const adminHashedPassword = hashPassword(ADMIN_ACCOUNT.password);
  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: ADMIN_ACCOUNT.name,
      password: adminHashedPassword,
      role: "ADMIN",
      emailVerified: new Date(),
    },
    create: {
      name: ADMIN_ACCOUNT.name,
      email: adminEmail,
      password: adminHashedPassword,
      role: "ADMIN",
      institution: "InternFlow University Administration",
      emailVerified: new Date(),
    },
  });

  console.log("ADMIN configured successfully:");
  console.log(`   Email: ${adminUser.email}`);
  console.log(`   Role : ${adminUser.role}\n`);

  const supervisorHashedPassword = hashPassword(SUPERVISOR_ACCOUNT.password);
  const supervisorUser = await prisma.user.upsert({
    where: { email: supervisorEmail },
    update: {
      name: SUPERVISOR_ACCOUNT.name,
      password: supervisorHashedPassword,
      role: "SUPERVISOR",
      emailVerified: new Date(),
    },
    create: {
      name: SUPERVISOR_ACCOUNT.name,
      email: supervisorEmail,
      password: supervisorHashedPassword,
      role: "SUPERVISOR",
      institution: "Industry Partner Network",
      emailVerified: new Date(),
    },
  });

  console.log("SUPERVISOR configured successfully:");
  console.log(`   Email: ${supervisorUser.email}`);
  console.log(`   Role : ${supervisorUser.role}\n`);

  console.log("Configuration complete! You can now sign in with these credentials on /login.");
}

main()
  .catch((err) => {
    console.error("Error setting up credentials:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
