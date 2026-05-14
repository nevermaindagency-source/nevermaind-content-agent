"use client";

import { useState } from "react";

const BRAND = {
  name: "Never Maind",
  tagline: "L'AI che lavora al posto tuo.",
  handle: "@nevermaindagency",
  website: "nevermaindagency.com",
  colors: { teal: "#0FD4A8", dark: "#0d0d0d", offwhite: "#F5F3EE" },
};

const CONTENT_TYPES = [
  { id: "post", label: "Post Singolo", icon: "◻" },
  { id: "carousel", label: "Carosello", icon: "▤" },
  { id: "reel", label: "Reel Script", icon: "▷" },
  { id: "story", label: "Storia", icon: "◯" },
];

const THEMES = [
  { id: "pain", label: "Pain Point", icon: "⚡" },
  { id: "automation", label: "Automazione", icon: "🤖" },
  { id: "casestudy", label: "Caso Studio", icon: "📊" },
  { id: "cta", label: "Call to Action", icon: "🎯" },
  { id: "education", label: "Educativo", icon: "💡" },
  { id: "launch", label: "Lancio Prodotto", icon: "🚀" },
];

const LANGUAGES = [
  { id: "it", label: "Italiano", flag: "🇮🇹" },
  { id: "en", label: "English", flag: "🇬🇧" },
  { id: "de", label: "Deutsch", flag: "🇩🇪" },
];

const TONES = [
  { id: "direct", label: "Diretto" },
  { id: "educational", label: "Educativo" },
  { id: "provocative", label: "Provocatorio" },
  { id: "premium", label: "Premium" },
];

function buildPrompt(contentType, theme, language, tone, customNote) {
  const langMap = { it: "Italian", en: "English", de: "German" };
  const toneMap = {
    direct: "direct and punchy, no fluff",
    educational: "educational and informative, building authority",
    provocative: "provocative and challenging, questioning status quo",
    premium: "premium and sophisticated, positioning as high-value agency",
  };
  const contentMap = {
    post: `a single Instagram post with a strong hook, body copy (3-5 lines), and call to action`,
    carousel: `an Instagram carousel with 6-8 slides. For each slide provide: slide number, headline (max 8 words), and 1-2 lines of body copy. End with a CTA slide.`,
    reel: `an Instagram Reel script with: Hook (first 3 seconds spoken text), Main content (15-25 seconds, bullet points of what to say/show), and CTA (last 3-5 seconds)`,
    story: `an Instagram Story sequence with 3-4 frames. For each frame: what text to show, what visual to use, and any interactive element (poll, question, swipe up)`,
  };
  const themeMap = {
    pain: "focusing on the pain of doing business tasks manually — lost time, missed leads, human errors",
    automation: "showcasing AI automation benefits for SMEs — efficiency, scale, competitive advantage",
    casestudy: "presenting a realistic before/after scenario of a business that automated their processes",
    cta: "driving action — booking a discovery call or contacting via WhatsApp",
    education: "teaching something valuable about AI automation, lead management, or business efficiency",
    launch: "announcing or promoting a Never Maind product or service",
  };

  return `You are a social media content expert for Never Maind, an AI automation agency for Italian and European SMEs.

Brand voice: ${toneMap[tone]}
Brand tagline: "${BRAND.tagline}"
Brand handle: ${BRAND.handle}
Website: ${BRAND.website}

Generate ${contentMap[contentType]}, ${themeMap[theme]}.

Language: ${langMap[language]}
${customNote ? `Additional context: ${customNote}` : ""}

Also provide:
- 10-15 relevant hashtags (mix of Italian/English depending on language)
- A brief graphic suggestion (what the visual should look like, colors, style — dark background, teal #0FD4A8 accents)

Format your response as JSON with this exact structure:
{
  "content": "the main content (use \\n for line breaks, for carousels/reels use the structured format)",
  "hashtags": ["hashtag1", "hashtag2", ...],
  "graphic_suggestion": "brief description of the visual"
}

Return ONLY the JSON, no preamble, no markdown backticks.`;
}

