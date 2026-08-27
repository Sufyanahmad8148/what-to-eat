import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const prismaSingleton = prisma;
export default prismaSingleton;
