import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [business, setBusiness] = useState("Kirana Store");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("3-5 years");
  const [risk, setRisk] = useState(null);
  const [policyText, setPolicyText] = useState("");
  const [policyResult, setPolicyResult] = useState("");
  const [fireSafety, setFireSafety] = useState("No");
  const [security, setSecurity] = useState("Basic");
  const [inventory, setInventory] = useState("No");
  const [backup, setBackup] = useState("No");

  const menu = [
    ["Overview", "◫"],
    ["Risk Intelligence", "◈"],
    ["Policy Intelligence", "▤"],
    ["Claims Companion", "◉"],
  ];

  function assessRisk(e) {
  e.preventDefault();

  if (!location.trim()) return;

  let score = 20;

  if (fireSafety === "No") score += 25;
  if (security === "Basic") score += 15;
  if (security === "None") score += 25;
  if (inventory === "No") score += 15;
  if (backup === "No") score += 10;

  if (experience === "Less than 1 year") score += 10;

  score = Math.min(score, 100);

  setRisk({
    score: score,
    level:
      score >= 70 ? "High" :
      score >= 40 ? "Moderate" : "Low"
  });

  setActiveTab("Risk Intelligence");
}
function analysePolicy() {
  if (!policyText.trim()) {
    setPolicyResult("Please enter your policy details first.");
    return;
  }

  const text = policyText.toLowerCase();

  const exclusions = ["exclusion", "excluded", "not covered", "war", "wear and tear"];
  const coverage = ["fire", "theft", "flood", "burglary", "property"];

  const foundExclusions = exclusions.filter(word => text.includes(word));
  const foundCoverage = coverage.filter(word => text.includes(word));

  setPolicyResult(
    "POLICY ANALYSIS\n\n" +
    "Potential coverage terms: " +
    (foundCoverage.join(", ") || "None identified") +
    "\n\nPotential exclusions: " +
    (foundExclusions.join(", ") || "None identified") +
    "\n\nImportant: This is a keyword-based preliminary review, not a complete legal or insurance interpretation. Verify all findings against the original policy."
  );
}

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <div>
            <h2>DukaanRakshak</h2>
            <small>MERCHANT PROTECTION AI</small>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>
        {menu.map(([name, icon]) => (
          <button
            key={name}
            className={`nav-item ${activeTab === name ? "active" : ""}`}
            onClick={() => setActiveTab(name)}
          >
            <span>{icon}</span> {name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="shield">🛡️</div>
          <h3>Protection matters.</h3>
          <p>Helping small businesses stay prepared for the unexpected.</p>
          <small>DUKAANRAKSHAK AI · MVP</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Merchant Protection Platform</span>
          <div className="profile">
            <span className="online-dot"></span>
            Prototype Workspace
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <p className="eyebrow">INTELLIGENT INSURANCE PLATFORM</p>
              <h1>
                Protect what <span>you build.</span>
              </h1>
              <p className="subtitle">
                Understand risks, decode insurance policies and navigate
                claims — all in one place.
              </p>
            </div>
            <div className="welcome-icon">🛡️</div>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>01 · INTELLIGENCE</span>
              <h3>Risk Analysis</h3>
              <p>Understand your business vulnerabilities.</p>
            </div>
            <div className="stat-card">
              <span>02 · CLARITY</span>
              <h3>Policy Decoder</h3>
              <p>Understand coverage and exclusions.</p>
            </div>
            <div className="stat-card">
              <span>03 · SUPPORT</span>
              <h3>Claims Guidance</h3>
              <p>Know what to do when something goes wrong.</p>
            </div>
          </div>

          {activeTab === "Overview" && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">GET STARTED</p>
                  <h2>Your business protection journey</h2>
                </div>
                <span className="tag">AI-POWERED MVP</span>
              </div>

              <div className="assessment-card">
                <div className="card-intro">
                  <div className="round-icon">◈</div>
                  <div>
                    <h2>Discover your business risk</h2>
                    <p>
                      Tell us about your business to begin a preliminary
                      protection-gap assessment.
                    </p>
                  </div>
                </div>

                <form onSubmit={assessRisk}>
                  <label>Business type</label>
                  <select
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                  >
                    <option>Kirana Store</option>
                    <option>Restaurant</option>
                    <option>Retail Shop</option>
                    <option>Pharmacy</option>
                    <option>Other Small Business</option>
                  </select>

                  <label>Business location</label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter city or area"
                    required
                  />

                  <label>Years in operation</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  >
                    <label>Do you have fire safety equipment?</label>
                    <select value={fireSafety} onChange={(e) => setFireSafety(e.target.value)}>
                    <option>No</option>
                    <option>Yes</option>
                   </select>

<label>What security arrangements do you have?</label>
<select value={security} onChange={(e) => setSecurity(e.target.value)}>
  <option>None</option>
  <option>Basic</option>
  <option>Advanced</option>
</select>

<label>Do you have inventory protection?</label>
<select value={inventory} onChange={(e) => setInventory(e.target.value)}>
  <option>No</option>
  <option>Yes</option>
</select>

<label>Do you have an emergency backup plan?</label>
<select value={backup} onChange={(e) => setBackup(e.target.value)}>
  <option>No</option>
  <option>Yes</option>
</select>
                    <option>Less than 1 year</option>
                    <option>1-3 years</option>
                    <option>3-5 years</option>
                    <option>More than 5 years</option>
                  </select>

                  <button className="primary-btn" type="submit">
                    Analyse My Business <span>→</span>
                  </button>
                </form>

                {risk && (
                  <div className="result">
                    <h3>Preliminary assessment</h3>
                    <p>Business: {business}</p>
                    <p>Location: {location}</p>
                    <h2>{risk.score}/100</h2>
                    <p>Illustrative risk indicator: {risk.level}</p>
                    <small>
                      Demo scoring only. Not an actual insurance risk
                      assessment or underwriting decision.
                    </small>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === "Risk Intelligence" && (
            <div className="assessment-card">
              <p className="eyebrow">MODULE 01</p>
              <h2>Merchant Risk Intelligence</h2>
              <p>Assess potential business vulnerabilities.</p>
              <button className="primary-btn" onClick={() => setActiveTab("Overview")}>
                Start assessment →
              </button>
              {risk && <div className="result">
                <h3>Your preliminary result</h3>
                <h2>{risk.score}/100</h2>
                <p>{risk.level} risk indicator</p>
                <small>Illustrative prototype result, not a validated risk model.</small>
              </div>}
            </div>
          )}

          {activeTab === "Policy Intelligence" && (
            <div className="assessment-card">
              <p className="eyebrow">MODULE 02</p>
              <h2>Policy Intelligence</h2>
              <p>Our next feature will explain insurance coverage, exclusions and important conditions in simple language.</p>
              <span className="tag">DOCUMENT ANALYSIS — COMING NEXT</span>
            </div>
          )}

          {activeTab === "Policy Intelligence" && (
  <div className="assessment-card">
    <p className="eyebrow">MODULE 02 · POLICY ANALYSIS</p>
    <h2>Understand Your Insurance Policy</h2>
    <p>Paste your insurance policy text to identify potential coverage and exclusions.</p>

    <textarea
      value={policyText}
      onChange={(e) => setPolicyText(e.target.value)}
      placeholder="Paste insurance policy text here..."
      rows={8}
      style={{ width: "100%", padding: "14px", marginTop: "20px", border: "1px solid #ddd", borderRadius: "8px" }}
    />

    <button className="primary-btn" onClick={analysePolicy}>
      Analyse Policy →
    </button>

    {policyResult && (
      <div className="result">
        <h3>Policy Intelligence Report</h3>
        <pre style={{ whiteSpace: "pre-wrap", fontSize: "12px", lineHeight: 1.8 }}>
          {policyResult}
        </pre>
      </div>
    )}
  </div>
)}
          {activeTab === "Claims Companion" && (
            <div className="assessment-card">
              <p className="eyebrow">MODULE 03</p>
              <h2>Claims Companion</h2>
              <p>Our next feature will guide merchants through claim preparation, required documents and next steps.</p>
              <span className="tag">CLAIMS GUIDANCE — COMING NEXT</span>
            </div>
          )}

          <footer>
            DukaanRakshak AI · Building protection into every business.
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;