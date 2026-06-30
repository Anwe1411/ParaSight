#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, writeBatch, doc } from 'firebase/firestore';

// Parse local .env file
const envPath = path.resolve('.env');
let envContent = '';
try {
  envContent = fs.readFileSync(envPath, 'utf8');
} catch (e) {
  console.error('ERROR: Could not read .env file. Ensure it exists in the root directory.');
  process.exit(1);
}

const env = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    const key = match[1];
    let value = (match[2] || '').trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    } else if (value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
});

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error('ERROR: Missing Firebase client config in .env file.');
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const names = [
  "Rahul Kumar", "Vikram Singh", "Amit Patel", "Ava Holt", "Ezra Cole",
  "Lina Cruz", "Marek Price", "Jun Park", "Nadia Shaw", "Rohan Sharma",
  "Priya Nair", "Neha Sen", "David Miller", "John Smith", "Alice Johnson",
  "Bob Williams", "Charlie Brown", "Diana Prince", "Bruce Wayne", "Clark Kent",
  "Peter Parker", "Tony Stark", "Natasha Romanoff", "Steve Rogers", "Sam Wilson",
  "Bucky Barnes", "Wanda Maximoff", "Vision", "Clint Barton", "Scott Lang",
  "Hope van Dyne", "Carol Danvers", "T'Challa", "Stephen Strange", "Arthur Pendragon",
  "Guinevere", "Lancelot", "Robin Hood", "Sherlock Holmes", "John Watson",
  "Jane Eyre", "Fitzwilliam Darcy", "Elizabeth Bennet", "Emma Woodhouse", "Huckleberry Finn",
  "Tom Sawyer", "Bilbo Baggins", "Frodo Baggins", "Samwise Gamgee", "Gandalf"
];

const agencies = ["IAF", "Army", "Navy", "Special Forces", "Coast Guard"];
const aircrafts = ["C130J", "C-17", "An-32", "Mi-17", "IL-76"];
const jumpTypes = ["HALO", "HAHO", "Night Jump", "Free Fall"];

