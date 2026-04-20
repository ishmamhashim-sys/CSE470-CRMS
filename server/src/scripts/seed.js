import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { connectDb } from '../config/db.js';
import { User } from '../models/User.js';
import { SparePart } from '../models/SparePart.js';
import { UserRole } from '../utils/enums.js';

async function run() {
  await connectDb();

  await User.deleteMany({ email: /@crms\.test$/ });
  await SparePart.deleteMany({ partName: /^Seed / });

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@crms.test',
    passwordHash: await User.hashPassword('admin123'),
    role: UserRole.ADMIN,
  });

  const customer = await User.create({
    name: 'Test Customer',
    email: 'customer@crms.test',
    passwordHash: await User.hashPassword('customer123'),
    role: UserRole.CUSTOMER,
    customerProfile: {
      phnNum: '01700000000',
      email: 'customer@crms.test',
      dateJoined: new Date(),
      houseNo: '12',
      streetNo: '5',
      city: 'Dhaka',
    },
  });

  const lead = await User.create({
    name: 'Lead Tech',
    email: 'lead@crms.test',
    passwordHash: await User.hashPassword('lead123'),
    role: UserRole.LEAD_TECHNICIAN,
    technicianProfile: { email: 'lead@crms.test', phnNum: '01800000000', hourlyRate: 500 },
    leadTechnicianProfile: { certificationLevel: 'L3', managementArea: 'Hardware' },
  });

  const junior = await User.create({
    name: 'Junior Tech',
    email: 'junior@crms.test',
    passwordHash: await User.hashPassword('junior123'),
    role: UserRole.JUNIOR_TECHNICIAN,
    technicianProfile: { email: 'junior@crms.test', phnNum: '01900000000', hourlyRate: 300 },
    juniorTechnicianProfile: { mentorId: lead._id, trainingFocus: 'Diagnostics' },
  });

  await SparePart.create([
    {
      partName: 'Seed RAM 8GB',
      stockLevel: 20,
      unitCost: 2500,
      supplierName: 'PartsCo',
      reorderThreshold: 5,
    },
    {
      partName: 'Seed SSD 256GB',
      stockLevel: 3,
      unitCost: 4500,
      supplierName: 'PartsCo',
      reorderThreshold: 5,
    },
  ]);

  // eslint-disable-next-line no-console
  console.log('Seed complete:', {
    admin: admin.email,
    customer: customer.email,
    lead: lead.email,
    junior: junior.email,
  });

  await mongoose.disconnect();
}

run().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});
