import dbConnect, { client } from "./db.js";

async function readData() {
    try {
        let db = await dbConnect();
        let collection = db.collection("login");

        let data = await collection.find().toArray();

        console.log("all data is here:");
        console.log(data);
    } catch (error) {
        console.error("❌ Database Error:", error.message);
    } finally {
        await client.close();
    }
}

readData();