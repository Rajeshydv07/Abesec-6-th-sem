import dbConnect, { client } from "./db.js";

async function createData() {
    try {
        let db = await dbConnect();
        let collection = db.collection("login");

        let result = await collection.insertOne({
            email: "student@gmail.com",
            password: "12345",
            gender: "male"
        });

        console.log("data inserted!", result);
    } catch (error) {
        console.error("❌ Database Error:", error.message);
    } finally {
        await client.close(); // properly close connection
    }
}

createData();