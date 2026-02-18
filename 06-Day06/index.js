import fs from "fs/promises";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FILE = path.join(__dirname, "users.json");

const login = async (email, password) => {
  try {
    const data = await fs.readFile(FILE, "utf-8");
    const users = JSON.parse(data);

    if (users.length === 0) {
      console.log("No users found");
      return;
    }

    const user = users.find(u => u.email === email);

    if (!user) {
      console.log("Not registered");
    } else if (user.password === password) {
      console.log("Login successful");
    } else {
      console.log("Incorrect password");
    }

  } catch (err) {
    console.log("File not found. Make sure users.json is inside 06-Day06 folder.");
  }
};

login("rajesh.inf000@gmail.com", "Pass@123");