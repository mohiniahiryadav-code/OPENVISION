import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: 'Contributor' },
    bio: { type: String, default: 'Open-source smart glasses builder & maker.' },
    githubUsername: { type: String, default: '' },
    skills: { type: [String], default: ['ESP32-CAM', 'Computer Vision'] },
    contributions: { type: Number, default: 0 },
    badges: { type: [String], default: ['Early Adopter'] },
    preferences: {
      theme: { type: String, default: 'dark' },
      defaultAiUrl: { type: String, default: 'http://127.0.0.1:8000' },
      privacyAutoStopStream: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
    techStack: { type: [String], default: [] },
    hardware: { type: [String], default: [] },
    githubUrl: { type: String, required: true },
    docsUrl: { type: String, default: '/docs' },
    stars: { type: Number, default: 0 },
    forks: { type: Number, default: 0 },
    contributors: { type: [String], default: [] },
    author: { type: String, default: 'OpenVision Core' },
    license: { type: String, default: 'MIT' },
    estimatedCostUsd: { type: Number, default: 35 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const deviceSchema = new mongoose.Schema(
  {
    ownerId: { type: String, required: true },
    name: { type: String, required: true },
    boardType: { type: String, default: 'AI-Thinker ESP32-CAM' },
    ipAddress: { type: String, required: true },
    streamUrl: { type: String, required: true },
    snapshotUrl: { type: String, default: '' },
    statusUrl: { type: String, default: '' },
    resolution: { type: String, default: 'VGA (640x480)' },
    lastConnectedAt: { type: Date, default: null },
    activityHistory: {
      type: [
        {
          event: String,
          timestamp: { type: Date, default: Date.now },
          details: String,
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

const discussionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['Discussion', 'Q&A', 'Feature Request', 'Bug Report'], default: 'Discussion' },
    title: { type: String, required: true },
    body: { type: String, required: true },
    author: { type: String, required: true },
    tags: { type: [String], default: [] },
    upvotes: { type: Number, default: 0 },
    replies: {
      type: [
        {
          author: String,
          body: String,
          createdAt: { type: Date, default: Date.now },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

const snippetSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    hardware: { type: String, required: true },
    language: { type: String, default: 'cpp' },
    description: { type: String, required: true },
    code: { type: String, required: true },
    githubUrl: { type: String, default: 'https://github.com/openvision-org/openvision-firmware' },
    author: { type: String, default: 'OpenVision Core' },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
export const Device = mongoose.models.Device || mongoose.model('Device', deviceSchema);
export const Discussion = mongoose.models.Discussion || mongoose.model('Discussion', discussionSchema);
export const Snippet = mongoose.models.Snippet || mongoose.model('Snippet', snippetSchema);
