// Exp 8: insert, find, update ($set) and delete on studentDB.students
// Needs exp 7 (database and collection). Run: node exp08-students-crud.js
import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

const seedStudents = [
  { name: "Asha", age: 19, course: "CSE" },
  { name: "Ravi", age: 22, course: "CSE" },
  { name: "Neha", age: 21, course: "IT" },
  { name: "Arjun", age: 25, course: "ECE" },
  { name: "Priya", age: 18, course: "CSE" },
];

async function main() {
  await client.connect();
  const students = client.db("studentDB").collection("students");

  // 1. Insert 5 student records (only when the collection is empty, so reruns do not duplicate)
  if ((await students.countDocuments()) === 0) {
    const result = await students.insertMany(seedStudents);
    console.log("Inserted:", result.insertedCount, "students");
  } else {
    console.log("Students already present, skipping insert");
  }

  // 2. Find all students older than 20
  const older = await students.find({ age: { $gt: 20 } }).toArray();
  console.log("Older than 20:", older.map((s) => `${s.name} (${s.age})`));

  // 3. Update Ravi's age using $set
  const upd = await students.updateOne({ name: "Ravi" }, { $set: { age: 23 } });
  console.log("Updated Ravi:", upd.matchedCount ? "yes" : "no student named Ravi");

  // 4. Delete one student
  const del = await students.deleteOne({ name: "Priya" });
  console.log("Deleted Priya:", del.deletedCount ? "yes" : "no student named Priya");

  console.log("Total students now:", await students.countDocuments());
}

main()
  .catch((err) => {
    console.error("MongoDB error:", err.message);
    process.exitCode = 1;
  })
  .finally(() => client.close());
