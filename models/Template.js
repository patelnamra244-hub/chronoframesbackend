const mongoose = require("mongoose");

const TemplateSchema = new mongoose.Schema({
    title: String,
    beforeImg: String,
    afterImg: String,
    prompt: String,
    category: String   // 👈 NEW
});

module.exports = mongoose.model("Template", TemplateSchema);
