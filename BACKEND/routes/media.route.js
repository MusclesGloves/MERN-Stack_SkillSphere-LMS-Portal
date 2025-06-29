import express from "express";
import upload from "../utils/multer.js"; // ✅ Corrected extension
import { uploadMedia } from "../utils/cloudinary.js"; // add .js if needed

const router = express.Router();

router.post("/upload-video", upload.single("file"), async (req, res) => {
    try {
        const result = await uploadMedia(req.file.path);
        res.status(200).json({
            success: true,
            message: "File uploaded successfully.",
            data: result
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error uploading file." });
    }
});

export default router;
