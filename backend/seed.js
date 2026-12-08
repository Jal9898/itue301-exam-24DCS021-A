require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Customer = require('./models/Customer');
const Hub = require('./models/Hub');
const Parcel = require('./models/Parcel');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('[SEED] Connected to MongoDB');

    // Clear existing collections for a clean, repeatable exam setup
    await Promise.all([
      Customer.deleteMany({}),
      Hub.deleteMany({}),
      Parcel.deleteMany({}),
    ]);

    const salt = await bcrypt.genSalt(10);
    const customerPassword = await bcrypt.hash('password123', salt);
    const agentPassword = await bcrypt.hash('agent123', salt);

    const [customer, agent] = await Customer.insertMany([
      {
        name: 'Aarav Patel',
        email: 'customer@swiftparcel.com',
        password: customerPassword,
        phone: '9876543210',
        role: 'customer',
      },
      {
        name: 'Vikram Mehta',
        email: 'agent@swiftparcel.com',
        password: agentPassword,
        phone: '9876500001',
        role: 'agent',
      },
    ]);

    // Seed at least 3 hubs, including one non-operational hub
    const hubs = await Hub.insertMany([
      {
        name: 'Ahmedabad Central Hub',
        city: 'Ahmedabad',
        pincode: '380001',
        isOperational: true,
      },
      {
        name: 'Mumbai Western Hub',
        city: 'Mumbai',
        pincode: '400001',
        isOperational: true,
      },
      {
        name: 'Delhi North Hub',
        city: 'New Delhi',
        pincode: '110001',
        isOperational: true,
      },
      {
        name: 'Surat Maintenance Hub',
        city: 'Surat',
        pincode: '395003',
        isOperational: false,
      },
    ]);

    // Seed sample parcels for quick UI and AgentPanel verification
    const sampleParcels = await Parcel.insertMany([
      {
        trackingId: 'SP10000001',
        customerId: customer._id,
        originHubId: hubs[0]._id,
        destinationCity: 'Bengaluru',
        weightKg: 2.5,
        serviceType: 'express',
        charge: 150,
        status: 'booked',
      },
      {
        trackingId: 'SP10000002',
        customerId: customer._id,
        originHubId: hubs[1]._id,
        destinationCity: 'Pune',
        weightKg: 4,
        serviceType: 'standard',
        charge: 130,
        status: 'in-transit',
      },
    ]);

    console.log('[SEED] Created accounts:');
    console.log('  Customer -> customer@swiftparcel.com / password123');
    console.log('  Agent    -> agent@swiftparcel.com / agent123');
    console.log(`[SEED] Created ${hubs.length} hubs (1 non-operational: ${hubs[3].name})`);
    console.log(
      `[SEED] Created ${sampleParcels.length} sample parcels (${sampleParcels
        .map((p) => p.trackingId)
        .join(', ')})`
    );

    await mongoose.disconnect();
    console.log('[SEED] Completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('[SEED] Failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
