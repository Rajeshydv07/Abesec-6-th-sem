import { readFile as read, writeFile as write } from "fs/promises";

// Function to get data from JSON file
export const getData = async (filePath) => {
    try {
        const fileContent = await read(filePath, "utf8");

        // check if file is blank
        if (fileContent.trim().length === 0) {
            return [];
        }

        const parsedData = JSON.parse(fileContent);
        return parsedData;

    } catch (err) {

        // file not found case
        if (err.code === "ENOENT") {
            return [];
        }

        console.error("Unable to read file:", err.message);
        return [];
    }
};


// Function to save data into JSON file
export const saveData = async (filePath, content) => {
    try {
        const formattedData = JSON.stringify(content, null, 2);

        await write(filePath, formattedData, {
            encoding: "utf8"
        });

        console.log("File saved successfully!");

    } catch (err) {
        console.error("Unable to write file:", err.message);
    }
};