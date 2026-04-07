import dbConnect, { client } from "./db.js";

async function updateData() {
    try {
        let db = await dbConnect();
        let collection = db.collection("login");

        let result = await collection.updateOne(
            { email: "student@gmail.com" },   // old data
            { $set: { password: "9999" } }    // new data
        );

        console.log("updated data:", result);
    } catch (error) {
        console.error("❌ Database Error:", error.message);
    } finally {
        await client.close();
    }
}

updateData();