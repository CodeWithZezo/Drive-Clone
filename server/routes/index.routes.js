const express = require('express');
const auth = require('../middlewares/authe');
const File = require('../models/File.model')
const multer =require('multer')
const router = express.Router();

router.get('/profile', auth, (req, res) => {
  res.json({ message: 'Welcome!', user: {
    username:req.user.username,
  } });
});



// ----------------- Multer Setup -----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// ----------------- Upload Route -----------------
router.post("/upload", auth, upload.array("myFiles", 10), async (req, res) => {
  const user = req.user;

  try {
    const savedFiles = await Promise.all(
      req.files.map(async (file) => {
        const newFile = new File({
          userId: user.id,
          email: user.email,
          filename: file.filename,
          path: `http://localhost:3000/uploads/${file.filename}`
        });

        return await newFile.save();
      })
    );

    res.json({ success: true, files: savedFiles });
  } catch (err) {
    console.error("Error saving files to DB:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
});



// ----------------- get files Route -----------------

router.get("/my-files", auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const files = await File.find({ userId });

    res.json({ files });
  } catch (err) {
    console.error("Error fetching files:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
