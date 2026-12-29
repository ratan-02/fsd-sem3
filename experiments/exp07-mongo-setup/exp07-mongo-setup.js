// Exp 7: create the studentDB database and students collection in MongoDB
// Needs a running MongoDB (local on port 27017, or set MONGO_URI for Atlas)
// Run: node exp07-mongo-setup.js
import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function main() {
  await client.connect();
  const db = client.db("studentDB");

  // Create the collection only if it does not exist yet
  const existing = await db.listCollections({ name: "students" }).toArray();
  if (existing.length === 0) {
    await db.createCollection("students");
    console.log("Created collection: studentDB.students");
  } else {
    console.log("Collection studentDB.students already exists");
  }

  const collections = await db.listCollections().toArray();
  console.log("Collections in studentDB:", collections.map((c) => c.name));
}

main()
  .catch((err) => {
    console.error("MongoDB error:", err.message);
    process.exitCode = 1;
  })
  .finally(() => client.close());
