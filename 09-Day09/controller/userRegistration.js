import fs from "fs/promises";

export const userRegistration = async (FILE, data) => {
  try {
    const name = data.name;
    const email = data.email;
    const password = data.password;

    if (!name || !email || !password) {
      return { message: "All fields required", status: 400 };
    }

    let users = [];

    try {
      const fileData = await fs.readFile(FILE, "utf-8");
      users = JSON.parse(fileData);
    } catch (e) {
      users = [];
    }

    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        return { message: "User already exists", status: 400 };
      }
    }

    let id = 1;
    if (users.length > 0) {
      id = users[users.length - 1].id + 1;
    }

    users.push({ id, name, email, password });

    await fs.writeFile(FILE, JSON.stringify(users, null, 2));

    return { message: "User registered successfully", status: 200 };

  } catch (err) {
    console.log("ERROR:", err);
    return { message: "Something went wrong", status: 500 };
  }
};