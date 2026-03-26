import { useState } from "react";
import Papa from "papaparse";
import { useAuth } from "@/lib/auth-context";
import { useUploadTeams, useGetTeams, useGetJudges, useAssignTeams, useGetLeaderboard } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";
import { TButton, TInput, TLabel, TTextarea, TTable, TTh, TTd } from "@/components/ui/terminal";
import { Upload, Users, Trophy, CheckCircle2, AlertCircle } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"UPLOAD" | "ASSIGN" | "LEADERBOARD">("UPLOAD");

  return (
    <div className="flex flex-col gap-6">
      {/* Tabs */}
      <div className="flex border-b-2 border-border gap-2">
        <TabButton id="UPLOAD" active={activeTab} set={setActiveTab} icon={<Upload className="w-4 h-4"/>} />
        <TabButton id="ASSIGN" active={activeTab} set={setActiveTab} icon={<Users className="w-4 h-4"/>} />
        <TabButton id="LEADERBOARD" active={activeTab} set={setActiveTab} icon={<Trophy className="w-4 h-4"/>} />
      </div>

      {/* Content */}
      <div className="terminal-panel min-h-[60vh]">
        {activeTab === "UPLOAD" && <UploadTab />}
        {activeTab === "ASSIGN" && <AssignTab />}
        {activeTab === "LEADERBOARD" && <LeaderboardTab />}
      </div>
    </div>
  );
}

function TabButton({ id, active, set, icon }: { id: any, active: any, set: any, icon: React.ReactNode }) {
  const isActive = active === id;
  return (
    <button
      onClick={() => set(id)}
      className={`px-4 py-2 font-bold tracking-widest flex items-center gap-2 transition-all ${
        isActive 
          ? "bg-primary text-primary-foreground border-t-2 border-l-2 border-r-2 border-primary -mb-[2px]" 
          : "text-muted-foreground hover:text-primary border-t-2 border-l-2 border-r-2 border-transparent"
      }`}
    >
      {icon} [ {id} ]
    </button>
  );
}

function UploadTab() {
  const [csvData, setCsvData] = useState("");
  const [status, setStatus] = useState<{type: "idle"|"success"|"error", msg: string}>({ type: "idle", msg: "" });
  const uploadMutation = useUploadTeams();
  const { data: teams = [], refetch } = useGetTeams();

  const handleUpload = () => {
    Papa.parse(csvData, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const validTeams = results.data.map((row: any) => ({
          teamId: row.teamId || row.TeamID || "",
          teamName: row.teamName || row.TeamName || "",
          theme: row.theme || row.Theme || ""
        })).filter(t => t.teamId && t.teamName && t.theme);

        if (validTeams.length === 0) {
          setStatus({ type: "error", msg: "No valid teams found. Ensure columns: teamId, teamName, theme" });
          return;
        }

        uploadMutation.mutate({ data: { teams: validTeams } }, {
          onSuccess: () => {
            setStatus({ type: "success", msg: `Successfully registered ${validTeams.length} entities.` });
            setCsvData("");
            refetch();
          },
          onError: (e: any) => {
            setStatus({ type: "error", msg: e.error || "Upload failed." });
          }
        });
      },
      error: () => setStatus({ type: "error", msg: "CSV parsing failed." })
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h3 className="text-xl font-bold text-primary mb-4 border-b border-border pb-2">BATCH_UPLOAD_PROTOCOL</h3>
        <p className="text-sm text-muted-foreground mb-4">Paste CSV data. Required columns: <code>teamId, teamName, theme</code></p>
        
        <TTextarea 
          value={csvData}
          onChange={(e) => setCsvData(e.target.value)}
          placeholder="teamId,teamName,theme&#10;T001,Alpha Squad,AI/ML&#10;T002,Beta Force,Web3"
          className="h-64 mb-4"
        />

        {status.msg && (
          <div className={`p-3 mb-4 border-2 font-bold text-sm ${status.type === 'success' ? 'border-primary text-primary bg-primary/10' : 'border-destructive text-destructive bg-destructive/10'}`}>
            {status.msg}
          </div>
        )}

        <TButton variant="primary" onClick={handleUpload} disabled={uploadMutation.isPending || !csvData.trim()}>
          {uploadMutation.isPending ? "PROCESSING..." : "EXECUTE_UPLOAD"}
        </TButton>
      </div>

      <div>
        <h3 className="text-xl font-bold text-primary mb-4 border-b border-border pb-2">REGISTRY_SNAPSHOT [{teams.length}]</h3>
        <div className="h-[400px] overflow-auto">
          <TTable>
            <thead>
              <tr>
                <TTh>TEAM_ID</TTh>
                <TTh>NAME</TTh>
                <TTh>THEME</TTh>
              </tr>
            </thead>
            <tbody>
              {teams.map(t => (
                <tr key={t.id} className="hover:bg-muted/50 transition-colors">
                  <TTd className="font-bold text-primary">{t.teamId}</TTd>
                  <TTd>{t.teamName}</TTd>
                  <TTd className="text-xs">{t.theme}</TTd>
                </tr>
              ))}
            </tbody>
          </TTable>
        </div>
      </div>
    </div>
  );
}

