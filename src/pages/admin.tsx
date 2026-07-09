import { useEffect, useState } from "react";

interface Submission {
  id: number;
  name: string;
  email: string;
  company: string | null;
  message: string;
  submitted_at: string;
}

const SESSION_KEY = "bitflow_admin_token";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(SESSION_KEY));
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSubmissions = async (tok: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/submissions", {
        headers: { Authorization: `Bearer ${tok}` },
      });
      if (res.status === 401) {
        setError("Wrong password.");
        setToken(null);
        sessionStorage.removeItem(SESSION_KEY);
        setLoading(false);
        return;
      }
      if (!res.ok) throw new Error("Server error");
      const data = (await res.json()) as Submission[];
      setSubmissions(data);
    } catch {
      setError("Could not load submissions. Make sure the API server is running.");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (token) fetchSubmissions(token);
  }, [token]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    sessionStorage.setItem(SESSION_KEY, password);
    setToken(password);
    setPassword("");
  };

  const handleLogout = () => {
    setToken(null);
    sessionStorage.removeItem(SESSION_KEY);
    setSubmissions([]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div
        className="px-6 md:px-12 lg:px-24 py-8 border-b border-border"
        style={{ background: "linear-gradient(160deg, #2e3a6e 0%, #3d4f8a 100%)" }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/bitflow-logo.png" alt="BITflow" className="h-8 w-auto object-contain brightness-0 invert" />
            <span className="text-white/60 text-sm font-mono tracking-widest">/ ADMIN</span>
          </div>
          {token && (
            <button
              onClick={handleLogout}
              className="text-xs font-mono tracking-widest text-white/50 hover:text-white transition-colors uppercase"
            >
              Log out
            </button>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        {/* Login form */}
        {!token && (
          <div className="max-w-sm mx-auto mt-12">
            <h1 className="text-2xl font-bold mb-8 text-center">Admin Access</h1>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-xs font-mono tracking-widest text-muted-foreground uppercase mb-3">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoFocus
                  className="w-full bg-transparent border-b border-border pb-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="Enter admin password"
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 font-bold tracking-widest uppercase text-sm text-white transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(90deg, #2e3a6e, #3d4f8a, #5465a8)" }}
              >
                Enter
              </button>
            </form>
          </div>
        )}

        {/* Submissions list */}
        {token && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Contact Submissions</h1>
              <p className="text-muted-foreground mt-1 text-sm">
                {loading ? "Loading…" : `${submissions.length} submission${submissions.length !== 1 ? "s" : ""}`}
              </p>
            </div>

            {error && (
              <div className="border border-red-200 bg-red-50 text-red-700 px-6 py-4 rounded text-sm mb-6">
                {error}
              </div>
            )}

            {!loading && !error && submissions.length === 0 && (
              <div className="border border-border rounded p-12 text-center text-muted-foreground">
                <p className="text-lg font-medium mb-1">No submissions yet</p>
                <p className="text-sm">When clients fill out the contact form, they'll appear here.</p>
              </div>
            )}

            {submissions.length > 0 && (
              <div className="space-y-4">
                {submissions.map((s) => (
                  <div key={s.id} className="border border-border bg-card rounded p-6 hover:border-primary/40 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <p className="font-semibold text-lg">{s.name}</p>
                        <a href={`mailto:${s.email}`} className="text-primary text-sm hover:underline">
                          {s.email}
                        </a>
                        {s.company && (
                          <p className="text-muted-foreground text-sm mt-0.5">{s.company}</p>
                        )}
                      </div>
                      <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                        {new Date(s.submitted_at).toLocaleString("en-GB", {
                          day: "2-digit", month: "short", year: "numeric",
                          hour: "2-digit", minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap border-t border-border pt-4">
                      {s.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
