/**
 * Populates the database with sample data for local development.
 * Run with: npm run seed
 */
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const User = require("../models/User");
const Profile = require("../models/Profile");
const Company = require("../models/Company");
const Roadmap = require("../models/Roadmap");
const Internship = require("../models/Internship");
const Course = require("../models/Course");
const Testimonial = require("../models/Testimonial");

const companies = [
  { name: "Google", logo: "/logos/google.svg", industry: "Technology" },
  { name: "Microsoft", logo: "/logos/microsoft.svg", industry: "Technology" },
  { name: "Amazon", logo: "/logos/amazon.svg", industry: "E-commerce" },
  { name: "Adobe", logo: "/logos/adobe.svg", industry: "Software" },
  { name: "Meta", logo: "/logos/meta.svg", industry: "Social Media" },
  { name: "Netflix", logo: "/logos/netflix.svg", industry: "Entertainment" },
  { name: "Apple", logo: "/logos/apple.svg", industry: "Technology" },
  { name: "Uber", logo: "/logos/uber.svg", industry: "Mobility" },
  { name: "Atlassian", logo: "/logos/atlassian.svg", industry: "Software" },
];

const roadmaps = [
  {
    title: "Full Stack Development",
    slug: "full-stack-development",
    category: "Full Stack",
    duration: "6 months",
    difficulty: "Intermediate",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    description: "Become a job-ready full stack developer from the ground up.",
  },
  {
    title: "Data Science",
    slug: "data-science",
    category: "Data Science",
    duration: "8 months",
    difficulty: "Intermediate",
    skills: ["Python", "Pandas", "Statistics", "SQL"],
    description: "Master data analysis, visualization and predictive modeling.",
  },
  {
    title: "AI Engineer",
    slug: "ai-engineer",
    category: "AI Engineer",
    duration: "9 months",
    difficulty: "Advanced",
    skills: ["Python", "PyTorch", "LLMs", "MLOps"],
    description: "Build and deploy real-world machine learning systems.",
  },
  {
    title: "Android Development",
    slug: "android-development",
    category: "Android",
    duration: "5 months",
    difficulty: "Beginner",
    skills: ["Kotlin", "Jetpack Compose", "Firebase"],
    description: "Design and ship native Android applications.",
  },
  {
    title: "Java Backend Development",
    slug: "java-backend-development",
    category: "Java",
    duration: "6 months",
    difficulty: "Intermediate",
    skills: ["Java", "Spring Boot", "MySQL"],
    description: "Build scalable backend systems with Java and Spring.",
  },
  {
    title: "Python Programming",
    slug: "python-programming",
    category: "Python",
    duration: "4 months",
    difficulty: "Beginner",
    skills: ["Python", "OOP", "APIs"],
    description: "Go from Python basics to building real applications.",
  },
  {
    title: "Cloud Computing",
    slug: "cloud-computing",
    category: "Cloud",
    duration: "5 months",
    difficulty: "Intermediate",
    skills: ["AWS", "Docker", "Kubernetes"],
    description: "Learn to design and deploy cloud-native infrastructure.",
  },
  {
    title: "Cyber Security",
    slug: "cyber-security",
    category: "Cyber Security",
    duration: "7 months",
    difficulty: "Advanced",
    skills: ["Network Security", "Ethical Hacking", "SIEM"],
    description: "Protect systems and networks as a security professional.",
  },
];

const testimonials = [
  {
    studentName: "Ananya Sharma",
    companyName: "Google",
    role: "SDE Intern",
    rating: 5,
    message: "Diragrad's roadmap and mock interviews got me fully interview-ready in weeks.",
    isFeatured: true,
  },
  {
    studentName: "Rohit Verma",
    companyName: "Microsoft",
    role: "Software Engineer",
    rating: 5,
    message: "The skill gap analysis showed exactly what I was missing before I applied.",
    isFeatured: true,
  },
  {
    studentName: "Priya Nair",
    companyName: "Amazon",
    role: "Data Analyst Intern",
    rating: 4,
    message: "The resume builder and ATS checker made my applications stand out.",
    isFeatured: true,
  },
];

const seed = async () => {
  await connectDB();

  console.log("Clearing existing sample collections...");
  await Promise.all([
    Company.deleteMany(),
    Roadmap.deleteMany(),
    Internship.deleteMany(),
    Course.deleteMany(),
    Testimonial.deleteMany(),
  ]);

  console.log("Seeding companies...");
  const createdCompanies = await Company.insertMany(companies);

  console.log("Seeding roadmaps...");
  await Roadmap.insertMany(roadmaps);

  console.log("Seeding internships...");
  const internships = createdCompanies.slice(0, 6).map((company, i) => ({
    title: ["SDE Intern", "Frontend Intern", "Data Analyst Intern", "ML Intern", "Product Intern", "Backend Intern"][i],
    company: company._id,
    location: i % 2 === 0 ? "Remote" : "Bengaluru, India",
    salary: `₹${(30 + i * 5)},000/mo`,
    deadline: new Date(Date.now() + (15 + i * 5) * 24 * 60 * 60 * 1000),
    requiredSkills: ["JavaScript", "Problem Solving"],
    description: "Work alongside senior engineers on real production systems.",
  }));
  await Internship.insertMany(internships);

  console.log("Seeding courses...");
  const courses = roadmaps.slice(0, 6).map((r) => ({
    title: `${r.title} Masterclass`,
    slug: `${r.slug}-masterclass`,
    category: r.category,
    level: r.difficulty,
    duration: r.duration,
    price: 0,
    rating: 4.5 + Math.random() * 0.4,
    enrolledCount: Math.floor(Math.random() * 5000) + 500,
    description: r.description,
  }));
  await Course.insertMany(courses);

  console.log("Seeding testimonials...");
  await Testimonial.insertMany(testimonials);

  console.log("Ensuring an admin user exists (admin@diragrad.com / Admin@123)...");
  const existingAdmin = await User.findOne({ email: "admin@diragrad.com" });
  if (!existingAdmin) {
    const admin = await User.create({
      name: "Diragrad Admin",
      email: "admin@diragrad.com",
      password: "Admin@123",
      role: "admin",
      isVerified: true,
    });
    await Profile.create({ user: admin._id });
  }

  console.log("Seed complete.");
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
