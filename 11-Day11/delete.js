import dbConnect, { client } from "./db.js";

async function deleteData() {
    try {
        let db = await dbConnect();
        let collection = db.collection("login");

        let result = await collection.deleteOne({
            email: "student@gmail.com"
        });

        console.log("deleted:", result);
    } catch (error) {
        console.error("❌ Database Error:", error.message);
    } finally {
        await client.close();
    }
}

deleteData();