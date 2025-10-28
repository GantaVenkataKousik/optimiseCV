import { useState, useEffect } from "react";
import { Resume } from "@/types/resume";
import { loadResume, saveResume, getInitialResume, clearResume } from "@/lib/resumeStorage";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Download, Trash2, Settings2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BasicsEditor from "@/components/resume-editor/BasicsEditor";
import WorkEditor from "@/components/resume-editor/WorkEditor";
import EducationEditor from "@/components/resume-editor/EducationEditor";
import SkillsEditor from "@/components/resume-editor/SkillsEditor";
import ResumePreview from "@/components/resume-editor/ResumePreview";
import ATSAnalyzer from "@/components/resume-editor/ATSAnalyzer";
import ColorThemeSelector from "@/components/resume-editor/ColorThemeSelector";
import FontSelector from "@/components/resume-editor/FontSelector";
import SectionManager from "@/components/resume-editor/SectionManager";
import { exportToPDF, exportToText } from "@/lib/exportResume";
import logo from "@/assets/optimise-cv-logo.png";

const ResumeEditor = () => {
  const [resume, setResume] = useState<Resume>(getInitialResume());
  const [activeTab, setActiveTab] = useState("basics");
  const [showCustomization, setShowCustomization] = useState(false);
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
    <div className="min-h-screen bg-gradient-to-br from-background via-surface to-background">
      {/* Header with gradient */}
      <header className="bg-gradient-to-r from-primary via-accent to-primary/90 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="OptimiseCV" className="h-10 w-auto brightness-0 invert" />
              <h1 className="text-xl font-bold text-primary-foreground">Resume Builder</h1>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => setShowCustomization(!showCustomization)}
                className="bg-white/20 text-white hover:bg-white/30 border-white/40"
              >
                <Settings2 className="w-4 h-4 mr-2" />
                Customize
              </Button>
              <Button variant="secondary" size="sm" onClick={handleExportText} className="bg-white/20 text-white hover:bg-white/30 border-white/40">
                <FileText className="w-4 h-4 mr-2" />
                TXT
              </Button>
              <Button variant="secondary" size="sm" onClick={handleExportPDF} className="bg-white/20 text-white hover:bg-white/30 border-white/40">
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
              <Button variant="destructive" size="sm" onClick={handleClearData} className="bg-destructive/90 hover:bg-destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Editor Panel */}
          <div className={`space-y-6 ${showCustomization ? 'lg:col-span-5' : 'lg:col-span-6'}`}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 h-auto p-2 bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg">
                <TabsTrigger value="basics" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white py-3 text-sm font-semibold">Basics</TabsTrigger>
                <TabsTrigger value="work" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white py-3 text-sm font-semibold">Work</TabsTrigger>
                <TabsTrigger value="education" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white py-3 text-sm font-semibold">Education</TabsTrigger>
                <TabsTrigger value="skills" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white py-3 text-sm font-semibold">Skills</TabsTrigger>
                <TabsTrigger value="ats" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white py-3 text-sm font-semibold">ATS</TabsTrigger>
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

          {/* Customization Panel */}
          {showCustomization && (
            <div className="lg:col-span-3 space-y-6">
              <ColorThemeSelector
                selectedTheme={resume.customization?.colorTheme || "Classic Black"}
                onChange={(theme) =>
                  setResume({
                    ...resume,
                    customization: { ...resume.customization!, colorTheme: theme },
                  })
                }
              />
              <FontSelector
                selectedFont={resume.customization?.font || "Inter"}
                onChange={(font) =>
                  setResume({
                    ...resume,
                    customization: { ...resume.customization!, font },
                  })
                }
              />
              <SectionManager
                sections={resume.customization?.sections || {
                  summary: true,
                  work: true,
                  education: true,
                  skills: true,
                }}
                onChange={(sections) =>
                  setResume({
                    ...resume,
                    customization: { ...resume.customization!, sections },
                  })
                }
              />
            </div>
          )}

          {/* Preview Panel */}
          <div className={`lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] ${showCustomization ? 'lg:col-span-4' : 'lg:col-span-6'}`}>
            <div className="rounded-xl overflow-hidden shadow-2xl border border-border/50 bg-card/80 backdrop-blur-sm">
              <ResumePreview resume={resume} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeEditor;
