const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("cloudinary").v2;

const Template = require("../models/Template");
const Category = require("../models/Category");
const Stats = require("../models/Stats");

/* ===============================
   CLOUDINARY
================================ */
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

const upload = multer({ storage: multer.memoryStorage() });

/* ===============================
   INIT DEFAULT DATA
================================ */
async function initData() {
    if (await Category.countDocuments() === 0) {
        await Category.insertMany([{ name: "Men" }, { name: "Women" }]);
    }

    if (await Stats.countDocuments() === 0) {
        await Stats.create({ views: 0, likes: 0 });
    }
}
initData();

/* ===============================
   DASHBOARD STATS
================================ */
router.get("/stats/dashboard", async (req, res) => {
    const stats = await Stats.findOne();
    const templates = await Template.countDocuments();

    res.json({
        views: stats.views,
        likes: stats.likes,
        templates
    });
});

/* ===============================
   CATEGORIES
================================ */
router.get("/categories", async (req, res) => {
    const categories = await Category.find();
    res.json(categories);
});

router.post("/categories", async (req, res) => {
    const category = await Category.create({ name: req.body.name });
    res.json(category);
});

router.delete("/categories/:id", async (req, res) => {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ success: true });
});

/* ===============================
   TEMPLATES
================================ */
router.post(
    "/",
    upload.fields([{ name: "beforeImg" }, { name: "afterImg" }]),
    async (req, res) => {

        const uploadImg = (file) =>
            new Promise((resolve) => {
                cloudinary.uploader.upload_stream(
                    { folder: "chronofiles" },
                    (_, result) => resolve(result.secure_url)
                ).end(file.buffer);
            });

        const beforeUrl = await uploadImg(req.files.beforeImg[0]);
        const afterUrl = await uploadImg(req.files.afterImg[0]);

        const template = await Template.create({
            title: req.body.title,
            prompt: req.body.prompt,
            category: req.body.category,
            beforeImg: beforeUrl,
            afterImg: afterUrl
        });

        res.json(template);
    }
);

router.get("/", async (req, res) => {
    const templates = await Template.find();
    res.json(templates);
});

router.put("/:id", async (req, res) => {
    const updated = await Template.findByIdAndUpdate(
        req.params.id,
        { prompt: req.body.prompt },
        { new: true }
    );
    res.json(updated);
});

router.delete("/:id", async (req, res) => {
    await Template.findByIdAndDelete(req.params.id);
    res.json({ success: true });
});

module.exports = router;
