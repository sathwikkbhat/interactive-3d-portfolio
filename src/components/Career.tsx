import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Achievements <span>&</span>
          <br />
          Experience
        </h2>
        <div className="career-info">

          {/* Google Student Ambassador */}
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>🌐 Google Student Ambassador</h4>
                <h5>Google Gemini AI · GSA 2026</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Selected to represent Google Gemini AI on campus. Leading community
              building, content creation, and AI advocacy as part of Google's official
              student ambassador program.
            </p>
          </div>

          {/* ReasonCode */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Founder — ReasonCode</h4>
                <h5>reasoncode.in · In Development</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building an AI-driven DSA learning platform that evaluates how students
              reason — not just their code. Gamified dungeon progression, Monaco editor,
              Judge0 execution, Claude-powered reasoning evaluation. Launching soon.
            </p>
          </div>

          {/* Hacktostava */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>🏆 Hacktostava 2025 — Winner</h4>
                <h5>24-hr Hackathon · 80+ Teams</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Led development and pitch for SQRS — an ML contact-center routing engine
              that improved agent-matching efficiency by 25% and cut wait times by 15%.
              Beat 80+ competing teams.
            </p>
          </div>

          {/* codewithsathwik_ */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>📱 codewithsathwik_</h4>
                <h5>Instagram · 13K+ Followers</h5>
              </div>
              <h3>ONGOING</h3>
            </div>
            <p>
              Running a growing DSA &amp; programming education community on Instagram.
              Creating content focused on building real problem-solving intuition —
              not pattern memorization.
              <br />
              • <strong>200+ DSA problems solved</strong> across LeetCode &amp; GeeksforGeeks.
              <br />
              • <strong>1000+ aptitude questions</strong> practiced.
            </p>
          </div>

          {/* Education — compact */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Cyber Security</h4>
                <h5>Alva's Institute of Engineering &amp; Technology</h5>
              </div>
              <h3>2023–27</h3>
            </div>
            <p>
              CGPA 8.09/10. Active peer mentor for programming and web development.
            </p>
          </div>

          {/* Academic Scores */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>🎓 Academic Scores</h4>
                <h5>Pre-University &amp; SSLC</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Pre-University (Science, PCMC) —{" "}
              <strong style={{ color: "var(--accent, #a78bfa)" }}>83.83%</strong>
              &nbsp;&nbsp;·&nbsp;&nbsp;
              SSLC (10th) —{" "}
              <strong style={{ color: "var(--accent, #a78bfa)" }}>95.36%</strong>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;
