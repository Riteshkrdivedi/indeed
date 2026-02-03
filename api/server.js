import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Profile from "./models/Profile.js";

const app = express();
const port = process.env.PORT || 4000;

const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",").map((value) => value.trim()).filter(Boolean)
  : null;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || !allowedOrigins) {
        return callback(null, true);
      }
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    }
  })
);
app.use(express.json());

const connectDb = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required");
  }
  await mongoose.connect(process.env.MONGODB_URI);
};

const getProfile = async () => {
  return Profile.findOne().lean();
};

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/profile", async (req, res) => {
  const profile = await getProfile();
  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }
  res.json(profile);
});

app.post("/profile", async (req, res) => {
  const existing = await Profile.findOne();
  if (existing) {
    return res.status(409).json({ error: "Profile already exists" });
  }
  const profile = await Profile.create(req.body);
  res.status(201).json(profile);
});

app.put("/profile", async (req, res) => {
  const updated = await Profile.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true
  });
  res.json(updated);
});

app.get("/projects", async (req, res) => {
  const profile = await getProfile();
  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }

  const skill = (req.query.skill || "").toString().trim().toLowerCase();
  let projects = profile.projects || [];

  if (skill) {
    projects = projects.filter((project) => {
      const skills = (project.skills || []).map((s) => s.toLowerCase());
      const haystack = `${project.title} ${project.description}`.toLowerCase();
      return skills.includes(skill) || haystack.includes(skill);
    });
  }

  res.json({ count: projects.length, projects });
});

app.get("/skills/top", async (req, res) => {
  const profile = await getProfile();
  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }

  const counts = {};
  const projectSkills = (profile.projects || []).flatMap((project) => project.skills || []);
  const allSkills = projectSkills.length ? projectSkills : profile.skills || [];

  allSkills.forEach((skill) => {
    const key = skill.toLowerCase();
    counts[key] = (counts[key] || 0) + 1;
  });

  const sorted = Object.entries(counts)
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill));

  res.json({ total: sorted.length, skills: sorted });
});

app.get("/search", async (req, res) => {
  const profile = await getProfile();
  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }

  const q = (req.query.q || "").toString().trim().toLowerCase();
  if (!q) {
    return res.json({ projects: [], skills: [], work: [] });
  }

  const projects = (profile.projects || []).filter((project) => {
    const text = `${project.title} ${project.description}`.toLowerCase();
    const skills = (project.skills || []).map((s) => s.toLowerCase());
    return text.includes(q) || skills.some((s) => s.includes(q));
  });

  const skills = (profile.skills || []).filter((skill) => skill.toLowerCase().includes(q));

  const work = (profile.work || []).filter((job) => {
    const text = `${job.role} ${job.company} ${job.highlights?.join(" ") || ""}`.toLowerCase();
    return text.includes(q);
  });

  res.json({ projects, skills, work });
});

app.get("/", (req, res) => {
  res.json({ message: "Profile API is running" });
});

const start = async () => {
  try {
    await connectDb();
    if (!process.env.VERCEL) {
      app.listen(port, () => {
        console.log(`API listening on ${port}`);
      });
    }
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

start();

export default app;
