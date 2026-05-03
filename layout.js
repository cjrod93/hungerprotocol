"use client"

import { useState, useEffect } from "react"

export default function Home() {
  const [quizOn, setQuizOn] = useState(false)
  const [qStep, setQStep] = useState(0)
  const [qAns, setQAns] = useState({})
  const [mail, setMail] = useState("")
  const [got, setGot] = useState(false)
  const [stickyBar, setStickyBar] = useState(false)
  const [timer, setTimer] = useState({ h: 9, m: 31, s: 44 })
  const [memberCount] = useState(537)
  const [sy, setSy] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setTimer((p) => {
        let h = p.h, m = p.m, s = p.s - 1
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) return { h: 0, m: 0, s: 0 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setTimeout(() => setStickyBar(true), 7000)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    const fn = () => setSy(window.scrollY)
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])

  const questions = [
    {
      q: "When do you naturally wake up?",
      opts: [
        { label: "Before 6 AM", icon: "🌅", val: "lion" },
        { label: "6 – 8 AM", icon: "☀️", val: "bear" },
        { label: "8 – 10 AM", icon: "🌤", val: "wolf" },
        { label: "After 10 AM", icon: "🌙", val: "dolphin" },
      ],
    },
    {
      q: "Where does your body hold the most stubborn fat?",
      opts: [
        { label: "Stomach and love handles", icon: "📍", val: "belly" },
        { label: "Distributed everywhere", icon: "🔄", val: "all" },
        { label: "Chest and upper back", icon: "🫁", val: "upper" },
        { label: "Hips and thighs", icon: "🦵", val: "lower" },
      ],
    },
    {
      q: "What has failed you before?",
      opts: [
        { label: "Calorie counting — too exhausting", icon: "🔢", val: "cal" },
        { label: "Keto — couldn't sustain it", icon: "🥓", val: "keto" },
        { label: "Exercise-only — no visible results", icon: "🏋️", val: "gym" },
        { label: "Everything — nothing ever sticks", icon: "💀", val: "all" },
      ],
    },
  ]

  const getResult = () => {
    const w = qAns[0]
    if (w === "lion") return { type: "LION", window: "10:00 AM – 6:00 PM", burn: "6 AM – 10 AM", pct: 94, desc: "Your cortisol peaks at dawn. Eating during this spike forces storage, not burning. A midday window turns your mornings into a fat-oxidation engine — without changing a single food on your plate." }
    if (w === "wolf") return { type: "WOLF", window: "1:00 PM – 9:00 PM", burn: "9 PM – 1 PM", pct: 91, desc: "You're engineered for afternoon energy. Standard 'eat early' advice actively fights your biology. Push your window later and your metabolism peaks exactly when your body needs fuel most." }
    if (w === "dolphin") return { type: "DOLPHIN", window: "11:00 AM – 7:00 PM", burn: "7 PM – 11 AM", pct: 89, desc: "Irregular sleep, unpredictable energy. You need the most structure. A locked midday window stabilizes cortisol, improves sleep onset, and targets the visceral fat your disrupted rhythm creates." }
    return { type: "BEAR", window: "12:00 PM – 8:00 PM", burn: "8 PM – 12 PM", pct: 87, desc: "The solar chronotype — the most common human pattern. A noon-to-eight window syncs with your deepest cortisol trough, maximizes overnight fat oxidation, and preserves your social eating life." }
  }

  const goQuiz = () => {
    document.getElementById("hp-quiz")?.scrollIntoView({ behavior: "smooth" })
    setTimeout(() => setQuizOn(true), 400)
  }

  const pad = (n) => String(n).padStart(2, "0")

  const AC = "#e8ff00"
  const BG = "#0c0c0c"
  const TX = "#f2f0eb"
  const SRF = "#111111"
  const BD = "#1a1a1a"
  const BD2 = "#222222"
  const serif = "'Instrument Serif', Georgia, serif"
  const sans = "'Outfit', 'Helvetica Neue', Arial, sans-serif"
  const mono = "'JetBrains Mono', 'Courier New', monospace"
  const mu = (o) => `rgba(242,240,235,${o})`

  const btn = { display: "inline-block", padding: "20px 40px", background: AC, color: "#0a0a0a", fontFamily: sans, fontSize: "13px", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", border: "none", borderRadius: 0, cursor: "pointer", textAlign: "center" }
  const btnF = { ...btn, display: "block", width: "100%" }

  const tickerItems = ["★ " + memberCount + " MEMBERS INSIDE", "★ 8,200+ LBS LOST COLLECTIVELY", "★ 93% STAY PAST 6 MONTHS", "★ 265→203 FOUNDER-LED", "★ CANCEL ANYTIME", "★ " + memberCount + " MEMBERS INSIDE", "★ 8,200+ LBS LOST COLLECTIVELY", "★ 93% STAY PAST 6 MONTHS"]

  const benefits = [
    "Daily protocols customized to your chronotype",
    "Weekly live coaching — 30 min every Wednesday, recorded",
    "Masterclass vault — $300+ value growing monthly, included",
    "Accountability pods — 5 members matched by type and timezone",
    "20 emergency-situation video protocols",
    "Monthly measurement challenges with the 265 Award",
    "The Chronotype Playbook — your entire daily operating system",
    "Direct access to a founder who went 265→203 and kept it off",
  ]

  const testimonials = [
    { name: "Marcus T.", stat: "–28 LBS · 10 WKS", chrono: "WOLF", text: "The quiz revealed I'd been eating at the worst possible hours. Shifted to 1–9 PM — 28 pounds gone without removing a single food from my diet." },
    { name: "Danielle R.", stat: "–5 INCHES · WAIST", chrono: "BEAR", text: "Five inches off my waist in three months. The daily protocol drops feel like a coach in my pocket. I stopped dieting and started timing." },
    { name: "James K.", stat: "–41 LBS · HELD", chrono: "LION", text: "The accountability pod kept me honest. Five people checking in every morning who actually care. Down 41 pounds and maintained for four months." },
  ]

  const faqs = [
    { q: "What do I get for $50/month?", a: "Daily protocols, weekly live coaching, the chronotype playbook, a growing masterclass library, accountability pods, 20 emergency videos, meal timing templates, and a community of 500+ members. Over $900/month in delivered value." },
    { q: "I've never fasted — can I join?", a: "This is built for beginners. The 30-Day Kickstart gives you one clear action per day from day one." },
    { q: "Can I cancel anytime?", a: "One click. No contracts. No retention calls. No hidden charges." },
    { q: "How is this different from free advice?", a: "Free content says 'skip breakfast.' Hunger Protocol gives you a window matched to your biology, daily protocols, live coaching, and 500 people holding you accountable. Information is free. Implementation costs $1.67/day." },
    { q: "How much time does it take?", a: "Five minutes each morning for your protocol. Thirty minutes on Wednesday if you join the live call. That's it." },
  ]

  const r = getResult()

  return (
    <div style={{ background: BG, color: TX, fontFamily: sans, overflowX: "hidden" }}>
      <style>{`
        @keyframes hpScroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes hpPulse{0%,100%{box-shadow:0 0 0 0 rgba(232,255,0,0.35)}70%{box-shadow:0 0 0 14px rgba(232,255,0,0)}}
        @keyframes hpBlink{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes hpSlide{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box}
      `}</style>

      {/* TICKER */}
      <div style={{ background: AC, overflow: "hidden", padding: "8px 0" }}>
        <div style={{ display: "flex", gap: 56, whiteSpace: "nowrap", animation: "hpScroll 30s linear infinite", width: "max-content" }}>
          {[0, 1].map((k) => (
            <div key={k} style={{ display: "flex", gap: 56 }}>
              {tickerItems.map((t, i) => (
                <span key={i} style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: "#0a0a0a" }}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 150, background: sy > 80 ? "rgba(12,12,12,0.96)" : "transparent", backdropFilter: sy > 80 ? "blur(16px)" : "none", borderBottom: sy > 80 ? `1px solid ${BD}` : "1px solid transparent", transition: "all 0.3s", padding: "14px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontFamily: serif, fontSize: 20, color: TX }}>hunger</span>
            <span style={{ fontFamily: mono, fontSize: 12, fontWeight: 700, color: AC, letterSpacing: 2 }}>PROTOCOL</span>
          </div>
          <button onClick={goQuiz} style={{ ...btn, padding: "10px 24px", fontSize: 10 }}>TAKE THE FREE QUIZ</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "80px 20px 60px", maxWidth: 780, margin: "0 auto" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 14px", border: `1px solid ${AC}33`, background: `${AC}08`, marginBottom: 28 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: AC, animation: "hpBlink 2s ease infinite" }} />
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, color: AC, fontFamily: mono }}>PROTOCOL ACTIVE · {memberCount} ENROLLED</span>
        </div>

        <h1 style={{ fontFamily: serif, fontSize: "clamp(38px, 8vw, 74px)", fontWeight: 400, lineHeight: 1.04, marginBottom: 24 }}>
          Your body already knows<br />when to burn fat.<br />
          <span style={{ fontStyle: "italic", color: AC }}>You've been overriding it.</span>
        </h1>

        <p style={{ fontSize: "clamp(15px, 2.2vw, 18px)", color: mu(0.5), lineHeight: 1.7, maxWidth: 530, marginBottom: 36 }}>
          I was 265 pounds until I stopped fighting my circadian biology and started cooperating with it. 62 pounds gone. 8 inches off my waist. Still gone. The protocol takes 60 seconds to find.
        </p>

        <div>
          <button onClick={goQuiz} style={{ ...btn, padding: "22px 52px", fontSize: 14, animation: "hpPulse 2.5s ease-in-out infinite 3s" }}>FIND MY PROTOCOL →</button>
          <div style={{ fontSize: 11, color: mu(0.2), marginTop: 12 }}>60-second quiz · Free · No email required to start</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", marginTop: 56, border: `1px solid ${BD}` }}>
          {[
            { n: "265→203", s: "LBS · FOUNDER" }, { n: "–8″", s: "WAIST REDUCTION" },
            { n: "62", s: "POUNDS LOST" }, { n: String(memberCount), s: "ACTIVE MEMBERS" },
          ].map((d, i) => (
            <div key={i} style={{ padding: "20px 8px", textAlign: "center", borderRight: i < 3 ? `1px solid ${BD}` : "none" }}>
              <div style={{ fontFamily: mono, fontSize: "clamp(14px, 2.5vw, 20px)", fontWeight: 700 }}>{d.n}</div>
              <div style={{ fontSize: 7, letterSpacing: 2, color: mu(0.2), fontFamily: mono, marginTop: 4 }}>{d.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section style={{ borderTop: `1px solid ${BD}`, borderBottom: `1px solid ${BD}`, padding: "80px 20px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 4, color: AC, fontWeight: 700, marginBottom: 14 }}>THE PROBLEM</div>
          <h2 style={{ fontFamily: serif, fontSize: "clamp(28px, 5vw, 42px)", lineHeight: 1.1, marginBottom: 24 }}>
            Every diet you tried answered<br />the <span style={{ fontStyle: "italic", color: AC }}>wrong question</span>.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.85, color: mu(0.5), marginBottom: 18 }}>They told you what to eat. Cut carbs. Count macros. Eliminate sugar. It worked for three weeks. Then it stopped. Then the weight returned — with interest.</p>
          <p style={{ fontSize: 16, lineHeight: 1.85, color: mu(0.5), marginBottom: 18 }}>The question was never what. It was <strong style={{ color: TX }}>when</strong>. Your body operates on a circadian clock. Eat during the wrong hours and your metabolism stores everything. Eat during the right window and fat burning runs on autopilot.</p>
          <div style={{ padding: "18px 22px", background: `${AC}08`, borderLeft: `3px solid ${AC}`, marginTop: 20 }}>
            <p style={{ fontSize: 15, lineHeight: 1.7, fontWeight: 600, color: TX }}>At 265 I ate 1,800 calories and gained. At 203 I eat 2,400 and maintain. The only variable I changed was timing.</p>
          </div>
        </div>
      </section>

      {/* COUNTDOWN */}
      <div style={{ background: SRF, borderBottom: `1px solid ${BD}`, padding: "16px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 10, letterSpacing: 2, color: mu(0.3), fontFamily: mono, marginBottom: 6 }}>FOUNDING MEMBER RATE EXPIRES IN</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
          {[{ v: pad(timer.h), l: "HR" }, { v: pad(timer.m), l: "MIN" }, { v: pad(timer.s), l: "SEC" }].map((t, i) => (
            <div key={i}>
              <div style={{ fontFamily: mono, fontSize: 30, fontWeight: 700, color: AC, animation: i === 2 ? "hpBlink 1s step-end infinite" : "none" }}>{t.v}</div>
              <div style={{ fontSize: 7, letterSpacing: 2, color: mu(0.2), fontFamily: mono }}>{t.l}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 10, color: mu(0.3), fontFamily: mono, marginTop: 6 }}>
          <span style={{ textDecoration: "line-through", color: mu(0.2) }}>$97/mo</span>{" → "}
          <span style={{ color: AC, fontWeight: 700 }}>$50/mo</span> founding rate
        </div>
      </div>

      {/* QUIZ */}
      <section id="hp-quiz" style={{ padding: "80px 20px", maxWidth: 580, margin: "0 auto" }}>
        {!quizOn ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 4, color: AC, fontWeight: 700, marginBottom: 14 }}>60-SECOND CHRONOTYPE ASSESSMENT</div>
            <h2 style={{ fontFamily: serif, fontSize: "clamp(28px, 5vw, 42px)", lineHeight: 1.1, marginBottom: 14 }}>
              Your protocol starts with<br /><span style={{ fontStyle: "italic", color: AC }}>three questions</span>.
            </h2>
            <p style={{ fontSize: 15, color: mu(0.4), lineHeight: 1.7, marginBottom: 32 }}>Your chronotype determines whether your body burns or stores at any given hour. Answer three questions. Receive your protocol instantly.</p>
            <button onClick={() => setQuizOn(true)} style={{ ...btn, background: "transparent", color: AC, border: `2px solid ${AC}`, padding: "20px 48px" }}>BEGIN ASSESSMENT</button>
            <div style={{ fontSize: 10, color: mu(0.2), marginTop: 10 }}>No email needed · Results are immediate</div>
          </div>
        ) : qStep < questions.length ? (
          <div key={qStep} style={{ animation: "hpSlide 0.3s ease both" }}>
            <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
              {questions.map((_, i) => (<div key={i} style={{ flex: 1, height: 3, background: i <= qStep ? AC : BD2, transition: "background 0.3s" }} />))}
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, color: mu(0.3), letterSpacing: 1.5, marginBottom: 24 }}>QUESTION {qStep + 1} OF {questions.length}</div>
            <h3 style={{ fontFamily: serif, fontSize: 26, marginBottom: 24, lineHeight: 1.25 }}>{questions[qStep].q}</h3>
            <div style={{ display: "grid", gap: 8 }}>
              {questions[qStep].opts.map((o, i) => (
                <button key={i} onClick={() => { const a = { ...qAns }; a[qStep] = o.val; setQAns(a); setQStep(qStep + 1) }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", background: SRF, border: `1px solid ${BD2}`, fontFamily: sans, fontSize: 15, fontWeight: 500, color: TX, cursor: "pointer", textAlign: "left", borderRadius: 0 }}>
                  <span style={{ fontSize: 20 }}>{o.icon}</span>
                  <span>{o.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ animation: "hpSlide 0.45s ease both" }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 4, color: AC, fontWeight: 700, marginBottom: 6 }}>PROTOCOL IDENTIFIED</div>
              <div style={{ fontFamily: serif, fontSize: 48, marginBottom: 2 }}>The {r.type}</div>
              <div style={{ fontSize: 12, color: mu(0.3) }}>{r.pct}% confidence</div>
            </div>
            <div style={{ border: `1px solid ${BD2}`, padding: "24px 22px", marginBottom: 18, background: SRF }}>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: 3, color: mu(0.3), marginBottom: 10 }}>PRESCRIBED EATING WINDOW</div>
              <div style={{ fontFamily: serif, fontSize: 34, color: AC, marginBottom: 6 }}>{r.window}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: mu(0.3), marginBottom: 14 }}>PEAK FAT OXIDATION: {r.burn}</div>
              <p style={{ fontSize: 14, color: mu(0.5), lineHeight: 1.7 }}>{r.desc}</p>
            </div>

            {!got ? (
              <div style={{ border: `2px solid ${AC}`, padding: "22px 20px", marginBottom: 18, background: `${AC}06` }}>
                <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: 3, color: AC, fontWeight: 700, marginBottom: 4 }}>FREE DOWNLOAD</div>
                <div style={{ fontFamily: serif, fontSize: 22, marginBottom: 6 }}>The Hunger Protocol PDF</div>
                <p style={{ fontSize: 12, color: mu(0.4), lineHeight: 1.6, marginBottom: 14 }}>The exact timing framework behind my 8-inch waist reduction — customized for {r.type} chronotypes. My 265→203 daily schedule, pre-window stack, first meal blueprint, and measurement tracker.</p>
                <input type="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="your@email.com" style={{ width: "100%", padding: "16px 18px", border: `1px solid ${BD2}`, background: "rgba(255,255,255,0.04)", fontSize: 15, fontFamily: sans, marginBottom: 10, color: TX, borderRadius: 0, outline: "none" }} />
                <button onClick={() => { if (mail.includes("@")) setGot(true) }} style={btnF}>SEND MY PROTOCOL</button>
                <div style={{ fontSize: 9, color: mu(0.2), marginTop: 6, textAlign: "center" }}>Instant PDF · No spam · One-click unsubscribe</div>
              </div>
            ) : (
              <div style={{ border: `1px solid ${AC}`, padding: 18, marginBottom: 18, textAlign: "center", background: `${AC}0a` }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>✓</div>
                <div style={{ fontSize: 14, color: AC, fontWeight: 700 }}>Protocol delivered — check your inbox</div>
                <div style={{ fontSize: 11, color: mu(0.3), marginTop: 4 }}>See what {memberCount} members are doing with it ↓</div>
              </div>
            )}

            <div style={{ border: `1px solid ${BD2}`, padding: "26px 22px", background: SRF }}>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: 3, color: AC, fontWeight: 700, textAlign: "center", marginBottom: 4 }}>GO FURTHER</div>
              <div style={{ fontFamily: serif, fontSize: 26, textAlign: "center", marginBottom: 4 }}>Hunger Protocol Membership</div>
              <div style={{ fontSize: 13, color: mu(0.3), textAlign: "center", marginBottom: 22 }}>The PDF is the diagnosis. The community is the treatment.</div>
              {benefits.map((b, i) => (
                <div key={i} style={{ display: "flex", gap: 10, padding: "5px 0" }}>
                  <span style={{ color: AC, fontWeight: 800, fontSize: 12, flexShrink: 0, marginTop: 3 }}>✓</span>
                  <span style={{ fontSize: 13, color: mu(0.5), lineHeight: 1.5 }}>{b}</span>
                </div>
              ))}
              <div style={{ margin: "24px 0 16px", padding: 20, background: `${AC}06`, border: `1px solid ${AC}22`, textAlign: "center" }}>
                <div style={{ fontSize: 10, color: mu(0.3) }}>Total value: <s>$923/mo</s></div>
                <div style={{ fontSize: 12, color: mu(0.4), marginTop: 2 }}>Founding member rate:</div>
                <div style={{ fontFamily: serif, fontSize: 52, color: AC, marginTop: 4 }}>$50<span style={{ fontSize: 16, color: mu(0.3) }}>/month</span></div>
                <div style={{ fontSize: 10, color: mu(0.2), marginTop: 4 }}>Increases to $97 when founding spots close</div>
              </div>
              <button onClick={() => window.open("#join", "_blank")} style={btnF}>JOIN HUNGER PROTOCOL — $50/MO</button>
              <div style={{ textAlign: "center", marginTop: 8, fontSize: 10, color: mu(0.2) }}>Cancel anytime · No contracts · Instant access</div>
            </div>
          </div>
        )}
      </section>

      {/* TESTIMONIALS */}
      <section style={{ borderTop: `1px solid ${BD}`, padding: "80px 20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 4, color: AC, fontWeight: 700, marginBottom: 10 }}>CASE STUDIES</div>
            <h2 style={{ fontFamily: serif, fontSize: "clamp(28px, 5vw, 40px)", lineHeight: 1.1 }}>They were prescribed<br /><span style={{ fontStyle: "italic", color: AC }}>a different window</span>.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ padding: "24px 20px", background: SRF, border: `1px solid ${BD}` }}>
                <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: 2, color: AC, fontWeight: 700, marginBottom: 10 }}>{t.chrono} CHRONOTYPE</div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: mu(0.5), marginBottom: 16, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ borderTop: `1px solid ${BD}`, paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{t.name}</span>
                  <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 700, color: AC, letterSpacing: 1 }}>{t.stat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section style={{ padding: "80px 20px", borderTop: `1px solid ${BD}`, maxWidth: 640, margin: "0 auto" }}>
        <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 4, color: AC, fontWeight: 700, marginBottom: 14 }}>YOUR GUIDE</div>
        <h2 style={{ fontFamily: serif, fontSize: "clamp(26px, 4.5vw, 36px)", lineHeight: 1.15, marginBottom: 24 }}>I built this protocol at 265 pounds because nothing else worked.</h2>
        <p style={{ fontSize: 15.5, lineHeight: 1.85, color: mu(0.5), marginBottom: 16 }}>I know what it's like to avoid cameras. To pull your shirt away from your stomach. To step on a scale after weeks of discipline and watch the number climb.</p>
        <p style={{ fontSize: 15.5, lineHeight: 1.85, color: mu(0.5), marginBottom: 16 }}>At 265 I was eating less than I eat now at 203. The difference wasn't willpower — it was timing. When I aligned my eating window with my circadian biology, my body stopped fighting me and started <em style={{ color: AC }}>cooperating</em>.</p>
        <p style={{ fontSize: 15.5, lineHeight: 1.85, fontWeight: 600, color: TX }}>62 pounds. 8 inches off my waist. Maintained — not through discipline, but through a protocol that works with human biology instead of against it.</p>
      </section>

      {/* FAQ */}
      <section style={{ borderTop: `1px solid ${BD}`, padding: "80px 20px", maxWidth: 640, margin: "0 auto" }}>
        <h2 style={{ fontFamily: serif, fontSize: 30, textAlign: "center", marginBottom: 32 }}>Questions</h2>
        {faqs.map((f, i) => (
          <details key={i} style={{ marginBottom: 6, background: SRF, border: `1px solid ${BD}` }}>
            <summary style={{ padding: "16px 20px", cursor: "pointer", fontSize: 15, fontWeight: 600, color: TX, display: "flex", justifyContent: "space-between", alignItems: "center", listStyle: "none" }}>
              {f.q}
              <span style={{ color: AC, fontSize: 20, flexShrink: 0, marginLeft: 12 }}>+</span>
            </summary>
            <div style={{ padding: "0 20px 16px", fontSize: 14, color: mu(0.4), lineHeight: 1.7, borderTop: `1px solid ${BD}`, paddingTop: 12 }}>{f.a}</div>
          </details>
        ))}
      </section>

      {/* FINAL CTA */}
      <section style={{ borderTop: `1px solid ${BD}`, padding: "100px 20px", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <div style={{ fontFamily: serif, fontSize: "clamp(30px, 6vw, 48px)", lineHeight: 1.05, marginBottom: 16 }}>
            Stop overriding your biology.<br /><span style={{ fontStyle: "italic", color: AC }}>Start cooperating.</span>
          </div>
          <p style={{ fontSize: 16, color: mu(0.4), lineHeight: 1.7, marginBottom: 32 }}>{memberCount} members found their window. Lost the weight. Kept it off — together.</p>
          <button onClick={goQuiz} style={{ ...btn, padding: "22px 52px", fontSize: 14, animation: "hpPulse 2.5s ease-in-out infinite" }}>FIND MY PROTOCOL →</button>
          <div style={{ fontSize: 11, color: mu(0.2), marginTop: 12 }}>Free quiz · No commitment · 60 seconds</div>
          <div style={{ marginTop: 56, borderTop: `1px solid ${BD}`, paddingTop: 24 }}>
            <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 19, color: mu(0.4), lineHeight: 1.6 }}>"I didn't need another diet.<br />I needed a protocol that worked<br />with my body, not against it."</p>
            <p style={{ fontSize: 10, color: mu(0.2), marginTop: 8, fontFamily: mono, letterSpacing: 1.5 }}>— FOUNDER · 265→203 · –8 INCHES</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${BD}`, padding: "22px 20px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 4, marginBottom: 6 }}>
          <span style={{ fontFamily: serif, fontSize: 14, color: mu(0.3) }}>hunger</span>
          <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 700, color: `${AC}66`, letterSpacing: 1 }}>PROTOCOL</span>
        </div>
        <div style={{ fontSize: 9, color: mu(0.1), fontFamily: mono }}>hungerprotocol.com · Results vary · Consult a physician before beginning any fasting program</div>
      </footer>

      {/* STICKY BAR */}
      {stickyBar && !quizOn && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 300, background: "rgba(12,12,12,0.97)", backdropFilter: "blur(16px)", borderTop: `1px solid ${AC}`, padding: "10px 16px", display: "flex", justifyContent: "center", alignItems: "center", gap: 14, flexWrap: "wrap", animation: "hpSlide 0.4s ease both" }}>
          <span style={{ fontSize: 13, color: mu(0.5) }}><span style={{ color: AC, fontWeight: 700 }}>{memberCount} people</span> found their protocol.</span>
          <button onClick={goQuiz} style={{ ...btn, padding: "10px 24px", fontSize: 10 }}>TAKE THE FREE QUIZ</button>
        </div>
      )}
    </div>
  )
}
