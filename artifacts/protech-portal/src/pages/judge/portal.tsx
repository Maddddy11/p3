import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/lib/auth-context";
import { useGetTeams, useGetEvaluations, useSubmitEvaluation } from "@workspace/api-client-react";
import { TButton, TInput, TLabel, TTextarea } from "@/components/ui/terminal";
import { CheckSquare, Square, Save, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const RUBRICS = [
  { id: "r1", label: "Prototype Model Completeness", max: 40 },
  { id: "r2", label: "Technical Demo & Presentation", max: 10 },
  { id: "r3", label: "Questions/Answers", max: 10 },
  { id: "r4", label: "Use of Modern Tool & Technology", max: 10 },
  { id: "r5", label: "Innovativeness & Creativity", max: 10 },
  { id: "r6", label: "Theme Relevance", max: 20 },
] as const;

export default function JudgePortal() {
  const { user } = useAuth();
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);
  
  const { data: teams = [], isLoading: loadingTeams } = useGetTeams(
    { judgeId: user?.id },
    { query: { enabled: !!user?.id } }
  );

  const { data: evaluations = [], isLoading: loadingEvals, refetch: refetchEvals } = useGetEvaluations({
    query: { enabled: !!user?.id }
  });

  const submitEvalMutation = useSubmitEvaluation({
    mutation: {
      onSuccess: () => {
        setSaveStatus("SAVED_TO_SERVER");
        if (selectedTeamId) {
          localStorage.removeItem(`protech_draft_${selectedTeamId}`);
        }
        refetchEvals();
        setTimeout(() => setSaveStatus("IDLE"), 3000);
      }
    }
  });

  // Form State
  const [scores, setScores] = useState<Record<string, string>>({
    r1: "0", r2: "0", r3: "0", r4: "0", r5: "0", r6: "0"
  });
  const [remarks, setRemarks] = useState("");
  const [saveStatus, setSaveStatus] = useState<"IDLE" | "DRAFT_SAVED" | "SAVING" | "SAVED_TO_SERVER">("IDLE");

  // Load state when team changes
  useEffect(() => {
    if (!selectedTeamId) return;

    const existingEval = evaluations.find(e => e.teamId === selectedTeamId);
    if (existingEval) {
      setScores({
        r1: existingEval.r1.toString(), r2: existingEval.r2.toString(),
        r3: existingEval.r3.toString(), r4: existingEval.r4.toString(),
        r5: existingEval.r5.toString(), r6: existingEval.r6.toString(),
      });
      setRemarks(existingEval.remarks || "");
      setSaveStatus("IDLE");
      return;
    }

    const draftStr = localStorage.getItem(`protech_draft_${selectedTeamId}`);
    if (draftStr) {
      try {
        const draft = JSON.parse(draftStr);
        setScores(draft.scores || { r1: "0", r2: "0", r3: "0", r4: "0", r5: "0", r6: "0" });
        setRemarks(draft.remarks || "");
        setSaveStatus("DRAFT_SAVED");
        return;
      } catch (e) {}
    }

    // Default empty
    setScores({ r1: "0", r2: "0", r3: "0", r4: "0", r5: "0", r6: "0" });
    setRemarks("");
    setSaveStatus("IDLE");

  }, [selectedTeamId, evaluations]);

  // Auto-save logic
  const scoresRef = useRef(scores);
  const remarksRef = useRef(remarks);
  const teamIdRef = useRef(selectedTeamId);

  useEffect(() => {
    scoresRef.current = scores;
    remarksRef.current = remarks;
    teamIdRef.current = selectedTeamId;
  }, [scores, remarks, selectedTeamId]);

  useEffect(() => {
    const interval = setInterval(() => {
      const tid = teamIdRef.current;
      if (!tid) return;
      
      const existingEval = evaluations.find(e => e.teamId === tid);
      if (existingEval) return; // Don't auto-save over a submitted eval locally

      localStorage.setItem(`protech_draft_${tid}`, JSON.stringify({
        scores: scoresRef.current,
        remarks: remarksRef.current,
        timestamp: Date.now()
      }));
      setSaveStatus("DRAFT_SAVED");
    }, 10000);

    return () => clearInterval(interval);
  }, [evaluations]);

  const handleScoreChange = (id: string, value: string, max: number) => {
    let num = parseInt(value, 10);
    if (isNaN(num)) value = "0";
    else if (num < 0) value = "0";
    else if (num > max) value = max.toString();
    else value = num.toString();

    setScores(prev => ({ ...prev, [id]: value }));
  };

  const handleManualSave = () => {
    if (!selectedTeamId) return;
    localStorage.setItem(`protech_draft_${selectedTeamId}`, JSON.stringify({
      scores, remarks, timestamp: Date.now()
    }));
    setSaveStatus("DRAFT_SAVED");
  };

  const handleSubmit = () => {
    if (!selectedTeamId) return;
    submitEvalMutation.mutate({
      data: {
        teamId: selectedTeamId,
        r1: parseInt(scores.r1 || "0"),
        r2: parseInt(scores.r2 || "0"),
        r3: parseInt(scores.r3 || "0"),
        r4: parseInt(scores.r4 || "0"),
        r5: parseInt(scores.r5 || "0"),
        r6: parseInt(scores.r6 || "0"),
        remarks: remarks
      }
    });
  };

  const totalScore = Object.values(scores).reduce((acc, val) => acc + parseInt(val || "0", 10), 0);
  const selectedTeam = teams.find(t => t.id === selectedTeamId);

  if (loadingTeams || loadingEvals) {
    return <div className="text-center mt-20 text-primary animate-pulse">LOADING_DATA_STREAMS...</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
      {/* Left Panel: Teams List */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="terminal-panel flex-1 flex flex-col overflow-hidden">
          <h2 className="text-xl mb-4 text-primary border-b-2 border-border pb-2">TARGET_ENTITIES</h2>
          <div className="flex-1 overflow-y-auto space-y-2 pr-2">
            {teams.length === 0 ? (
              <div className="text-muted-foreground text-sm">NO_TEAMS_ASSIGNED</div>
            ) : (
              teams.map((team) => {
                const isEvaluated = evaluations.some(e => e.teamId === team.id);
                const isActive = selectedTeamId === team.id;
                return (
                  <button
                    key={team.id}
                    onClick={() => setSelectedTeamId(team.id)}
                    className={cn(
                      "w-full text-left p-3 border-2 transition-all flex items-start gap-3",
                      isActive ? "border-primary bg-primary/10 shadow-[inset_4px_0_0_0_hsl(150,100%,40%)]" : "border-border hover:border-primary/50",
                      !isEvaluated && !isActive && "border-l-4 border-l-warning"
                    )}
                  >
                    <div className="mt-0.5">
                      {isEvaluated ? (
                        <CheckSquare className="w-5 h-5 text-primary" />
                      ) : (
                        <Square className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <div className="font-bold text-sm truncate">{team.teamId}</div>
                      <div className="text-xs text-muted-foreground truncate">{team.teamName}</div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Right Panel: Scoring Form */}
      <div className="lg:col-span-8">
        <div className="terminal-panel h-full flex flex-col overflow-hidden">
          {!selectedTeam ? (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
              <AlertCircle className="w-12 h-12 mb-4 opacity-50" />
              <p className="tracking-widest uppercase">AWAITING_TARGET_SELECTION</p>
            </div>
          ) : (
            <>
              <div className="border-b-2 border-border pb-4 mb-4 flex items-start justify-between">
                <div>
                  <div className="text-xs text-primary mb-1 uppercase tracking-widest">Active Evaluation Protocol</div>
                  <h2 className="text-2xl font-bold text-foreground">{selectedTeam.teamId}</h2>
                  <p className="text-sm text-muted-foreground">{selectedTeam.teamName} // {selectedTeam.theme}</p>
                </div>
                
                <div className="text-right">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-widest">Calculated Score</div>
                  <div className="text-4xl font-bold text-primary">{totalScore}<span className="text-xl text-muted-foreground">/100</span></div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {RUBRICS.map((rubric) => (
                    <div key={rubric.id} className="p-4 border-2 border-border/50 bg-background/50 relative group hover:border-primary/50 transition-colors">
                      <div className="absolute -top-3 left-2 bg-background px-2 text-xs font-bold text-primary">
                        [{rubric.id.toUpperCase()}] MAX_{rubric.max}
                      </div>
                      <TLabel className="text-sm mb-3 mt-1 h-10 line-clamp-2">{rubric.label}</TLabel>
                      <div className="flex items-center gap-3">
                        <TInput 
                          type="number" 
                          min={0} 
                          max={rubric.max}
                          value={scores[rubric.id]}
                          onChange={(e) => handleScoreChange(rubric.id, e.target.value, rubric.max)}
                          className="w-24 text-xl font-bold text-center"
                        />
                        <div className="h-2 flex-1 bg-border/30 overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${(parseInt(scores[rubric.id] || "0") / rubric.max) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="md:col-span-2 mt-2">
                    <TLabel htmlFor="remarks">Additional REMARKS [OPTIONAL]</TLabel>
                    <TTextarea 
                      id="remarks"
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="Enter qualitative observations here..."
                    />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/95 border-t-2 border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "text-xs font-bold px-2 py-1 flex items-center gap-2 uppercase tracking-widest",
                    saveStatus === "IDLE" ? "text-muted-foreground" :
                    saveStatus === "DRAFT_SAVED" ? "text-warning bg-warning/10" :
                    "text-primary bg-primary/10"
                  )}>
                    {saveStatus === "DRAFT_SAVED" && <Save className="w-4 h-4" />}
                    {saveStatus === "SAVED_TO_SERVER" && <CheckSquare className="w-4 h-4" />}
                    STATUS: {saveStatus}
                  </span>
                  {saveStatus !== "SAVED_TO_SERVER" && (
                    <button onClick={handleManualSave} className="text-xs underline text-muted-foreground hover:text-primary">FORCE_SAVE</button>
                  )}
                </div>
                
                <TButton 
                  variant="primary"
                  onClick={handleSubmit}
                  disabled={submitEvalMutation.isPending}
                  className="px-8"
                >
                  {submitEvalMutation.isPending ? "TRANSMITTING..." : "COMMIT_EVALUATION"}
                </TButton>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
