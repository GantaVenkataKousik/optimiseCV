import { Resume, ATSScore } from "@/types/resume";

export const calculateATSScore = (resume: Resume, jobDescription: string): ATSScore => {
  const jdText = jobDescription.toLowerCase();
  const resumeText = serializeResume(resume).toLowerCase();

  // Extract keywords from JD
  const jdKeywords = extractKeywords(jdText);
  const resumeKeywords = extractKeywords(resumeText);

  // Calculate scores
  const parsability = calculateParsabilityScore(resume);
  const keywordMatch = calculateKeywordMatchScore(jdKeywords, resumeKeywords);
  const sectionCompleteness = calculateSectionCompletenessScore(resume);
  const formatCompliance = calculateFormatComplianceScore(resume);
  const contentQuality = calculateContentQualityScore(resume);

  // Weighted average
  const overall = Math.round(
    parsability * 0.2 +
    keywordMatch * 0.4 +
    sectionCompleteness * 0.15 +
    formatCompliance * 0.15 +
    contentQuality * 0.1
  );

  // Find matched and missing keywords
  const matchedKeywords = jdKeywords.filter(kw => resumeKeywords.includes(kw));
  const missingKeywords = jdKeywords.filter(kw => !resumeKeywords.includes(kw)).slice(0, 10);

  const suggestions = generateSuggestions(resume, missingKeywords, overall);

  return {
    overall,
    parsability,
    keywordMatch,
    sectionCompleteness,
    formatCompliance,
    contentQuality,
    matchedKeywords: matchedKeywords.slice(0, 20),
    missingKeywords,
    suggestions,
  };
};

const extractKeywords = (text: string): string[] => {
  // Remove common words
  const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been', 'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can']);
  
  // Extract words and bigrams
  const words = text.match(/\b[a-z]{3,}\b/g) || [];
  const filtered = words.filter(w => !stopWords.has(w));
  
  // Count frequency and return top keywords
  const frequency = filtered.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 50)
    .map(([word]) => word);
};

const calculateParsabilityScore = (resume: Resume): number => {
  let score = 100;
  
  // Check if basic info is present
  if (!resume.basics.name) score -= 10;
  if (!resume.basics.email) score -= 10;
  if (!resume.basics.phone) score -= 5;
  
  // Check for content in sections
  if (resume.work.length === 0) score -= 20;
  if (resume.education.length === 0) score -= 15;
  if (resume.skills.length === 0) score -= 15;
  
  return Math.max(0, score);
};

const calculateKeywordMatchScore = (jdKeywords: string[], resumeKeywords: string[]): number => {
  if (jdKeywords.length === 0) return 0;
  
  const matched = jdKeywords.filter(kw => resumeKeywords.includes(kw)).length;
  return Math.round((matched / jdKeywords.length) * 100);
};

const calculateSectionCompletenessScore = (resume: Resume): number => {
  let score = 0;
  
  // Required sections
  if (resume.basics.name && resume.basics.email) score += 25;
  if (resume.work.length > 0) score += 25;
  if (resume.education.length > 0) score += 25;
  if (resume.skills.length > 0) score += 25;
  
  return score;
};

const calculateFormatComplianceScore = (resume: Resume): number => {
  let score = 100;
  
  // Check for proper formatting (this is a simple check)
  // In a real implementation, you'd check for tables, images, etc.
  
  // Check work experience has highlights
  const workWithoutHighlights = resume.work.filter(w => !w.highlights || w.highlights.length === 0);
  score -= workWithoutHighlights.length * 5;
  
  return Math.max(0, score);
};

const calculateContentQualityScore = (resume: Resume): number => {
  let score = 0;
  let totalBullets = 0;
  let actionVerbBullets = 0;
  let quantifiedBullets = 0;
  
  const actionVerbs = new Set(['led', 'managed', 'developed', 'created', 'implemented', 'designed', 'built', 'improved', 'increased', 'decreased', 'achieved', 'delivered', 'launched', 'coordinated', 'analyzed', 'optimized']);
  const quantifiers = /\d+%|\d+\+|\d+x|[$€£]\d+/i;
  
  resume.work.forEach(job => {
    job.highlights?.forEach(highlight => {
      totalBullets++;
      const lower = highlight.toLowerCase();
      
      // Check for action verbs
      const firstWord = lower.split(' ')[0];
      if (actionVerbs.has(firstWord)) actionVerbBullets++;
      
      // Check for quantified results
      if (quantifiers.test(highlight)) quantifiedBullets++;
    });
  });
  
  if (totalBullets > 0) {
    score = Math.round(
      (actionVerbBullets / totalBullets) * 50 +
      (quantifiedBullets / totalBullets) * 50
    );
  }
  
  return score;
};

const serializeResume = (resume: Resume): string => {
  let text = `${resume.basics.name} ${resume.basics.label} ${resume.basics.email} ${resume.basics.summary}`;
  
  resume.work.forEach(job => {
    text += ` ${job.company} ${job.position} ${job.summary} ${job.highlights?.join(' ')}`;
  });
  
  resume.education.forEach(edu => {
    text += ` ${edu.institution} ${edu.area} ${edu.studyType}`;
  });
  
  resume.skills.forEach(skill => {
    text += ` ${skill.name} ${skill.keywords?.join(' ')}`;
  });
  
  return text;
};

const generateSuggestions = (resume: Resume, missingKeywords: string[], overallScore: number): string[] => {
  const suggestions: string[] = [];
  
  if (overallScore < 50) {
    suggestions.push("Your ATS score is low. Focus on matching key skills from the job description.");
  }
  
  if (missingKeywords.length > 5) {
    suggestions.push(`Add these missing keywords: ${missingKeywords.slice(0, 3).join(', ')}`);
  }
  
  if (resume.work.length === 0) {
    suggestions.push("Add work experience to improve your resume.");
  }
  
  if (resume.skills.length === 0) {
    suggestions.push("Add a skills section with relevant keywords.");
  }
  
  const workWithoutMetrics = resume.work.filter(w => 
    !w.highlights?.some(h => /\d+%|\d+\+|\d+x|[$€£]\d+/i.test(h))
  );
  
  if (workWithoutMetrics.length > 0) {
    suggestions.push("Add quantified achievements to your work experience (e.g., '30% increase', '5+ projects').");
  }
  
  return suggestions;
};