function AssignTab() {
  const { data: teams = [], refetch: refetchTeams } = useGetTeams();
  const { data: judges = [] } = useGetJudges();
  const assignMutation = useAssignTeams();
  
  const [selectedTheme, setSelectedTheme] = useState("");
  const [selectedJudge, setSelectedJudge] = useState("");
  const [status, setStatus] = useState<{type: "idle"|"success"|"error", msg: string}>({ type: "idle", msg: "" });

  const themes = [...new Set(teams.map(t => t.theme))].sort();

  const handleAssign = () => {
    if (!selectedTheme || !selectedJudge) return;
    
    assignMutation.mutate({
      data: { theme: selectedTheme, judgeId: parseInt(selectedJudge) }
    }, {
      onSuccess: () => {
        setStatus({ type: "success", msg: "Assignment protocol complete." });
        refetchTeams();
      },
      onError: (e: any) => {
        setStatus({ type: "error", msg: e.error || "Assignment failed." });
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h3 className="text-xl font-bold text-primary mb-4 border-b border-border pb-2">ASSIGNMENT_MATRIX</h3>
        
        <div className="space-y-6 max-w-md">
          <div>
            <TLabel>Select Theme Array</TLabel>
            <select 
              value={selectedTheme} 
              onChange={e => setSelectedTheme(e.target.value)}
              className="w-full bg-input border-2 border-border px-3 py-2 text-foreground font-mono focus:outline-none focus:border-primary appearance-none"
            >
              <option value="">-- SELECT_THEME --</option>
              {themes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <TLabel>Select Evaluator Node</TLabel>
            <select 
              value={selectedJudge} 
              onChange={e => setSelectedJudge(e.target.value)}
              className="w-full bg-input border-2 border-border px-3 py-2 text-foreground font-mono focus:outline-none focus:border-primary appearance-none"
            >
              <option value="">-- SELECT_JUDGE --</option>
              {judges.map(j => <option key={j.id} value={j.id}>{j.name} ({j.username})</option>)}
            </select>
          </div>

          {status.msg && (
            <div className={`p-3 border-2 font-bold text-sm ${status.type === 'success' ? 'border-primary text-primary bg-primary/10' : 'border-destructive text-destructive bg-destructive/10'}`}>
              {status.msg}
            </div>
          )}

          <TButton variant="primary" onClick={handleAssign} disabled={assignMutation.isPending || !selectedTheme || !selectedJudge}>
            {assignMutation.isPending ? "BINDING..." : "COMMIT_ASSIGNMENT"}
          </TButton>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-primary mb-4 border-b border-border pb-2">CURRENT_BINDINGS</h3>
        <div className="h-[400px] overflow-auto">
          <TTable>
            <thead>
              <tr>
                <TTh>THEME</TTh>
                <TTh>JUDGE_ID</TTh>
                <TTh>TEAMS_COUNT</TTh>
              </tr>
            </thead>
            <tbody>
              {themes.map(theme => {
                const themeTeams = teams.filter(t => t.theme === theme);
                const assignedJudges = [...new Set(themeTeams.map(t => t.assignedJudgeId).filter(Boolean))];
                return (
                  <tr key={theme} className="hover:bg-muted/50 transition-colors">
                    <TTd className="font-bold">{theme}</TTd>
                    <TTd className="text-primary">{assignedJudges.length > 0 ? assignedJudges.join(", ") : "UNASSIGNED"}</TTd>
                    <TTd>{themeTeams.length}</TTd>
                  </tr>
                );
              })}
            </tbody>
          </TTable>
        </div>
      </div>
    </div>
  );
}

function LeaderboardTab() {
  const { data: leaderboard = [], isLoading, isFetching } = useGetLeaderboard({
    query: { refetchInterval: 30000 }
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
        <h3 className="text-xl font-bold text-primary">GLOBAL_LEADERBOARD</h3>
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className={cn("w-2 h-2 rounded-full", isFetching ? "bg-primary animate-ping" : "bg-muted-foreground")} />
          <span className="uppercase text-muted-foreground">{isFetching ? "SYNCING" : "LIVE"}</span>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-primary animate-pulse">FETCHING_TELEMETRY...</div>
      ) : (
        <TTable>
          <thead>
            <tr>
              <TTh>RANK</TTh>
              <TTh>TEAM_ID</TTh>
              <TTh>NAME</TTh>
              <TTh>THEME</TTh>
              <TTh className="text-right">EVALS</TTh>
              <TTh className="text-right">AVG_SCORE</TTh>
            </tr>
          </thead>
          <tbody>
            {leaderboard.length === 0 ? (
              <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">NO_DATA_AVAILABLE</td></tr>
            ) : (
              leaderboard.map((entry, idx) => (
                <tr key={entry.teamId} className="hover:bg-muted/50 transition-colors">
                  <TTd className="font-bold w-16 text-muted-foreground">#{idx + 1}</TTd>
                  <TTd className="font-bold text-primary">{entry.teamId}</TTd>
                  <TTd>{entry.teamName}</TTd>
                  <TTd className="text-xs">{entry.theme}</TTd>
                  <TTd className="text-right">{entry.evaluationCount}</TTd>
                  <TTd className="text-right font-bold text-lg text-primary">{entry.averageScore.toFixed(2)}</TTd>
                </tr>
              ))
            )}
          </tbody>
        </TTable>
      )}
    </div>
  );
}
