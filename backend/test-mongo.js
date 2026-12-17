require("dotenv").config();

const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000
});

async function testMongoDB() {

    try {

        console.log("Connecting to MongoDB...");

        await client.connect();

        console.log("✅ MongoDB Connected Successfully!");

        await client.db("admin").command({
            ping: 1
        });

        console.log("✅ MongoDB Ping Successful!");

    } catch (error) {

        console.log("❌ MongoDB Connection Error:");
        console.log(error);

    } finally {

        await client.close();

        console.log("Connection closed.");

    }

}

testMongoDB();