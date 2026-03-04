import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("."));

// Fetch live jobs from Remotive API based on skill/role query
app.get("/api/jobs", async (req, res) => {
  const { query = "software engineer", limit = 8 } = req.query;
  try {
    const url = `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(query)}&limit=20`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Remotive API failed");
    const data = await response.json();
    const jobs = (data.jobs || []).slice(0, parseInt(limit)).map(job => ({
      id:          job.id,
      title:       job.title,
      company:     job.company_name,
      logo:        job.company_logo || null,
      location:    job.candidate_required_location || "Remote",
      salary:      job.salary || "Not specified",
      tags:        job.tags || [],
      url:         job.url,
      description: job.description?.replace(/<[^>]+>/g, "").slice(0, 180) + "..." || "",
      postedAt:    job.publication_date || ""
    }));
    res.json({ success: true, jobs, total: jobs.length });
  } catch (err) {
    console.error("Jobs fetch error:", err.message);
    res.status(500).json({ success: false, error: err.message, jobs: [] });
  }
});

// Health check
app.get("/api/health", (_, res) => res.json({ status: "ok", time: new Date() }));

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ SkillBridge backend running → http://localhost:${PORT}`));