export default function ContentAgent() {
  const [contentType, setContentType] = useState("post");
  const [theme, setTheme] = useState("pain");
  const [language, setLanguage] = useState("it");
  const [tone, setTone] = useState("direct");
  const [customNote, setCustomNote] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(null);
  const [history, setHistory] = useState([]);

  async function generate() {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const prompt = buildPrompt(contentType, theme, language, tone, customNote);

      // ✅ Chiamata alla route API interna Next.js — la API key resta sul server
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      const text = data.content?.map((i) => i.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
      setHistory((prev) => [
        {
          contentType,
          theme,
          language,
          tone,
          result: parsed,
          timestamp: new Date().toLocaleTimeString("it-IT", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
        ...prev.slice(0, 4),
      ]);
    } catch (err) {
      setError("Errore nella generazione. Riprova.");
    } finally {
      setLoading(false);
    }
  }

  function copyText(text, key) {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  const selectedType = CONTENT_TYPES.find((t) => t.id === contentType);
  const selectedTheme = THEMES.find((t) => t.id === theme);
  const selectedLang = LANGUAGES.find((l) => l.id === language);

  return (
    <div style={{ minHeight: "100vh", background: "#080808", fontFamily: "var(--font-dm-mono), monospace", color: "#F5F3EE", padding: "0" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(15,212,168,0.15)", padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(15,212,168,0.02)" }}>
        <div>
          <div style={{ fontSize: "10px", color: "#0FD4A8", letterSpacing: "4px", marginBottom: "4px", opacity: 0.7 }}>// NEVER MAIND</div>
          <div style={{ fontSize: "18px", fontWeight: "700", letterSpacing: "1px", fontFamily: "sans-serif" }}>
            Content Generator <span style={{ color: "#0FD4A8" }}>Agent</span>
          </div>
        </div>
        <div style={{ fontSize: "10px", color: "rgba(245,243,238,0.3)", letterSpacing: "2px", textAlign: "right", lineHeight: "1.8" }}>
          <div>IT · EN · DE</div>
          <div style={{ color: "#0FD4A8", opacity: 0.6 }}>● ONLINE</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", minHeight: "calc(100vh - 73px)" }}>
        {/* Left Panel */}
        <div style={{ borderRight: "1px solid rgba(15,212,168,0.1)", padding: "28px 24px", display: "flex", flexDirection: "column", gap: "28px", overflowY: "auto" }}>
          <Section label="TIPO CONTENUTO">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {CONTENT_TYPES.map((t) => (
                <Chip key={t.id} active={contentType === t.id} onClick={() => setContentType(t.id)}>
                  <span style={{ marginRight: "6px", opacity: 0.7 }}>{t.icon}</span>{t.label}
                </Chip>
              ))}
            </div>
          </Section>

          <Section label="TEMA">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {THEMES.map((t) => (
                <Chip key={t.id} active={theme === t.id} onClick={() => setTheme(t.id)}>
                  <span style={{ marginRight: "6px" }}>{t.icon}</span>{t.label}
                </Chip>
              ))}
            </div>
          </Section>

          <Section label="LINGUA">
            <div style={{ display: "flex", gap: "8px" }}>
              {LANGUAGES.map((l) => (
                <Chip key={l.id} active={language === l.id} onClick={() => setLanguage(l.id)} style={{ flex: 1 }}>
                  {l.flag} {l.label}
                </Chip>
              ))}
            </div>
          </Section>

          <Section label="TONO">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {TONES.map((t) => (
                <Chip key={t.id} active={tone === t.id} onClick={() => setTone(t.id)}>
                  {t.label}
                </Chip>
              ))}
            </div>
          </Section>

          <Section label="NOTE AGGIUNTIVE">
            <textarea
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Es: menziona LeadLayer, focus su ecommerce..."
              rows={3}
              style={{ width: "100%", background: "rgba(245,243,238,0.03)", border: "1px solid rgba(15,212,168,0.1)", borderRadius: "6px", padding: "10px 12px", color: "#F5F3EE", fontFamily: "var(--font-dm-mono), monospace", fontSize: "11px", resize: "vertical", outline: "none", boxSizing: "border-box" }}
            />
          </Section>

          <button
            onClick={generate}
            disabled={loading}
            style={{ background: loading ? "rgba(15,212,168,0.05)" : "rgba(15,212,168,0.1)", border: "1px solid rgba(15,212,168,0.3)", borderRadius: "6px", padding: "14px", color: "#0FD4A8", fontFamily: "var(--font-dm-mono), monospace", fontSize: "12px", letterSpacing: "3px", cursor: loading ? "not-allowed" : "pointer", transition: "all 0.2s", width: "100%" }}
          >
            {loading ? "GENERANDO..." : "▶  GENERA CONTENUTO"}
          </button>

          {/* History */}
          {history.length > 0 && (
            <Section label="CRONOLOGIA">
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {history.map((h, i) => (
                  <div
                    key={i}
                    onClick={() => setResult(h.result)}
                    style={{ padding: "8px 10px", border: "1px solid rgba(15,212,168,0.08)", borderRadius: "4px", cursor: "pointer", fontSize: "10px", color: "rgba(245,243,238,0.4)", display: "flex", justifyContent: "space-between" }}
                  >
                    <span>{h.contentType} · {h.theme} · {h.language}</span>
                    <span style={{ color: "rgba(15,212,168,0.4)" }}>{h.timestamp}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}
        </div>

        {/* Right Panel */}
        <div style={{ padding: "32px", overflowY: "auto" }}>
          {!result && !loading && !error && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: "16px", opacity: 0.3 }}>
              <div style={{ fontSize: "40px" }}>◻</div>
              <div style={{ fontSize: "11px", letterSpacing: "3px", color: "#0FD4A8" }}>SELEZIONA E GENERA</div>
            </div>
          )}

          {loading && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: "20px" }}>
              <div style={{ width: "60px", height: "60px", border: "2px solid rgba(15,212,168,0.2)", borderTop: "2px solid #0FD4A8", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
              <div style={{ fontSize: "11px", color: "#0FD4A8", letterSpacing: "3px" }}>CLAUDE STA SCRIVENDO...</div>
            </div>
          )}

          {error && (
            <div style={{ padding: "20px", border: "1px solid rgba(255,80,80,0.3)", borderRadius: "8px", color: "#ff5050", fontSize: "12px" }}>
              ⚠ {error}
            </div>
          )}

          {result && !loading && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {[selectedType?.label, selectedTheme?.label, selectedLang?.flag + " " + selectedLang?.label, tone].map((b, i) => (
                  <span key={i} style={{ fontSize: "10px", padding: "4px 10px", border: "1px solid rgba(15,212,168,0.2)", borderRadius: "20px", color: "#0FD4A8", letterSpacing: "1px" }}>{b}</span>
                ))}
              </div>

              <OutputCard label="CONTENUTO" copyKey="content" copied={copied} onCopy={() => copyText(result.content, "content")}>
                <div style={{ whiteSpace: "pre-wrap", fontSize: "13px", lineHeight: "1.8", color: "#F5F3EE" }}>{result.content}</div>
              </OutputCard>

              <OutputCard label="HASHTAG" copyKey="hashtags" copied={copied} onCopy={() => copyText(result.hashtags.map((h) => (h.startsWith("#") ? h : "#" + h)).join(" "), "hashtags")}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {result.hashtags.map((h, i) => (
                    <span key={i} style={{ fontSize: "11px", padding: "4px 10px", background: "rgba(15,212,168,0.08)", border: "1px solid rgba(15,212,168,0.15)", borderRadius: "4px", color: "#0FD4A8" }}>
                      {h.startsWith("#") ? h : "#" + h}
                    </span>
                  ))}
                </div>
              </OutputCard>

              <OutputCard label="SUGGERIMENTO GRAFICA" copyKey="graphic" copied={copied} onCopy={() => copyText(result.graphic_suggestion, "graphic")}>
                <div style={{ fontSize: "12px", lineHeight: "1.7", color: "rgba(245,243,238,0.65)", fontStyle: "italic" }}>{result.graphic_suggestion}</div>
              </OutputCard>

              <button
                onClick={generate}
                style={{ background: "transparent", border: "1px solid rgba(15,212,168,0.2)", borderRadius: "6px", padding: "12px", color: "#0FD4A8", fontFamily: "var(--font-dm-mono), monospace", fontSize: "11px", letterSpacing: "2px", cursor: "pointer", transition: "all 0.2s" }}
              >
                ↻ RIGENERA VARIANTE
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        * { scrollbar-width: thin; scrollbar-color: rgba(15,212,168,0.2) transparent; }
        *::-webkit-scrollbar { width: 4px; }
        *::-webkit-scrollbar-track { background: transparent; }
        *::-webkit-scrollbar-thumb { background: rgba(15,212,168,0.2); border-radius: 2px; }
        textarea::placeholder { color: rgba(245,243,238,0.2); }
        textarea:focus { border-color: rgba(15,212,168,0.3) !important; }
      `}</style>
    </div>
  );
}

function Section({ label, children }) {
  return (
    <div>
      <div style={{ fontSize: "9px", color: "rgba(15,212,168,0.5)", letterSpacing: "3px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ display: "inline-block", width: "16px", height: "1px", background: "rgba(15,212,168,0.3)" }} />
        {label}
      </div>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children, style = {} }) {
  return (
    <button
      onClick={onClick}
      style={{ background: active ? "rgba(15,212,168,0.12)" : "transparent", border: active ? "1px solid rgba(15,212,168,0.4)" : "1px solid rgba(245,243,238,0.08)", borderRadius: "5px", padding: "8px 10px", color: active ? "#0FD4A8" : "rgba(245,243,238,0.4)", fontFamily: "var(--font-dm-mono), monospace", fontSize: "11px", cursor: "pointer", transition: "all 0.15s", textAlign: "center", ...style }}
    >
      {children}
    </button>
  );
}

function OutputCard({ label, children, copyKey, copied, onCopy }) {
  return (
    <div style={{ border: "1px solid rgba(15,212,168,0.12)", borderRadius: "8px", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", borderBottom: "1px solid rgba(15,212,168,0.08)", background: "rgba(15,212,168,0.03)" }}>
        <span style={{ fontSize: "9px", color: "rgba(15,212,168,0.5)", letterSpacing: "3px" }}>{label}</span>
        <button
          onClick={onCopy}
          style={{ background: copied === copyKey ? "rgba(15,212,168,0.15)" : "transparent", border: "1px solid rgba(15,212,168,0.15)", borderRadius: "4px", padding: "4px 10px", color: copied === copyKey ? "#0FD4A8" : "rgba(245,243,238,0.3)", fontFamily: "var(--font-dm-mono), monospace", fontSize: "9px", cursor: "pointer", letterSpacing: "1px", transition: "all 0.15s" }}
        >
          {copied === copyKey ? "✓ COPIATO" : "COPIA"}
        </button>
      </div>
      <div style={{ padding: "16px" }}>{children}</div>
    </div>
  );
}
