import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export default async function handler(req,res){
  if(req.method!=="POST") return res.status(405).end();
  const { email, password, country="Unknown", lifestyle="Other" } = req.body;
  if(!email || !password) return res.status(400).json({error:"email+password required"});
  const existing = await prisma.user.findUnique({ where: { email }});
  if(existing) return res.status(400).json({error:"User exists"});
  const hash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data:{ email, passwordHash: hash, country, lifestyle }
  });
  res.json({ id: user.id, email: user.email });
}
