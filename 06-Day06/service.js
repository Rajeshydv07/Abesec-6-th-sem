import { readFile, writeFile } from "./readAndWrite.js";

const FILE = "./users.json";

export const register = async (data) => {
  const users = await readFile(FILE);

  if (!users || users.length === 0) {
    await writeFile(FILE, JSON.stringify([{ id: 1, ...data }], null, 2));
    console.log("registered");
    return;
  }

  const newUser = {
    id: users[users.length - 1].id + 1,
    ...data,
  };

  users.push(newUser);

  await writeFile(FILE, JSON.stringify(users, null, 2));
  console.log("registered");
};

export const login = async (data) => {
  const users = await readFile(FILE);

  if (!users || users.length === 0) {
    console.log("no user");
    return;
  }

  const user = users.find((u) => u.email === data.email);

  if (!user) {
    console.log("not registered");
    return;
  }

  if (user.password === data.password) {
    console.log("login success");
  } else {
    console.log("wrong password");
  }
};

export const changePassword = async (email, newPassword) => {
  const users = await readFile(FILE);

  const user = users.find((u) => u.email === email);

  if (!user) {
    console.log("user not found");
    return;
  }

  user.password = newPassword;

  await writeFile(FILE, JSON.stringify(users, null, 2));
  console.log("password changed");
};

export const deleteUser = async (email) => {
  const users = await readFile(FILE);

  const remaining = users.filter((u) => u.email !== email);

  if (remaining.length === users.length) {
    console.log("user not found");
    return;
  }

  await writeFile(FILE, JSON.stringify(remaining, null, 2));
  console.log("user deleted");
};