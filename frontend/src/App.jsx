import { School, CheckCircle2, FolderGit2 } from "lucide-react";

function App() {
  const apiBaseUrl =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

  return (
    <main className="setup-shell">
      <section className="setup-card">
        <div className="setup-badge">
          <School size={16} />
          <span>Phase 1: Project Foundation</span>
        </div>
        <h1>Government School Resource Support System (GSRSS)</h1>
        <p>
          The React + Vite frontend workspace is initialized and configured for
          team development. Next phases will introduce authentication, school
          requests, donations, distribution tracking, and analytics.
        </p>

        <div className="setup-grid">
          <div className="setup-item">
            <h2>
              <CheckCircle2 size={18} color="#15803d" />
              API Target
            </h2>
            <span>{apiBaseUrl}</span>
          </div>
          <div className="setup-item">
            <h2>
              <FolderGit2 size={18} color="#1d4ed8" />
              Team Branches
            </h2>
            <span>frontend &bull; backend &bull; integration-testing</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
