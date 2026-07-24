/**
 * TALENTAI RECRUITMENT SYSTEM - MOCK REST API SERVICES LAYER
 * Fully compatible with original data structures and LocalStorage persistence keys.
 */

const SEED_JOBS = [
  {
    id: "job-101",
    title: "Senior AI / Machine Learning Engineer",
    company: "Nexus AI Solutions",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-time",
    salary: "$160,000 - $200,000",
    minSalary: 160000,
    experienceLevel: "Senior (5+ yrs)",
    status: "Open",
    postedDate: "2026-07-15",
    description: "We are seeking a Senior AI Engineer to design, deploy, and scale LLM pipelines, fine-tune transformer models, and optimize modern vector databases in a fast-paced environment.",
    requiredSkills: ["Python", "PyTorch", "LLM Fine-tuning", "Transformers", "FastAPI", "Docker", "Vector DBs"],
    niceToHaveSkills: ["Kubernetes", "LangChain", "MLOps", "AWS"],
    applicantsCount: 14,
    recruiterId: "rec-1"
  },
  {
    id: "job-102",
    title: "Full-Stack React & Node.js Developer",
    company: "CloudScale Tech",
    location: "Remote (USA)",
    type: "Full-time",
    salary: "$130,000 - $160,000",
    minSalary: 130000,
    experienceLevel: "Mid-Senior (3-5 yrs)",
    status: "Open",
    postedDate: "2026-07-18",
    description: "Looking for a versatile Full-Stack Engineer skilled in React, TypeScript, Node.js REST APIs, PostgreSQL, and modern cloud deployment architectures.",
    requiredSkills: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "REST APIs", "Git"],
    niceToHaveSkills: ["GraphQL", "Docker", "TailwindCSS", "Next.js"],
    applicantsCount: 22,
    recruiterId: "rec-1"
  },
  {
    id: "job-103",
    title: "Lead DevOps & MLOps Architect",
    company: "DataPulse Dynamics",
    location: "Austin, TX (On-site)",
    type: "Full-time",
    salary: "$175,000 - $210,000",
    minSalary: 175000,
    experienceLevel: "Lead (7+ yrs)",
    status: "Open",
    postedDate: "2026-07-10",
    description: "Architect and manage continuous deployment pipelines for deep learning models, Kubernetes clusters, and multi-cloud serverless workflows.",
    requiredSkills: ["Kubernetes", "Docker", "Python", "CI/CD", "AWS", "Terraform", "MLOps"],
    niceToHaveSkills: ["Prometheus", "Kubeflow", "GCP"],
    applicantsCount: 8,
    recruiterId: "rec-1"
  },
  {
    id: "job-104",
    title: "Frontend UI/UX Engineer",
    company: "PixelCraft Labs",
    location: "New York, NY (Hybrid)",
    type: "Full-time",
    salary: "$115,000 - $145,000",
    minSalary: 115000,
    experienceLevel: "Mid (2-4 yrs)",
    status: "Open",
    postedDate: "2026-07-20",
    description: "Join our creative product team building interactive data visualization dashboards and glassmorphic micro-frontend components using Vanilla JS & Bootstrap.",
    requiredSkills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design", "Figma"],
    niceToHaveSkills: ["React", "D3.js", "Web Performance"],
    applicantsCount: 19,
    recruiterId: "rec-2"
  }
];

