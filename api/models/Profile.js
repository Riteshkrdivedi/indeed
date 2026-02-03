import mongoose from "mongoose";

const EducationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true },
    school: { type: String, required: true },
    year: { type: String, required: true }
  },
  { _id: false }
);

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    links: { type: [String], default: [] },
    skills: { type: [String], default: [] }
  },
  { _id: false }
);

const WorkSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    company: { type: String, required: true },
    start: { type: String, required: true },
    end: { type: String, required: true },
    highlights: { type: [String], default: [] }
  },
  { _id: false }
);

const LinksSchema = new mongoose.Schema(
  {
    github: { type: String, required: true },
    linkedin: { type: String, required: true },
    portfolio: { type: String, required: true },
    resume: { type: String, required: true }
  },
  { _id: false }
);

const ProfileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    education: { type: [EducationSchema], default: [] },
    skills: { type: [String], default: [] },
    projects: { type: [ProjectSchema], default: [] },
    work: { type: [WorkSchema], default: [] },
    links: { type: LinksSchema, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Profile", ProfileSchema);