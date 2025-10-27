import { useState, useEffect } from "react";
import { Resume } from "@/types/resume";
import { loadResume, saveResume, getInitialResume, clearResume } from "@/lib/resumeStorage";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, FileText, Download, Upload, Trash2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import BasicsEditor from "@/components/resume-editor/BasicsEditor";
import WorkEditor from "@/components/resume-editor/WorkEditor";
import EducationEditor from "@/components/resume-editor/EducationEditor";
import SkillsEditor from "@/components/resume-editor/SkillsEditor";
import ResumePreview from "@/components/resume-editor/ResumePreview";
import ATSAnalyzer from "@/components/resume-editor/ATSAnalyzer";
import { exportToPDF, exportToText } from "@/lib/exportResume";

const ResumeEditor = () => {
  const [resume, setResume] = useState<Resume>(getInitialResume());
  const [activeTab, setActiveTab] = useState("basics");
  const { toast } = useToast();

  useEffect(() => {
    const savedResume = loadResume();
    if (savedResume) {
      setResume(savedResume);
      toast({
        title: "Resume loaded",
        description: "Your previous work has been restored.",
      });
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      saveResume(resume);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [resume]);

  const handleClearData = () => {
    if (confirm("Are you sure you want to clear all resume data? This cannot be undone.")) {
      clearResume();
      setResume(getInitialResume());
      toast({
        title: "Data cleared",
        description: "All resume data has been removed from your browser.",
      });
    }
  };

  const handleExportPDF = async () => {
    try {
      await exportToPDF(resume);
      toast({
        title: "PDF exported",
        description: "Your resume has been downloaded as PDF.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Could not generate PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleExportText = () => {
    try {
      exportToText(resume);
      toast({
        title: "Text exported",
        description: "Your resume has been downloaded as TXT.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Could not generate text file. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Resume Builder</h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                <AlertCircle className="w-4 h-4" />
                Everything stays in your browser - 100% private
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportText}>
                <FileText className="w-4 h-4 mr-2" />
                Export TXT
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportPDF}>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="destructive" size="sm" onClick={handleClearData}>
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Your resume is automatically saved to your browser's local storage. No data is sent to any server.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          <div className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="basics">Basics</TabsTrigger>
                <TabsTrigger value="work">Work</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="ats">ATS</TabsTrigger>
              </TabsList>

              <TabsContent value="basics" className="mt-6">
                <BasicsEditor
                  basics={resume.basics}
                  onChange={(basics) => setResume({ ...resume, basics })}
                />
              </TabsContent>

              <TabsContent value="work" className="mt-6">
                <WorkEditor
                  work={resume.work}
                  onChange={(work) => setResume({ ...resume, work })}
                />
              </TabsContent>

              <TabsContent value="education" className="mt-6">
                <EducationEditor
                  education={resume.education}
                  onChange={(education) => setResume({ ...resume, education })}
                />
              </TabsContent>

              <TabsContent value="skills" className="mt-6">
                <SkillsEditor
                  skills={resume.skills}
                  onChange={(skills) => setResume({ ...resume, skills })}
                />
              </TabsContent>

              <TabsContent value="ats" className="mt-6">
                <ATSAnalyzer resume={resume} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Preview Panel */}
          <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
            <ResumePreview resume={resume} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeEditor;