const SEED_CANDIDATE_PROFILE = {
  id: "cand-1",
  fullName: "Alex Rivera",
  email: "alex.rivera@example.com",
  phone: "+1 (555) 234-5678",
  headline: "Senior Full-Stack & AI Systems Developer",
  location: "San Francisco, CA",
  bio: "Passionate developer with 6+ years of experience constructing scalable web applications, integrating AI inference models, and optimizing database pipelines.",
  skills: [
    { name: "Python", proficiency: "Expert", category: "Backend/AI" },
    { name: "PyTorch", proficiency: "Advanced", category: "AI/ML" },
    { name: "React", proficiency: "Expert", category: "Frontend" },
    { name: "TypeScript", proficiency: "Advanced", category: "Frontend" },
    { name: "FastAPI", proficiency: "Advanced", category: "Backend" },
    { name: "Docker", proficiency: "Intermediate", category: "DevOps" },
    { name: "PostgreSQL", proficiency: "Advanced", category: "Database" },
    { name: "REST APIs", proficiency: "Expert", category: "Backend" },
    { name: "Git", proficiency: "Expert", category: "Tools" }
  ],
  experience: [
    {
      title: "Senior Software Engineer",
      company: "Cognitive Solutions",
      period: "2023 - Present",
      description: "Led development of LLM API integration layer, reduced latency by 40%, and built full-stack microservices."
    },
    {
      title: "Full-Stack Developer",
      company: "Innovate Inc.",
      period: "2020 - 2023",
      description: "Constructed web apps using React, Node.js, and PostgreSQL for enterprise client dashboards."
    }
  ],
  education: [
    {
      degree: "B.S. in Computer Science",
      institution: "University of California, Berkeley",
      year: "2020"
    }
  ]
};

const SEED_RESUMES = [
  {
    id: "res-001",
    candidateId: "cand-1",
    title: "Alex_Rivera_AI_Engineer_2026.pdf",
    versionName: "AI & ML Specialist CV",
    fileSize: "1.4 MB",
    uploadedDate: "2026-07-12",
    isPrimary: true,
    parsedSkills: ["Python", "PyTorch", "LLM Fine-tuning", "Transformers", "FastAPI", "Docker", "Vector DBs", "PostgreSQL", "REST APIs"],
    aiScore: 94
  },
  {
    id: "res-002",
    candidateId: "cand-1",
    title: "Alex_Rivera_FullStack_2026.pdf",
    versionName: "Full-Stack React & Node CV",
    fileSize: "1.1 MB",
    uploadedDate: "2026-07-10",
    isPrimary: false,
    parsedSkills: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "REST APIs", "Git", "HTML5", "CSS3"],
    aiScore: 88
  }
];

const SEED_APPLICATIONS = [
  {
    id: "app-301",
    jobId: "job-101",
    jobTitle: "Senior AI / Machine Learning Engineer",
    company: "Nexus AI Solutions",
    candidateId: "cand-1",
    candidateName: "Alex Rivera",
    candidateEmail: "alex.rivera@example.com",
    candidateHeadline: "Senior Full-Stack & AI Systems Developer",
    resumeId: "res-001",
    resumeTitle: "Alex_Rivera_AI_Engineer_2026.pdf",
    appliedDate: "2026-07-16",
    coverNote: "I have extensive experience deploying PyTorch models and building vector search systems. Excited to bring my skills to Nexus AI!",
    status: "Shortlisted", // Submitted | AI Screened | Shortlisted | Interview Scheduled | Offer | Rejected
    interviewDate: "2026-07-25 14:00 PST",
    aiMatchScore: 92,
    aiCategoryScores: {
      technical: 95,
      experience: 90,
      education: 88
    },
    skillAnalysis: {
      matched: ["Python", "PyTorch", "LLM Fine-tuning", "Transformers", "FastAPI", "Docker", "Vector DBs"],
      missing: ["LangChain"],
      additional: ["PostgreSQL", "React", "TypeScript"]
    },
    aiInsights: {
      summary: "Exceptional match for Senior AI Engineer. Candidate exhibits strong proficiency in core LLM fine-tuning, PyTorch, and Docker deployment.",
      strengths: [
        "100% required technical skills match (Python, PyTorch, FastAPI, Vector DBs)",
        "Proven 6+ years combined software engineering & AI modeling experience",
        "Mastery of modern backend containerization (Docker)"
      ],
      gaps: [
        "No explicit mention of LangChain frameworks in current resume",
        "Could elaborate on production multi-GPU deployment scale"
      ],
      recommendedQuestions: [
        "Explain how you fine-tune transformer models for specific domain classification without catastrophic forgetting.",
        "How do you optimize query latency when retrieving embeddings from a high-dimensional vector database?",
        "Describe your experience constructing containerized microservices using FastAPI and Docker."
      ]
    }
  },
  {
    id: "app-302",
    jobId: "job-102",
    jobTitle: "Full-Stack React & Node.js Developer",
    company: "CloudScale Tech",
    candidateId: "cand-1",
    candidateName: "Alex Rivera",
    candidateEmail: "alex.rivera@example.com",
    candidateHeadline: "Senior Full-Stack & AI Systems Developer",
    resumeId: "res-002",
    resumeTitle: "Alex_Rivera_FullStack_2026.pdf",
    appliedDate: "2026-07-19",
    coverNote: "I have built production React & Node apps for over 5 years and love modern clean state architectures.",
    status: "AI Screened",
    interviewDate: null,
    aiMatchScore: 89,
    aiCategoryScores: {
      technical: 92,
      experience: 86,
      education: 85
    },
    skillAnalysis: {
      matched: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Git"],
      missing: ["Express"],
      additional: ["Python", "PyTorch", "Docker"]
    },
    aiInsights: {
      summary: "High potential candidate for CloudScale Tech. Strong React and Node.js foundation.",
      strengths: [
        "Solid core frontend mastery in React and TypeScript",
        "Deep familiarity with PostgreSQL schema design"
      ],
      gaps: [
        "Resume highlights FastAPI & Python more heavily than Express.js"
      ],
      recommendedQuestions: [
        "Walk us through how you manage state and side-effects in a complex React frontend application.",
        "How do you handle database migrations and connection pooling in Node.js/PostgreSQL?"
      ]
    }
  }
];

