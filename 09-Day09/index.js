import express from "express";
import { userRegistration } from "./controller/userRegistration.js";
import { userLogin } from "./controller/userLogin.js";
import { deleteUser } from "./controller/deleteUser.js";

const app = express();
const PORT = 5600;
const FILE = "./user.json";

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server running");
});

app.post("/register", async (req, res) => {
  try {
    const response = await userRegistration(FILE, req.body);
    return res.status(response.status).json(response);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const response = await userLogin(FILE, req.body);
    return res.status(response.status).json(response);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

app.post("/delete-user", async (req, res) => {
  try {
    const response = await deleteUser(FILE, req.body);
    return res.status(response.status).json(response);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

