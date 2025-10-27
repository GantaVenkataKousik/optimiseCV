import { Resume, ATSScore } from "@/types/resume";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useState, useEffect } from "react";
import { calculateATSScore } from "@/lib/atsScoring";
import { loadJobDescription, saveJobDescription } from "@/lib/resumeStorage";
import { TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

interface ATSAnalyzerProps {
  resume: Resume;
}

const ATSAnalyzer = ({ resume }: ATSAnalyzerProps) => {
  const [jobDescription, setJobDescription] = useState("");
  const [score, setScore] = useState<ATSScore | null>(null);

  useEffect(() => {
    const saved = loadJobDescription();
    if (saved) setJobDescription(saved);
  }, []);

  const handleAnalyze = () => {
    if (!jobDescription.trim()) return;
    
    saveJobDescription(jobDescription);
    const atsScore = calculateATSScore(resume, jobDescription);
    setScore(atsScore);
  };

  const getScoreColor = (value: number) => {
    if (value >= 70) return "text-green-600";
    if (value >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBgColor = (value: number) => {
    if (value >= 70) return "bg-green-600";
    if (value >= 50) return "bg-yellow-600";
    return "bg-red-600";
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here to analyze your resume's ATS compatibility..."
            rows={10}
          />
          <Button onClick={handleAnalyze} disabled={!jobDescription.trim()}>
            Analyze ATS Score
          </Button>
        </CardContent>
      </Card>

      {score && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Overall ATS Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className={`text-6xl font-bold ${getScoreColor(score.overall)}`}>
                    {score.overall}%
                  </div>
                  <p className="text-muted-foreground mt-2">
                    {score.overall >= 70 ? "Excellent" : score.overall >= 50 ? "Good" : "Needs Improvement"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Score Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Parsability (20%)</span>
                  <span className={`text-sm font-bold ${getScoreColor(score.parsability)}`}>
                    {score.parsability}%
                  </span>
                </div>
                <Progress value={score.parsability} className={getScoreBgColor(score.parsability)} />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Keyword Match (40%)</span>
                  <span className={`text-sm font-bold ${getScoreColor(score.keywordMatch)}`}>
                    {score.keywordMatch}%
                  </span>
                </div>
                <Progress value={score.keywordMatch} className={getScoreBgColor(score.keywordMatch)} />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Section Completeness (15%)</span>
                  <span className={`text-sm font-bold ${getScoreColor(score.sectionCompleteness)}`}>
                    {score.sectionCompleteness}%
                  </span>
                </div>
                <Progress value={score.sectionCompleteness} className={getScoreBgColor(score.sectionCompleteness)} />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Format Compliance (15%)</span>
                  <span className={`text-sm font-bold ${getScoreColor(score.formatCompliance)}`}>
                    {score.formatCompliance}%
                  </span>
                </div>
                <Progress value={score.formatCompliance} className={getScoreBgColor(score.formatCompliance)} />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Content Quality (10%)</span>
                  <span className={`text-sm font-bold ${getScoreColor(score.contentQuality)}`}>
                    {score.contentQuality}%
                  </span>
                </div>
                <Progress value={score.contentQuality} className={getScoreBgColor(score.contentQuality)} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Matched Keywords ({score.matchedKeywords.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {score.matchedKeywords.map((keyword, i) => (
                  <Badge key={i} variant="secondary" className="bg-green-100 text-green-800">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {score.missingKeywords.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-red-600" />
                  Missing Keywords ({score.missingKeywords.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {score.missingKeywords.map((keyword, i) => (
                    <Badge key={i} variant="secondary" className="bg-red-100 text-red-800">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {score.suggestions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-accent" />
                  Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {score.suggestions.map((suggestion, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span className="text-sm">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default ATSAnalyzer;
