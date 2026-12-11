import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function connect() {
  await prisma.$connect();
}
export async function disconnect() {
  await prisma.$disconnect();
}
export const db = prisma;
export default prisma;