class MockApiService {
  constructor() {
    this.initStorage();
  }

  initStorage() {
    if (!localStorage.getItem("ai_recruit_jobs")) {
      localStorage.setItem("ai_recruit_jobs", JSON.stringify(SEED_JOBS));
    }
    if (!localStorage.getItem("ai_recruit_candidate_profile")) {
      localStorage.setItem("ai_recruit_candidate_profile", JSON.stringify(SEED_CANDIDATE_PROFILE));
    }
    if (!localStorage.getItem("ai_recruit_resumes")) {
      localStorage.setItem("ai_recruit_resumes", JSON.stringify(SEED_RESUMES));
    }
    if (!localStorage.getItem("ai_recruit_applications")) {
      localStorage.setItem("ai_recruit_applications", JSON.stringify(SEED_APPLICATIONS));
    }
    if (!localStorage.getItem("ai_recruit_user")) {
      localStorage.setItem("ai_recruit_user", JSON.stringify({
        id: "cand-1",
        email: "alex.rivera@example.com",
        name: "Alex Rivera",
        role: "candidate" // candidate | recruiter
      }));
    }
  }

  async _delay(ms = 250) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /* AUTH */
  async login(email, password, role = "candidate") {
    await this._delay();
    const user = {
      id: role === "recruiter" ? "rec-1" : "cand-1",
      email: email,
      name: role === "recruiter" ? "Sarah Jenkins (Recruiter)" : "Alex Rivera",
      role: role
    };
    localStorage.setItem("ai_recruit_user", JSON.stringify(user));
    return { status: 200, data: { token: "mock-jwt-token-xyz-123", user } };
  }

  async register(userData) {
    await this._delay();
    const newUser = {
      id: userData.role === "recruiter" ? `rec-${Date.now()}` : `cand-${Date.now()}`,
      email: userData.email,
      name: userData.fullName,
      role: userData.role
    };
    localStorage.setItem("ai_recruit_user", JSON.stringify(newUser));
    return { status: 201, data: { token: "mock-jwt-token-xyz-123", user: newUser } };
  }

  async getCurrentUser() {
    await this._delay(50);
    const user = JSON.parse(localStorage.getItem("ai_recruit_user"));
    return { status: 200, data: user };
  }

  async logout() {
    await this._delay(50);
    localStorage.removeItem("ai_recruit_user");
    return { status: 200, data: { message: "Logged out successfully" } };
  }

  /* JOBS */
  async getJobs(filters = {}) {
    await this._delay();
    let jobs = JSON.parse(localStorage.getItem("ai_recruit_jobs")) || [];
    
    if (filters.search) {
      const q = filters.search.toLowerCase();
      jobs = jobs.filter(j => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.description.toLowerCase().includes(q));
    }
    if (filters.minSalary) {
      jobs = jobs.filter(j => j.minSalary >= parseInt(filters.minSalary));
    }
    if (filters.skill) {
      jobs = jobs.filter(j => j.requiredSkills.some(s => s.toLowerCase() === filters.skill.toLowerCase()));
    }
    return { status: 200, data: jobs };
  }

