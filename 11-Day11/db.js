import { MongoClient } from "mongodb";

import dotenv from 'dotenv';
dotenv.config({ path: '../.env' });

const url = process.env.MONGO_URI;

export const client = new MongoClient(url, { serverSelectionTimeoutMS: 5000 });

async function dbConnect() {
  await client.connect();
  return client.db("userlogin");
}

export default dbConnect;

