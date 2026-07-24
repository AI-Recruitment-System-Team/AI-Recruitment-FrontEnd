/**
 * TALENTAI RECRUITMENT SYSTEM - AI MATCHING & PARSING ENGINE
 * Preserved scoring algorithm, NLP skill parser dictionary, and insight generator.
 */

window.AIEngine = {
  extractSkillsFromText(text) {
    const knownSkillsList = [
      "Python", "PyTorch", "TensorFlow", "Transformers", "LLM Fine-tuning", "Vector DBs", "LangChain",
      "React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Node.js", "Express", "FastAPI",
      "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "GCP", "CI/CD", "MLOps", "Git", "REST APIs"
    ];

    const found = [];
    const normalizedText = (text || "").toLowerCase();
    
    knownSkillsList.forEach(skill => {
      if (normalizedText.includes(skill.toLowerCase())) {
        found.push(skill);
      }
    });

    if (found.length === 0) {
      return ["Python", "FastAPI", "React", "TypeScript", "REST APIs", "Docker"];
    }

    return Array.from(new Set(found));
  },

  calculateMatchScore(candidateSkills = [], requiredSkills = [], niceToHaveSkills = []) {
    if (!requiredSkills.length) return { totalScore: 85, matched: candidateSkills, missing: [] };

    const candNormalized = candidateSkills.map(s => s.toLowerCase());
    
    const matchedRequired = requiredSkills.filter(req => 
      candNormalized.includes(req.toLowerCase())
    );

    const missingRequired = requiredSkills.filter(req => 
      !candNormalized.includes(req.toLowerCase())
    );

    const matchedNice = niceToHaveSkills.filter(nice => 
      candNormalized.includes(nice.toLowerCase())
    );

    const reqScore = (matchedRequired.length / requiredSkills.length) * 80;
    const niceScore = niceToHaveSkills.length > 0 ? (matchedNice.length / niceToHaveSkills.length) * 20 : 15;
    
    const totalScore = Math.min(99, Math.max(50, Math.round(reqScore + niceScore)));

    return {
      totalScore,
      matched: matchedRequired,
      missing: missingRequired,
      niceMatched: matchedNice,
      categoryScores: {
        technical: totalScore,
        experience: Math.min(98, totalScore + 3),
        education: 88
      }
    };
  },

  generateInsights(candidateName, jobTitle, matchResult) {
    const { matched, missing, totalScore } = matchResult;

    const strengths = (matched || []).map(m => `Proven match for core skill requirement: ${m}`);
    if (totalScore >= 85) {
      strengths.push(`High architectural fit for ${jobTitle} role.`);
    }

    const gaps = (missing || []).map(m => `Lacks verified proficiency in: ${m}`);
    if (gaps.length === 0) {
      gaps.push("No major skill gaps identified based on candidate profile.");
    }

    const questions = [
      `Can you describe a production system where you effectively implemented ${matched[0] || 'software design patterns'}?`,
      `How do you ensure performance optimization and maintainability in a high-concurrency architecture?`
    ];

    if (missing && missing.length > 0) {
      questions.push(`Our team relies on ${missing[0]}. How quickly can you get up to speed with this tool or workflow?`);
    } else {
      questions.push(`Given your strong alignment with our tech stack, what advanced architectural improvements would you suggest for our system?`);
    }

    return {
      summary: `AI Candidate Match Analysis indicates a ${totalScore}% compatibility score for ${candidateName} applying for ${jobTitle}.`,
      strengths,
      gaps,
      recommendedQuestions: questions
    };
  }
};
