import dbConnect, { client } from "./db.js";

async function insertData() {
    try {
        let db = await dbConnect();
        let collection = db.collection("login");

        let result = await collection.insertOne({
            email: "rajesh@gmail.com",
            password: "12345",
            gender: "male"
        });

        console.log("inserted:", result);
    } catch (error) {
        console.error("❌ Database Error:", error.message);
    } finally {
        await client.close(); // gracefully close
    }
}

insertData();