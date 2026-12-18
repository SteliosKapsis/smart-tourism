import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Country from './models/country.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'data', 'Merged_Country_Data.json');
const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

// The dataset's keys contain spaces ("Cost of Living Index"), but the schema uses
// underscores (Cost_of_Living_Index). Mongoose silently drops keys that aren't in
// the schema, so convert them before inserting.
const toSchemaKeys = (entry) =>
  Object.fromEntries(Object.entries(entry).map(([key, value]) => [key.replace(/ /g, '_'), value]));
const countries = jsonData.map(toSchemaKeys);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ Connection ERROR:', err));

const importData = async () => {
  try {
    await Country.deleteMany();
    await Country.insertMany(countries);
    console.log('✅ Data Entry completed successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Data Entry ERROR:', error);
    mongoose.connection.close();
  }
};

importData();
