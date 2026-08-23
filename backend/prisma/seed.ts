import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const users = [
    { name: 'System Admin', email: 'admin@uruwabazar.gov.in', password: 'Admin@123', role: Role.ADMIN },
    { name: 'Office Clerk', email: 'clerk@uruwabazar.gov.in', password: 'Clerk@123', role: Role.CLERK, wardAssigned: '01 - Ambedkar Nagar' },
    { name: 'Tax Officer', email: 'officer@uruwabazar.gov.in', password: 'Officer@123', role: Role.OFFICER },
    { name: 'Field Surveyor', email: 'surveyor@uruwabazar.gov.in', password: 'Surveyor@123', role: Role.SURVEYOR, wardAssigned: '01 - Ambedkar Nagar' },
  ];

  for (const u of users) {
    const hash = await bcrypt.hash(u.password, 12);
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        name: u.name,
        email: u.email,
        passwordHash: hash,
        role: u.role,
        wardAssigned: u.wardAssigned,
      },
    });
    console.log(`Seeded user: ${u.email} (${u.role})`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
