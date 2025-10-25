import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.static("public"));

app.get("/proxy", async (req, res) => {
  try {
    const videoUrl = req.query.url;
    const response = await fetch(videoUrl);
    const contentType = response.headers.get("content-type");
    res.setHeader("content-type", contentType);
    response.body.pipe(res);
  } catch (err) {
    res.status(500).send("Error loading video");
  }
});

app.listen(3000, () => console.log("✅ Server running: http://localhost:3000"));
