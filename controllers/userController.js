

import express from 'express';
import { getAllUsers, deleteUser, updateUser, addUser } from '../models/usersManager.js';

const router = express.Router();

router.get("/getallusers", async (req, res)=>{
    try {
        console.log("GET /getallusers - fetching users");
        const users = await getAllUsers();
        console.log("Users from DB:", users);
        console.log("Number of users:", users.length);
        if (users.length > 0) {
            console.log("First user:", users[0]);
            console.log("Keys in first user:", Object.keys(users[0]));
        }
        res.json(users);
    } catch(error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: error.message });
    }
});

router.delete("/deleteuser/:id", async (req, res)=>{
    const userId = req.params.id;
    const result = await deleteUser(userId);
    res.json({success: result.deletedCount > 0, message: result.deletedCount > 0 ? "User deleted successfully" : "User not found"});
});

router.put("/updateuser/:id", async (req, res)=>{
    const userId = req.params.id;
    const userData = req.body;
    const result = await updateUser(userId, userData);
    res.json({success: result.modifiedCount > 0, message: result.modifiedCount > 0 ? "User updated successfully" : "User not found"});
});

router.post("/adduser", async (req, res)=>{
    try {
        const userData = req.body;
        const result = await addUser(userData);
        res.json({success: result.insertedId ? true : false, message: "User created successfully"});
    } catch(error) {
        console.error("Error creating user:", error);
        res.status(500).json({success: false, error: error.message});
    }
});

export default router;