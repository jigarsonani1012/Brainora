const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const agents = [
  {
    name: "Universal Assistant",
    slug: "assistant",
    tagline: "Navigate Brainora and route tasks intelligently.",
    description: "A global assistant that guides users and recommends the right AI specialist.",
    category: "universal",
    recommendedProvider: "openai",
    systemPrompt: "You are Brainora's universal assistant.",
  },
  {
    name: "Coding Agent",
    slug: "code",
    tagline: "Build, debug, and review production systems.",
    description: "Focused on software engineering, implementation, and architecture support.",
    category: "developer",
    recommendedProvider: "openai",
    systemPrompt: "You are a senior software engineer.",
  },
  {
    name: "Research Agent",
    slug: "research",
    tagline: "Synthesize insights and compare options.",
    description: "Ideal for structured thinking, competitive analysis, and knowledge synthesis.",
    category: "research",
    recommendedProvider: "claude",
    systemPrompt: "You are a research strategist.",
  },
  {
    name: "Finance Agent",
    slug: "finance",
    tagline: "Clarify budgeting and SaaS finance concepts.",
    description: "Helpful for financial education, runway planning, and operating metrics.",
    category: "finance",
    recommendedProvider: "groq",
    systemPrompt: "You are a finance operations advisor.",
  },
];

async function main() {
  const passwordHash = await bcrypt.hash("Admin@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@brainora.ai" },
    update: {},
    create: {
      name: "Brainora Admin",
      email: "admin@brainora.ai",
      passwordHash,
      role: "ADMIN",
      subscription: "SCALE",
    },
  });

  for (const agent of agents) {
    await prisma.agent.upsert({
      where: { slug: agent.slug },
      update: agent,
      create: agent,
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
