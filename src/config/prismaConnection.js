import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../../generated/prisma/client.ts";

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


const isConnect = async () => {
  try {
    const result = await prisma.$queryRaw`SELECT NOW()`;

  } catch (error) {
    console.log('DB connection error is: ', error.message);
  }
}

export { prisma, isConnect }