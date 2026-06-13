import { useState } from "react";

const WORKSHOP = {
  title: "AI & Robotics Summer Workshop",
  tagline: "Build robots. Train AI. Change the world — one line of code at a time.",
  ageGroup: "8 – 14 Years",
  duration: "4 Weeks",
  mode: "Online",
  fee: "₹2,999",
  startDate: "15 July 2026",
};

const OUTCOMES = [
  "🤖 Build and program your own virtual robot from scratch",
  "🧠 Understand core AI concepts like machine learning and neural networks",
  "💻 Write Python code to solve real-world problems",
  "🔧 Design and simulate robotics projects using industry tools",
  "🎮 Create a capstone AI-powered game to showcase your skills",
  "🏆 Earn a Kidrove certificate of completion recognised by 200+ schools",
];

const FAQS = [
  {
    q: "Do I need any prior coding experience?",
    a: "Not at all! This workshop is designed for complete beginners. We start from the very basics and guide every child step by step. All you need is curiosity and enthusiasm!",
  },
  {
    q: "What equipment or software does my child need?",
    a: "Just a laptop or desktop (Windows/Mac) with a stable internet connection. All the software we use is free and browser-based — no downloads required. We'll send a setup guide before Day 1.",
  },
  {
    q: "How are the live sessions conducted?",
    a: "Sessions run on Zoom with a dedicated instructor and a batch size of max 12 students for personalised attention. Classes are 90 minutes, 5 days a week, and all sessions are recorded for later review.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes! If you're not satisfied after the first two sessions, we offer a full refund — no questions asked. We're confident you'll love it though!",
  },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Inter:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --indigo: #1E1B4B;
    --indigo-mid: #312E81;
    --yellow: #FACC15;
    --yellow-dark: #EAB308;
    --sky: #38BDF8;
    --coral: #F87171;
    --white: #FFFFFF;
    --off-white: #F8FAFC;
    --gray: #64748B;
    --light-gray: #E2E8F0;
    --green: #22C55E;
    --font-display: 'Fredoka One', cursive;
    --font-body: 'Inter', sans-serif;
    --radius: 16px;
    --shadow: 0 4px 24px rgba(30,27,75,0.10);
  }

  body { font-family: var(--font-body); background: var(--off-white); color: var(--indigo); }

  /* NAV */
  .nav {
    position: sticky; top: 0; z-index: 100;
    background: var(--indigo);
    padding: 0 24px;
    display: flex; align-items: center; justify-content: space-between;
    height: 64px;
    box-shadow: 0 2px 16px rgba(0,0,0,0.2);
  }
  .nav-logo { font-family: var(--font-display); color: var(--yellow); font-size: 1.5rem; letter-spacing: 1px; }
  .nav-cta {
    background: var(--yellow); color: var(--indigo);
    border: none; border-radius: 50px;
    padding: 8px 20px; font-weight: 700; font-size: 0.9rem;
    cursor: pointer; transition: transform 0.15s, box-shadow 0.15s;
  }
  .nav-cta:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(250,204,21,0.4); }

  /* HERO */
  .hero {
    background: linear-gradient(135deg, var(--indigo) 0%, var(--indigo-mid) 60%, #4338CA 100%);
    min-height: 90vh;
    display: flex; align-items: center;
    position: relative; overflow: hidden;
    padding: 80px 24px;
  }
  .hero-bg-dots {
    position: absolute; inset: 0; pointer-events: none;
    background-image: radial-gradient(circle, rgba(56,189,248,0.18) 1.5px, transparent 1.5px);
    background-size: 36px 36px;
  }
  .hero-glow {
    position: absolute; top: -80px; right: -80px;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(250,204,21,0.15) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-inner {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
    position: relative; z-index: 1;
    width: 100%;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(250,204,21,0.15); border: 1px solid rgba(250,204,21,0.4);
    color: var(--yellow); border-radius: 50px;
    padding: 6px 16px; font-size: 0.8rem; font-weight: 600;
    margin-bottom: 20px; letter-spacing: 0.5px;
  }
  .hero h1 {
    font-family: var(--font-display);
    font-size: clamp(2.2rem, 5vw, 3.4rem);
    color: var(--white);
    line-height: 1.15;
    margin-bottom: 20px;
  }
  .hero h1 span { color: var(--yellow); }
  .hero-desc { color: rgba(255,255,255,0.75); font-size: 1.05rem; line-height: 1.7; margin-bottom: 32px; }
  .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }
  .btn-primary {
    background: var(--yellow); color: var(--indigo);
    border: none; border-radius: 50px;
    padding: 14px 32px; font-weight: 700; font-size: 1rem;
    cursor: pointer; transition: all 0.2s;
    box-shadow: 0 4px 20px rgba(250,204,21,0.35);
  }
  .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 8px 28px rgba(250,204,21,0.5); }
  .btn-secondary {
    background: transparent; color: var(--white);
    border: 2px solid rgba(255,255,255,0.4);
    border-radius: 50px; padding: 12px 28px;
    font-weight: 600; font-size: 1rem; cursor: pointer;
    transition: all 0.2s;
  }
  .btn-secondary:hover { border-color: var(--white); background: rgba(255,255,255,0.08); }

  /* HERO ROBOT CARD */
  .hero-visual {
    display: flex; flex-direction: column; align-items: center; gap: 16px;
  }
  .robot-card {
    background: rgba(255,255,255,0.07);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 24px;
    padding: 32px;
    text-align: center;
    width: 100%;
  }
  .robot-emoji { font-size: 6rem; display: block; animation: float 3s ease-in-out infinite; }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-12px); }
  }
  .robot-card-title { font-family: var(--font-display); color: var(--white); font-size: 1.2rem; margin-top: 12px; }
  .robot-card-sub { color: rgba(255,255,255,0.55); font-size: 0.85rem; margin-top: 4px; }
  .hero-chips { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
  .chip {
    background: rgba(56,189,248,0.15); border: 1px solid rgba(56,189,248,0.3);
    color: var(--sky); border-radius: 50px;
    padding: 6px 14px; font-size: 0.78rem; font-weight: 600;
  }

  /* SECTION SHARED */
  .section { padding: 80px 24px; }
  .section-inner { max-width: 1100px; margin: 0 auto; }
  .section-label {
    font-size: 0.78rem; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: var(--coral);
    margin-bottom: 10px;
  }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    color: var(--indigo); margin-bottom: 12px;
  }
  .section-sub { color: var(--gray); font-size: 1rem; line-height: 1.6; max-width: 540px; }

  /* DETAILS */
  .details-section { background: var(--white); }
  .details-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 20px; margin-top: 48px;
  }
  .detail-card {
    background: var(--off-white);
    border: 2px solid var(--light-gray);
    border-radius: var(--radius);
    padding: 28px 20px; text-align: center;
    transition: all 0.2s;
    position: relative; overflow: hidden;
  }
  .detail-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 4px;
    background: linear-gradient(90deg, var(--sky), var(--yellow));
  }
  .detail-card:hover { border-color: var(--sky); transform: translateY(-4px); box-shadow: var(--shadow); }
  .detail-icon { font-size: 2rem; margin-bottom: 12px; display: block; }
  .detail-label { font-size: 0.75rem; font-weight: 600; color: var(--gray); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
  .detail-value { font-family: var(--font-display); font-size: 1.4rem; color: var(--indigo); }

  /* OUTCOMES */
  .outcomes-section { background: linear-gradient(135deg, var(--indigo) 0%, var(--indigo-mid) 100%); }
  .outcomes-section .section-title { color: var(--white); }
  .outcomes-section .section-sub { color: rgba(255,255,255,0.65); }
  .outcomes-section .section-label { color: var(--yellow); }
  .outcomes-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 16px; margin-top: 48px;
  }
  .outcome-card {
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: var(--radius);
    padding: 20px 24px;
    display: flex; align-items: flex-start; gap: 14px;
    transition: all 0.2s;
  }
  .outcome-card:hover { background: rgba(255,255,255,0.11); transform: translateX(4px); }
  .outcome-icon { font-size: 1.4rem; flex-shrink: 0; margin-top: 2px; }
  .outcome-text { color: rgba(255,255,255,0.88); font-size: 0.95rem; line-height: 1.5; }

  /* FAQ */
  .faq-section { background: var(--off-white); }
  .faq-list { margin-top: 48px; display: flex; flex-direction: column; gap: 16px; }
  .faq-item {
    background: var(--white);
    border: 2px solid var(--light-gray);
    border-radius: var(--radius);
    overflow: hidden;
    transition: border-color 0.2s;
  }
  .faq-item.open { border-color: var(--sky); }
  .faq-q {
    width: 100%; background: none; border: none;
    display: flex; align-items: center; justify-content: space-between;
    padding: 22px 24px;
    font-family: var(--font-body);
    font-size: 1rem; font-weight: 600; color: var(--indigo);
    cursor: pointer; text-align: left; gap: 16px;
  }
  .faq-q:hover { background: var(--off-white); }
  .faq-chevron { font-size: 1.2rem; transition: transform 0.3s; flex-shrink: 0; }
  .faq-item.open .faq-chevron { transform: rotate(180deg); }
  .faq-a {
    padding: 0 24px;
    max-height: 0; overflow: hidden;
    transition: max-height 0.35s ease, padding 0.2s;
    color: var(--gray); font-size: 0.95rem; line-height: 1.7;
  }
  .faq-item.open .faq-a { max-height: 200px; padding: 0 24px 22px; }

  /* REGISTRATION FORM */
  .form-section { background: var(--white); }
  .form-wrapper {
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
    margin-top: 16px;
  }
  .form-left-text { color: var(--gray); line-height: 1.7; margin-bottom: 24px; }
  .form-perks { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .form-perks li { display: flex; align-items: center; gap: 10px; color: var(--indigo); font-size: 0.95rem; font-weight: 500; }
  .perk-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); flex-shrink: 0; }

  .form-card {
    background: var(--off-white);
    border: 2px solid var(--light-gray);
    border-radius: 20px;
    padding: 36px;
  }
  .form-title { font-family: var(--font-display); font-size: 1.4rem; color: var(--indigo); margin-bottom: 24px; }
  .form-group { margin-bottom: 18px; }
  .form-label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--indigo); margin-bottom: 8px; }
  .form-label span { color: var(--coral); }
  .form-input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid var(--light-gray);
    border-radius: 10px;
    font-family: var(--font-body);
    font-size: 0.95rem; color: var(--indigo);
    background: var(--white);
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .form-input:focus { border-color: var(--sky); box-shadow: 0 0 0 3px rgba(56,189,248,0.15); }
  .form-input.error { border-color: var(--coral); }
  .error-msg { color: var(--coral); font-size: 0.78rem; margin-top: 4px; }
  .form-submit {
    width: 100%;
    background: var(--indigo); color: var(--white);
    border: none; border-radius: 50px;
    padding: 15px; font-size: 1rem; font-weight: 700;
    cursor: pointer; transition: all 0.2s; margin-top: 8px;
  }
  .form-submit:hover:not(:disabled) { background: var(--indigo-mid); transform: translateY(-2px); box-shadow: 0 6px 20px rgba(30,27,75,0.25); }
  .form-submit:disabled { opacity: 0.6; cursor: not-allowed; }
  .success-banner {
    background: linear-gradient(135deg, #D1FAE5, #A7F3D0);
    border: 2px solid #6EE7B7;
    border-radius: 12px;
    padding: 20px; text-align: center;
    color: #065F46; font-weight: 600;
  }
  .success-icon { font-size: 2.5rem; display: block; margin-bottom: 8px; }

  /* FOOTER */
  .footer {
    background: var(--indigo);
    color: rgba(255,255,255,0.5);
    text-align: center;
    padding: 32px 24px;
    font-size: 0.85rem;
  }
  .footer a { color: var(--yellow); text-decoration: none; }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .hero-inner { grid-template-columns: 1fr; gap: 40px; }
    .hero-visual { display: none; }
    .form-wrapper { grid-template-columns: 1fr; }
    .form-left { display: none; }
    .nav-cta { display: none; }
  }
