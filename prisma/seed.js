import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding InternFlow SQLite database...");

  // 1. Clean existing records in child-to-parent order
  await prisma.evaluation.deleteMany();
  await prisma.workLog.deleteMany();
  await prisma.application.deleteMany();
  await prisma.internship.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();
  await prisma.creditSetting.deleteMany();

  // 2. Create Default Credit Conversion Setting (30 Verified Hours = 1 Credit)
  await prisma.creditSetting.create({
    data: {
      id: "default-rate",
      hoursPerCredit: 30,
    },
  });
  console.log("Configured default conversion: 30 Verified Hours = 1 Credit");

  await prisma.internship.create({
    data: {
      id: "intern-bharatcloud-fullstack",
      title: "Full-Stack Cloud Engineering Apprentice",
      company: "BharatCloud Labs",
      category: "Software Engineering",
      department: "Platform Architecture Division",
      location: "Bengaluru, Karnataka",
      mode: "HYBRID",
      description:
        "Work alongside senior platform engineers to build multi-tenant SaaS dashboards, design normalized relational schemas with Prisma ORM, and optimize API response latency.",
      requirements:
        "JavaScript, React, Relational Databases (SQL), Git workflow fundamentals.",
      stipend: "₹25,000 / month",
      duration: "12 Weeks (120 Hours)",
      maxCredits: 4,
      status: "OPEN",
      deadline: new Date("2026-06-30T23:59:59.000Z"),
    },
  });

  await prisma.internship.create({
    data: {
      id: "intern-neuralcraft-ai",
      title: "Applied Machine Learning & NLP Research Intern",
      company: "NeuralCraft AI Technologies",
      category: "Data Science & AI",
      department: "Applied AI Lab",
      location: "Hyderabad, Telangana",
      mode: "REMOTE",
      description:
        "Collaborate with ML scientists to benchmark small language models on Indian academic datasets, build evaluation pipelines, and deploy inference microservices.",
      requirements:
        "Python, PyTorch or Scikit-Learn, Data preprocessing with Pandas, REST API basics.",
      stipend: "₹30,000 / month",
      duration: "8 Weeks (90 Hours)",
      maxCredits: 3,
      status: "OPEN",
      deadline: new Date("2026-06-15T23:59:59.000Z"),
    },
  });

  await prisma.internship.create({
    data: {
      id: "intern-indoenergy-iot",
      title: "Smart Grid IoT & Embedded Firmware Trainee",
      company: "IndoEnergy Power Systems",
      category: "Embedded & IoT",
      department: "Smart Metering R&D",
      location: "Pune, Maharashtra",
      mode: "ONSITE",
      description:
        "Develop real-time telemetry firmware on ARM Cortex and ESP32 microcontrollers, streaming sensor diagnostics over MQTT to cloud monitoring consoles.",
      requirements:
        "Embedded C/C++, Microcontroller peripherals (UART, SPI, I2C), MQTT protocol basics.",
      stipend: "₹20,000 / month",
      duration: "10 Weeks (90 Hours)",
      maxCredits: 3,
      status: "OPEN",
      deadline: new Date("2026-05-30T23:59:59.000Z"),
    },
  });

  await prisma.internship.create({
    data: {
      id: "intern-kavach-cyber",
      title: "Application Security & DevSecOps Intern",
      company: "Kavach Cyber Defense",
      category: "Cybersecurity",
      department: "Cloud Security Audit Team",
      location: "New Delhi / NCR",
      mode: "HYBRID",
      description:
        "Assist in automated OWASP Top-10 vulnerability scanning, CI/CD container hardening, and writing secure authentication middleware for enterprise clients.",
      requirements:
        "Web security fundamentals (OWASP), Linux CLI, Docker basics, OAuth2 / JWT concepts.",
      stipend: "₹22,000 / month",
      duration: "8 Weeks (60 Hours)",
      maxCredits: 2,
      status: "OPEN",
      deadline: new Date("2026-06-20T23:59:59.000Z"),
    },
  });

  console.log("Created 4 categorized internships");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
