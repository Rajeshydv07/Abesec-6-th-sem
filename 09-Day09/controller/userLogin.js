import fs from "fs/promises";

export const userLogin = async (FILE, data) => {
  try {
    const email = data.email;
    const password = data.password;

    if (!email || !password) {
      return { message: "Email and password required", status: 400 };
    }

    let users = [];

    try {
      const fileData = await fs.readFile(FILE, "utf-8");
      users = JSON.parse(fileData);
    } catch (e) {
      users = [];
    }

    let found = null;

    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        found = users[i];
        break;
      }
    }

    if (!found) {
      return { message: "Invalid email or password", status: 401 };
    }

    return { message: "Login successful", status: 200, user: found };

  } catch (err) {
    console.log(err);
    return { message: "Something went wrong", status: 500 };
  }
};