  async getJobById(id) {
    await this._delay();
    const jobs = JSON.parse(localStorage.getItem("ai_recruit_jobs")) || [];
    const job = jobs.find(j => j.id === id);
    if (!job) return { status: 404, error: "Job posting not found" };
    return { status: 200, data: job };
  }

  async createJob(jobData) {
    await this._delay();
    const jobs = JSON.parse(localStorage.getItem("ai_recruit_jobs")) || [];
    const newJob = {
      id: `job-${Date.now()}`,
      title: jobData.title,
      company: jobData.company || "Nexus AI Solutions",
      location: jobData.location,
      type: jobData.type || "Full-time",
      salary: jobData.salary,
      minSalary: parseInt(jobData.minSalary || 100000),
      experienceLevel: jobData.experienceLevel || "Mid-Senior",
      status: "Open",
      postedDate: new Date().toISOString().split("T")[0],
      description: jobData.description,
      requiredSkills: jobData.requiredSkills || [],
      niceToHaveSkills: jobData.niceToHaveSkills || [],
      applicantsCount: 0,
      recruiterId: "rec-1"
    };
    jobs.unshift(newJob);
    localStorage.setItem("ai_recruit_jobs", JSON.stringify(jobs));
    return { status: 201, data: newJob };
  }

  /* PROFILE & RESUMES */
  async getCandidateProfile() {
    await this._delay();
    const profile = JSON.parse(localStorage.getItem("ai_recruit_candidate_profile"));
    return { status: 200, data: profile };
  }

  async updateCandidateProfile(updatedData) {
    await this._delay();
    const profile = JSON.parse(localStorage.getItem("ai_recruit_candidate_profile"));
    const merged = { ...profile, ...updatedData };
    localStorage.setItem("ai_recruit_candidate_profile", JSON.stringify(merged));
    return { status: 200, data: merged };
  }

  async getResumes() {
    await this._delay();
    const resumes = JSON.parse(localStorage.getItem("ai_recruit_resumes")) || [];
    return { status: 200, data: resumes };
  }

  async uploadResume(resumeData) {
    await this._delay(400);
    const resumes = JSON.parse(localStorage.getItem("ai_recruit_resumes")) || [];
    
    const defaultParsedSkills = ["Python", "JavaScript", "HTML5", "CSS3", "Git", "REST APIs", "React"];
    if (resumeData.title && (resumeData.title.toLowerCase().includes("ai") || resumeData.title.toLowerCase().includes("ml"))) {
      defaultParsedSkills.push("PyTorch", "LLM Fine-tuning", "Vector DBs");
    }

    const newResume = {
      id: `res-${Date.now()}`,
      candidateId: "cand-1",
      title: resumeData.title || "Uploaded_Resume.pdf",
      versionName: resumeData.versionName || "Custom AI Resume",
      fileSize: "1.2 MB",
      uploadedDate: new Date().toISOString().split("T")[0],
      isPrimary: resumes.length === 0,
      parsedSkills: defaultParsedSkills,
      aiScore: Math.floor(Math.random() * 15) + 82
    };

    resumes.push(newResume);
    localStorage.setItem("ai_recruit_resumes", JSON.stringify(resumes));
    return { status: 201, data: newResume };
  }

  async setPrimaryResume(resumeId) {
    await this._delay();
    let resumes = JSON.parse(localStorage.getItem("ai_recruit_resumes")) || [];
    resumes = resumes.map(r => ({
      ...r,
      isPrimary: r.id === resumeId
    }));
    localStorage.setItem("ai_recruit_resumes", JSON.stringify(resumes));
    return { status: 200, data: resumes };
  }

  /* APPLICATIONS */
  async getCandidateApplications() {
    await this._delay();
    const apps = JSON.parse(localStorage.getItem("ai_recruit_applications")) || [];
    return { status: 200, data: apps };
  }

