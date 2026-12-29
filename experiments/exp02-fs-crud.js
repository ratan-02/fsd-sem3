// Exp 2: CRUD operations on files and folders with the fs module
// Run: node exp02-fs-crud.js
import fs from "fs/promises";
import path from "path";

const dir = path.join(import.meta.dirname, "exp02-files");
const file = path.join(dir, "notes.txt");

async function main() {
  // Create: folder and file
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(file, "First line\n");
  console.log("created:", file);

  // Read
  const content = await fs.readFile(file, "utf-8");
  console.log("read:", JSON.stringify(content));

  // Update: append to the file, then overwrite a copy
  await fs.appendFile(file, "Second line\n");
  console.log("after append:", JSON.stringify(await fs.readFile(file, "utf-8")));

  // Directory listing
  console.log("files in folder:", await fs.readdir(dir));

  // Delete: remove the file and the folder
  await fs.unlink(file);
  await fs.rmdir(dir);
  console.log("deleted folder:", dir);
}

main().catch((err) => {
  console.error("fs error:", err.message);
  process.exitCode = 1;
});
