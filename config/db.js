import { MongoClient } from 'mongodb';

const url = "mongodb+srv://klef:Arjun1307@cluster0.691tk27.mongodb.net/?appName=Cluster0"
const dbName = "fedf";

const client = new MongoClient(url);

let db;

export async function connectDB() {
     if (!db) {
        await  client.connect();
        db = client.db(dbName);
    }
    return db;
} 