  async applyForJob(applicationPayload) {
    await this._delay(400);
    const apps = JSON.parse(localStorage.getItem("ai_recruit_applications")) || [];
    const jobRes = await this.getJobById(applicationPayload.jobId);
    if (jobRes.status !== 200) return jobRes;

    const job = jobRes.data;
    const resumes = JSON.parse(localStorage.getItem("ai_recruit_resumes")) || [];
    const chosenResume = resumes.find(r => r.id === applicationPayload.resumeId) || resumes[0];

    const candSkills = chosenResume ? chosenResume.parsedSkills : [];
    const reqSkills = job.requiredSkills || [];
    const matched = reqSkills.filter(s => candSkills.some(cs => cs.toLowerCase() === s.toLowerCase()));
    const missing = reqSkills.filter(s => !candSkills.some(cs => cs.toLowerCase() === s.toLowerCase()));
    const additional = candSkills.filter(s => !reqSkills.some(rs => rs.toLowerCase() === s.toLowerCase()));

    const matchPercent = Math.min(98, Math.max(60, Math.floor((matched.length / Math.max(1, reqSkills.length)) * 100)));

    const newApp = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      candidateId: "cand-1",
      candidateName: "Alex Rivera",
      candidateEmail: "alex.rivera@example.com",
      candidateHeadline: "Senior Full-Stack & AI Systems Developer",
      resumeId: chosenResume ? chosenResume.id : "res-001",
      resumeTitle: chosenResume ? chosenResume.title : "Alex_Rivera_AI_Engineer_2026.pdf",
      appliedDate: new Date().toISOString().split("T")[0],
      coverNote: applicationPayload.coverNote || "Application submitted via platform.",
      status: "Submitted",
      interviewDate: null,
      aiMatchScore: matchPercent,
      aiCategoryScores: {
        technical: matchPercent,
        experience: Math.min(95, matchPercent + 2),
        education: 88
      },
      skillAnalysis: {
        matched,
        missing,
        additional
      },
      aiInsights: {
        summary: `AI analysis shows a ${matchPercent}% fit. Candidate covers ${matched.length} out of ${reqSkills.length} core job skill requirements.`,
        strengths: matched.map(m => `Proven proficiency in required skill: ${m}`),
        gaps: missing.map(m => `Missing explicit requirement: ${m}`),
        recommendedQuestions: [
          `How have you demonstrated ${matched[0] || 'core engineering principles'} in your recent production projects?`,
          `How would you adapt to work with ${missing[0] || 'new tech stacks'} if hired?`
        ]
      }
    };

    apps.unshift(newApp);
    localStorage.setItem("ai_recruit_applications", JSON.stringify(apps));

    const jobs = JSON.parse(localStorage.getItem("ai_recruit_jobs")) || [];
    const targetJob = jobs.find(j => j.id === job.id);
    if (targetJob) {
      targetJob.applicantsCount += 1;
      localStorage.setItem("ai_recruit_jobs", JSON.stringify(jobs));
    }

    return { status: 201, data: newApp };
  }

  async getRecruiterApplications(jobId = null) {
    await this._delay();
    let apps = JSON.parse(localStorage.getItem("ai_recruit_applications")) || [];
    if (jobId) {
      apps = apps.filter(a => a.jobId === jobId);
    }
    return { status: 200, data: apps };
  }

  async getApplicationById(appId) {
    await this._delay();
    const apps = JSON.parse(localStorage.getItem("ai_recruit_applications")) || [];
    const app = apps.find(a => a.id === appId);
    if (!app) return { status: 404, error: "Application not found" };
    return { status: 200, data: app };
  }

  async updateApplicationStatus(appId, status, interviewDate = null) {
    await this._delay();
    let apps = JSON.parse(localStorage.getItem("ai_recruit_applications")) || [];
    const appIndex = apps.findIndex(a => a.id === appId);
    if (appIndex === -1) return { status: 404, error: "Application not found" };

    apps[appIndex].status = status;
    if (interviewDate) {
      apps[appIndex].interviewDate = interviewDate;
    }
    localStorage.setItem("ai_recruit_applications", JSON.stringify(apps));
    return { status: 200, data: apps[appIndex] };
  }
}

const mockApi = new MockApiService();
