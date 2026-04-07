import { register as registerUser } from "./register.js";
import { userLogin } from "./login.js";
import { changePassword } from "./changePassword.js";
import { deleteUser } from "./deleteuser.js";

const FILE = "./users.json";

(async () => {
    console.log(await registerUser(
        { email: "raj@gmail.com", password: "1234" },
        FILE
    ));

    console.log(await userLogin(
        { email: "raj@gmail.com", password: "1234" },
        FILE
    ));

    console.log(await changePassword(
        { email: "raj@gmail.com", password: "9999" },
        FILE
    ));

    console.log(await deleteUser(
        { email: "raj@gmail.com" },
        FILE
    ));
})();