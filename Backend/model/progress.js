import mongoose from "mongoose";


const progressSchema = new mongoose.Schema({
title: String,
description: String,
status: { type: String, enum: ["pending", "in-progress", "done"], default: "pending" },
photos: [String],
date: { type: Date, default: Date.now }
});


export default mongoose.model("Progress", progressSchema);