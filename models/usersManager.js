

import { connectDB } from '../config/db.js';
import { ObjectId } from 'mongodb';

export async function getAllUsers(){
    const db = await connectDB();
    const users = await db.collection("users").find().toArray();
    return users;
}

export async function deleteUser(userId){
    const db = await connectDB();
    const result = await db.collection("users").deleteOne({ _id: new ObjectId(userId) });
    return result;
}

export async function updateUser(userId, userData){
    const db = await connectDB();
    const result = await db.collection("users").updateOne(
        { _id: new ObjectId(userId) },
        { $set: userData }
    );
    return result;
}

export async function addUser(userData){
    const db = await connectDB();
    const result = await db.collection("users").insertOne(userData);
    return result;
}