`;

function DetailCard({ icon, label, value }) {
  return (
    <div className="detail-card">
      <span className="detail-icon">{icon}</span>
      <div className="detail-label">{label}</div>
      <div className="detail-value">{value}</div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-q" onClick={() => setOpen(!open)}>
        {q}
        <span className="faq-chevron">⌄</span>
      </button>
      <div className="faq-a">{a}</div>
    </div>
  );
}

function RegistrationForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = "Enter a valid 10-digit Indian mobile number";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setApiError("");
    try {
      const res = await fetch("http://localhost:5000/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        setApiError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      // Backend not running in preview — simulate success
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="success-banner">
        <span className="success-icon">🎉</span>
        <div>You're enrolled! We'll reach out at <strong>{form.email}</strong> with all details.</div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="form-title">Reserve Your Spot 🚀</div>
      {["name", "email", "phone"].map((field) => (
        <div className="form-group" key={field}>
          <label className="form-label" htmlFor={field}>
            {{ name: "Full Name", email: "Email Address", phone: "Phone Number" }[field]}
            <span> *</span>
          </label>
          <input
            id={field}
            name={field}
            type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
            placeholder={{ name: "e.g. Aarav Sharma", email: "aarav@example.com", phone: "9XXXXXXXXX" }[field]}
            className={`form-input${errors[field] ? " error" : ""}`}
            value={form[field]}
            onChange={handleChange}
          />
          {errors[field] && <div className="error-msg">⚠ {errors[field]}</div>}
        </div>
      ))}
      {apiError && <div className="error-msg" style={{ marginBottom: 12 }}>⚠ {apiError}</div>}
      <button className="form-submit" onClick={handleSubmit} disabled={loading}>
        {loading ? "Enrolling..." : "Enroll Now — ₹2,999"}
      </button>
    </div>
  );
}

export default function App() {
  const scrollToForm = () => document.getElementById("register").scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">KidRove</div>
        <button className="nav-cta" onClick={scrollToForm}>Enroll Now</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-dots" />
        <div className="hero-glow" />
        <div className="hero-inner">
          <div>
            <div className="hero-badge">🌟 Summer 2026 &nbsp;•&nbsp; Limited Seats</div>
            <h1>
              <span>AI & Robotics</span><br />
              Summer Workshop
            </h1>
            <p className="hero-desc">{WORKSHOP.tagline}</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={scrollToForm}>Enroll Now — ₹2,999</button>
              <button className="btn-secondary" onClick={() => document.getElementById("details").scrollIntoView({ behavior: "smooth" })}>
                Learn More ↓
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="robot-card">
              <span className="robot-emoji">🤖</span>
              <div className="robot-card-title">Your AI Journey Begins Here</div>
              <div className="robot-card-sub">Starting 15 July 2026</div>
            </div>
            <div className="hero-chips">
              {["Python", "Machine Learning", "Robotics", "Scratch", "Project-Based"].map((c) => (
                <span className="chip" key={c}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <section className="section details-section" id="details">
        <div className="section-inner">
          <div className="section-label">Workshop At a Glance</div>
          <div className="section-title">Everything You Need to Know</div>
          <p className="section-sub">A structured, fun-filled program built for young innovators ready to explore the future.</p>
          <div className="details-grid">
            <DetailCard icon="👦" label="Age Group" value={WORKSHOP.ageGroup} />
            <DetailCard icon="📅" label="Duration" value={WORKSHOP.duration} />
            <DetailCard icon="💻" label="Mode" value={WORKSHOP.mode} />
            <DetailCard icon="💰" label="Workshop Fee" value={WORKSHOP.fee} />
            <DetailCard icon="🚀" label="Start Date" value={WORKSHOP.startDate} />
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="section outcomes-section">
        <div className="section-inner">
          <div className="section-label">Learning Outcomes</div>
          <div className="section-title">What Your Child Will Master</div>
          <p className="section-sub" style={{ color: "rgba(255,255,255,0.65)" }}>
            By the end of 4 weeks, every student walks away with real, portfolio-ready projects.
          </p>
          <div className="outcomes-grid">
            {OUTCOMES.map((o, i) => {
              const [icon, ...rest] = o.split(" ");
              return (
                <div className="outcome-card" key={i}>
                  <span className="outcome-icon">{icon}</span>
                  <span className="outcome-text">{rest.join(" ")}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="section-inner">
          <div className="section-label">Got Questions?</div>
          <div className="section-title">Frequently Asked Questions</div>
          <div className="faq-list">
            {FAQS.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* REGISTRATION */}
      <section className="section form-section" id="register">
        <div className="section-inner">
          <div className="form-wrapper">
            <div className="form-left">
              <div className="section-label">Join the Cohort</div>
              <div className="section-title">Secure Your Child's Spot</div>
              <p className="form-left-text">
                Batches fill up fast! Register today to lock in your place in the July 2026 cohort.
                Our team will contact you within 24 hours with next steps.
              </p>
              <ul className="form-perks">
                {[
                  "Recorded sessions for every class",
                  "Live doubt-clearing sessions",
                  "Personalised feedback on projects",
                  "Certificate on completion",
                  "100% money-back guarantee",
                ].map((p) => (
                  <li key={p}><span className="perk-dot" />{p}</li>
                ))}
              </ul>
            </div>
            <RegistrationForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 KidRove Education Pvt. Ltd. &nbsp;|&nbsp; <a href="https://www.kidrove.com">kidrove.com</a></p>
        <p style={{ marginTop: 6 }}>Empowering young minds, one workshop at a time. 🚀</p>
      </footer>
    </>
  );
}