const getJumpDate = (index) => {
  const baseDate = new Date(2025, 0, 1);
  baseDate.setDate(baseDate.getDate() + Math.floor(index * 22));
  const year = baseDate.getFullYear();
  const month = String(baseDate.getMonth() + 1).padStart(2, '0');
  const date = String(baseDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${date}`;
};

const generateJumpRecords = (systemType, count, startSlNo) => {
  const records = [];
  for (let i = 0; i < count; i++) {
    const nameIndex = i % names.length;
    const agencyIndex = (i + (systemType === 'AHDP' ? 2 : 0)) % agencies.length;
    const aircraftIndex = (i + (systemType === 'AHDP' ? 3 : 0)) % aircrafts.length;
    const jumpTypeIndex = (i + (systemType === 'AHDP' ? 1 : 0)) % jumpTypes.length;
    
    const jumperName = names[nameIndex];
    const agencyBelonging = agencies[agencyIndex];
    const aircraft = aircrafts[aircraftIndex];
    const jumpType = jumpTypes[jumpTypeIndex];
    const slNo = startSlNo + i;
    const id = `JR-${String(slNo).padStart(3, '0')}`;
    const jumpDate = getJumpDate(i + 1);
    const jumpCount = 30 + (i * 7) % 350;
    
    let dropAltitude = 12000;
    let deploymentAltitude = 4000;
    let speed = 140;
    
    if (jumpType === 'HALO') {
      dropAltitude = 24000 + (i * 100) % 6000;
      deploymentAltitude = 3500 + (i * 50) % 1500;
      speed = 160 + (i * 2) % 40;
    } else if (jumpType === 'HAHO') {
      dropAltitude = 25000 + (i * 100) % 5000;
      deploymentAltitude = 18000 + (i * 100) % 6000;
      speed = 150 + (i * 2) % 30;
    } else if (jumpType === 'Night Jump') {
      dropAltitude = 1200 + (i * 50) % 1300;
      deploymentAltitude = 1000 + (i * 20) % 300;
      speed = 110 + (i * 1) % 20;
    } else { // Free Fall
      dropAltitude = 10000 + (i * 100) % 5000;
      deploymentAltitude = 3000 + (i * 50) % 2000;
      speed = 130 + (i * 2) % 30;
    }
    
    const systemNum = 1 + (i % 3);
    const parachuteSystem = `${systemType}-${systemNum}`;
    
    records.push({
      id,
      slNo,
      jumperName,
      agencyBelonging,
      aircraft,
      jumpDate,
      jumpCount,
      jumpType,
      dropAltitude,
      deploymentAltitude,
      speed,
      parachuteSystem,
      systemType
    });
  }
  return records;
};

const mcpsRecords = generateJumpRecords('MCPS', 25, 1);
const ahdpRecords = generateJumpRecords('AHDP', 25, 26);
const allRecords = [...mcpsRecords, ...ahdpRecords];

const generateTestJumpers = (count) => {
  const testSystems = ["MCPS-T1", "AHDP-V2", "MCPS-T2", "AHDP-V1", "MCPS-Lite", "AHDP-X1"];
  const testRemarks = [
    "Excellent stability during high-altitude deployment.",
    "Steady glide ratio, minimal canopy distortion.",
    "Smooth opening shock, excellent toggle response.",
    "Good performance in moderate wind shear conditions.",
    "Reliable steering response, highly recommended for deployment.",
    "Slightly heavier toggle pressure but excellent control authority.",
    "Tested night deployment; high visibility markings were effective.",
    "Tested reserve activation sequence; functioned perfectly.",
    "Responsive canopy control; stable landing characteristics.",
    "Performed optimally during simulated system failure recovery."
  ];

  const records = [];
  for (let i = 0; i < count; i++) {
    const id = `TJ-${String(i + 1).padStart(3, '0')}`;
    const name = names[(i + 5) % names.length];
    const agency = agencies[i % agencies.length];
    const systemTested = testSystems[i % testSystems.length];
    const testDate = getJumpDate(i + 20);
    const jumpCount = 45 + (i * 15);
    const remarks = testRemarks[i % testRemarks.length];

    records.push({
      id,
      name,
      agency,
      systemTested,
      testDate,
      jumpCount,
      remarks
    });
  }
  return records;
};

const testJumperRecords = generateTestJumpers(10);

async function clearCollection(collectionName) {
  const colRef = collection(db, collectionName);
  const snapshot = await getDocs(colRef);
  if (snapshot.empty) {
    console.log(`Collection ${collectionName} is already empty.`);
    return;
  }

  const batch = writeBatch(db);
  snapshot.docs.forEach((docSnap) => {
    batch.delete(docSnap.ref);
  });
  await batch.commit();
  console.log(`Cleared ${snapshot.size} documents from ${collectionName}.`);
}

async function seedCollection(collectionName, items) {
  if (!Array.isArray(items) || items.length === 0) {
    console.warn(`Skipping seed for ${collectionName}: no items provided.`);
    return;
  }

  // Batch operations in Firebase are limited to 500 items. 100 fits easily.
  const batch = writeBatch(db);
  items.forEach((item) => {
    const docRef = doc(db, collectionName, item.id);
    batch.set(docRef, item);
  });

  await batch.commit();
  console.log(`Seeded ${items.length} documents into ${collectionName}.`);
}

async function main() {
  console.log('Starting ParaSight Client-based Firestore seed process...');

  // Clear legacy collections if they exist
  await clearCollection('training');
  await clearCollection('missions');
  await clearCollection('parajumpers');
  
  // Clear and seed new collections
  await clearCollection('jumpRecords');
  await seedCollection('jumpRecords', allRecords);

  await clearCollection('testJumpers');
  await seedCollection('testJumpers', testJumperRecords);

  console.log('Firestore seed complete.');
  process.exit(0);
}

main().catch((error) => {
  console.error('Firestore seed failed:', error);
  process.exit(1);
});
