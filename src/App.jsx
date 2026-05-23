import { useState, useEffect, useRef } from "react";

const CARDS = [
  { id: 1, text: "You kept going even when you were exhausted. That takes real strength.", type: "normal" },
  { id: 2, text: "You care deeply about everything you do  that's what makes you extraordinary.", type: "normal" },
  { id: 3, text: "Every time you doubted yourself, you still kept trying. That's courage.", type: "normal" },
  { id: 4, text: "You handled things better than you realize. You're more capable than you think.", type: "normal" },
  { id: 5, text: "I love watching you learn, even when it's hard. Especially when it's hard.", type: "normal" },
  { id: 6, text: "You are not your grades. You are so much more than any number could ever measure.", type: "golden" },
  { id: 7, text: "The way you laugh when you're nervous is one of my favorite things about you.", type: "normal" },
  { id: 8, text: "You inspire me just by existing. Just by trying.", type: "golden" },
  { id: 9, text: "Even on your worst days, you are enough. More than enough.", type: "golden" },
  { id: 10, text: "One page at a time. One breath at a time. You've got this.", type: "normal" },
];

const AFFIRMATIONS = [
  "You are not your marks.",
  "This feeling will pass.",
  "I'm proud of you for trying.",
  "Breathe with me, love.",
  "You are safe right now.",
  "One breath at a time.",
  "You are enough, always.",
];

const BREATH_PHASES = [
  { phase: "inhale", label: "Breathe in...", duration: 4000 },
  { phase: "hold", label: "Hold...", duration: 4000 },
  { phase: "exhale", label: "Breathe out...", duration: 6000 },
];

const SLEEP_LINES = [
  "Close your eyes.",
  "You're allowed to rest now.",
  "You did enough today.",
  "Let go of tomorrow.",
  "You are safe.",
  "Sleep is healing.",
  "I'm so proud of you.",
  "Rest, love.",
  "Tomorrow is far away.",
  "Right now, just breathe.",
];

/* ── Rain Canvas ─────────────────────────────────────────────────── */
function RainCanvas({ opacity }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const dropsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      dropsRef.current = Array.from({ length: 130 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: 1.4 + Math.random() * 2.2,
        length: 10 + Math.random() * 16,
        alpha: 0.06 + Math.random() * 0.13,
        w: 0.3 + Math.random() * 0.4,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dropsRef.current.forEach((d) => {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.w, d.y + d.length);
        ctx.strokeStyle = `rgba(180,200,255,${d.alpha})`;
        ctx.lineWidth = d.w;
        ctx.stroke();
        d.y += d.speed;
        if (d.y > canvas.height + d.length) {
          d.y = -d.length;
          d.x = Math.random() * canvas.width;
        }
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", top: 0, left: 0,
        width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 1,
        opacity, transition: "opacity 3s ease",
      }}
    />
  );
}

/* ── Star Field ──────────────────────────────────────────────────── */
function StarField({ worries, onStarClick }) {
  const [staticStars] = useState(() =>
    Array.from({ length: 90 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 65,
      size: 0.4 + Math.random() * 1.4,
      delay: Math.random() * 6,
      dur: 3 + Math.random() * 5,
    }))
  );

  return (
    <>
      {/* Static background stars  decorative only */}
      <div style={{ position: "fixed", inset: 0, zIndex: 2, pointerEvents: "none" }}>
        {staticStars.map((s) => (
          <div
            key={s.id}
            style={{
              position: "absolute",
              left: `${s.x}%`, top: `${s.y}%`,
              width: `${s.size}px`, height: `${s.size}px`,
              borderRadius: "50%", background: "white",
              animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Worry stars  clickable layer above app shell */}
      <div style={{ position: "fixed", inset: 0, zIndex: 50, pointerEvents: "none" }}>
        {worries.map((w) => (
          <button
            key={w.id}
            onClick={() => onStarClick(w)}
            style={{
              position: "absolute",
              left: `${w.x}%`, top: `${w.y}%`,
              background: "none", border: "none", padding: "8px",
              fontSize: "16px", cursor: "pointer",
              pointerEvents: "all",
              color: "#c4b5fd",
              filter: "drop-shadow(0 0 8px rgba(196,181,253,1))",
              animation: "twinkle 3s ease-in-out infinite, starBirth 1.2s ease forwards",
              transform: "translate(-50%, -50%)",
              /* FIX: added transition so hover scale eases instead of snapping */
              transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), filter 0.4s ease",
              lineHeight: 1,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translate(-50%,-50%) scale(2)";
              e.currentTarget.style.filter = "drop-shadow(0 0 14px rgba(196,181,253,1))";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translate(-50%,-50%) scale(1)";
              e.currentTarget.style.filter = "drop-shadow(0 0 8px rgba(196,181,253,1))";
            }}
          >
            ✦
          </button>
        ))}
      </div>
    </>
  );
}

/* ── Floating Particles ──────────────────────────────────────────── */
function FloatingParticles() {
  const [particles] = useState(() =>
    Array.from({ length: 28 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 3,
      delay: Math.random() * 10,
      dur: 9 + Math.random() * 13,
      alpha: 0.08 + Math.random() * 0.22,
    }))
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2, pointerEvents: "none" }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`, top: `${p.y}%`,
            width: `${p.size}px`, height: `${p.size}px`,
            borderRadius: "50%",
            background: "rgba(196,181,253,0.7)",
            boxShadow: "0 0 6px rgba(196,181,253,0.4)",
            /* FIX: floatP animation fixed (was missing space between translate functions) */
            animation: `floatP ${p.dur}s ${p.delay}s ease-in-out infinite`,
            opacity: p.alpha,
          }}
        />
      ))}
    </div>
  );
}

/* ── Moon ────────────────────────────────────────────────────────── */
function Moon({ dim }) {
  return (
    <div
      style={{
        position: "fixed", top: "7%", right: "9%",
        width: "72px", height: "72px", borderRadius: "50%",
        background: "radial-gradient(circle at 38% 35%, #faf5ff 0%, #ddd5f5 40%, #c4b5fd 100%)",
        boxShadow: "0 0 35px rgba(196,181,253,0.45), 0 0 70px rgba(139,124,247,0.18)",
        animation: "moonDrift 7s ease-in-out infinite",
        zIndex: 3, opacity: dim ? 0.45 : 0.88,
        transition: "opacity 3s ease",
      }}
    />
  );
}

/* ── Cloud ───────────────────────────────────────────────────────── */
function Cloud({ top, delay, duration, opacity }) {
  return (
    <div
      style={{
        position: "fixed", top, left: "-220px",
        width: "220px", height: "70px",
        zIndex: 2, pointerEvents: "none",
        animation: `cloudDrift ${duration} ${delay} linear infinite`,
        opacity,
      }}
    >
      {[
        { w: 90, h: 45, x: 60, y: 20 },
        { w: 65, h: 32, x: 20, y: 33 },
        { w: 75, h: 38, x: 110, y: 27 },
        { w: 110, h: 55, x: 50, y: 10 },
      ].map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            /* FIX: was bare numbers  added "px" units */
            left: `${c.x}px`, top: `${c.y}px`,
            width: c.w, height: c.h,
            borderRadius: "50%",
            background: "rgba(139,124,247,0.12)",
            filter: "blur(9px)",
          }}
        />
      ))}
    </div>
  );
}

/* ── Screen Wrapper  fades in whenever `mode` changes ───────────── */
function ScreenFade({ children, modeKey }) {
  return (
    <div
      key={modeKey}
      style={{
        animation: "screenEnter 0.7s cubic-bezier(0.22,1,0.36,1) both",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </div>
  );
}

/* ── Landing Screen ──────────────────────────────────────────────── */
function LandingScreen({ onNavigate }) {
  return (
    <div style={{ textAlign: "center", maxWidth: "520px", width: "100%" }}>
      <div style={{ fontSize: "52px", marginBottom: "20px", animation: "moonDrift 6s ease-in-out infinite" }}>
        🌙
      </div>
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(26px,5.5vw,40px)", fontWeight: 300,
          color: "#faf5ff", lineHeight: 1.35, marginBottom: "14px",
          letterSpacing: "-0.3px",
          animation: "fadeUp 1s 0.1s both ease",
        }}
      >
        Hey love, you've done<br />enough for today.
      </h1>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "17px", fontStyle: "italic",
          color: "rgba(196,181,253,0.75)", marginBottom: "44px", lineHeight: 1.65,
          animation: "fadeUp 1s 0.25s both ease",
        }}
      >
        This is your safe space. Someone is here with you.
        <br />You don't have to carry everything alone.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "28px" }}>
        {[
          { icon: "🐳", label: "I need to breathe", sub: "Calm your anxious mind", mode: "calm" },
          { icon: "✨", label: "Release a worry", sub: "Let the night hold it", mode: "worries" },
          { icon: "🫶", label: "I am feeling low", sub: "Its fine to feel low sometimes.", mode: "cards" },
          { icon: "💤", label: "I can't sleep", sub: "Rest with me", mode: "sleep" },
        ].map((item, i) => (
          <div key={item.mode} style={{ animation: `fadeUp 0.8s ${0.35 + i * 0.1}s both ease` }}>
            <NavCard item={item} onNavigate={onNavigate} />
          </div>
        ))}
      </div>

      <p style={{
        fontSize: "11px", color: "rgba(196,181,253,0.3)", fontStyle: "italic", letterSpacing: "0.4px",
        animation: "fadeUp 1s 0.75s both ease",
      }}>
        made with love, just for my cutie &lt;3 ✦
      </p>
    </div>
  );
}

function NavCard({ item, onNavigate }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={() => onNavigate(item.mode)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        width: "100%",
        background: hovered ? "rgba(139,124,247,0.13)" : "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        border: `1px solid rgba(139,124,247,${hovered ? "0.4" : "0.16"})`,
        borderRadius: "20px", padding: "20px 16px",
        cursor: "pointer", color: "#e2d9f3", textAlign: "left",
        transition: "all 0.45s cubic-bezier(0.22,1,0.36,1)",
        transform: pressed
          ? "translateY(1px) scale(0.97)"
          : hovered
            ? "translateY(-4px) scale(1.02)"
            : "translateY(0) scale(1)",
        boxShadow: hovered ? "0 12px 40px rgba(139,124,247,0.15)" : "none",
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      <div style={{
        fontSize: "26px", marginBottom: "10px",
        transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        display: "inline-block",
        transform: hovered ? "scale(1.2) rotate(-5deg)" : "scale(1) rotate(0deg)",
      }}>{item.icon}</div>
      <div style={{ fontSize: "13px", fontWeight: 600, marginBottom: "4px", color: "#e2d9f3" }}>{item.label}</div>
      <div style={{ fontSize: "11px", color: "rgba(196,181,253,0.55)" }}>{item.sub}</div>
    </button>
  );
}

/* ── Calm Screen ─────────────────────────────────────────────────── */
function CalmScreen({ breathPhase, affirmation, affirmKey }) {
  const [holding, setHolding] = useState(false);
  const [ripples, setRipples] = useState([]);

  const addRipple = () => {
    const id = Date.now();
    setRipples((r) => [...r, id]);
    setTimeout(() => setRipples((r) => r.filter((x) => x !== id)), 1400);
  };

  const orbAnim = {
    inhale: "breathIn 4s ease-in-out forwards",
    hold: "breathHold 4s ease-in-out forwards",
    exhale: "breathOut 6s ease-in-out forwards",
  };

  const phaseLabel = {
    inhale: "Breathe in...",
    hold: "Hold...",
    exhale: "Breathe out...",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "44px" }}>
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* Ripple burst on press */}
        {ripples.map((id) => (
          <div
            key={id}
            style={{
              position: "absolute",
              width: "162px", height: "162px", borderRadius: "50%",
              border: "2px solid rgba(196,181,253,0.6)",
              animation: "rippleOut 1.4s ease-out forwards",
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Pulse rings */}
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: `${190 + i * 58}px`, height: `${190 + i * 58}px`,
              borderRadius: "50%",
              border: `1px solid rgba(139,124,247,${0.14 - i * 0.035})`,
              animation: `pulse ${3 + i}s ${i * 0.5}s ease-in-out infinite`,
            }}
          />
        ))}

        {/* Breath orb */}
        <div
          onMouseDown={() => { setHolding(true); addRipple(); }}
          onMouseUp={() => setHolding(false)}
          onTouchStart={() => { setHolding(true); addRipple(); }}
          onTouchEnd={() => setHolding(false)}
          style={{
            width: "162px", height: "162px", borderRadius: "50%",
            background: holding
              ? "radial-gradient(circle at 40% 38%, rgba(250,245,255,0.95), rgba(139,124,247,0.7), rgba(88,28,135,0.5))"
              : "radial-gradient(circle at 40% 38%, rgba(196,181,253,0.9), rgba(139,124,247,0.6), rgba(88,28,135,0.4))",
            boxShadow: holding
              ? "0 0 100px rgba(139,124,247,0.7)"
              : "0 0 60px rgba(139,124,247,0.45)",
            cursor: "pointer",
            animation: orbAnim[breathPhase],
            display: "flex", alignItems: "center", justifyContent: "center",
            userSelect: "none", position: "relative", zIndex: 1,
            transition: "background 0.6s ease, box-shadow 0.6s ease",
          }}
        >
          <div
            style={{
              width: "75px", height: "75px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,255,255,0.28), transparent)",
              transition: "transform 0.4s ease",
              transform: holding ? "scale(1.15)" : "scale(1)",
            }}
          />
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <p
          key={breathPhase}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "30px", color: "#c4b5fd",
            marginBottom: "10px", fontStyle: "italic",
            animation: "fadeUp 0.5s ease both",
          }}
        >
          {phaseLabel[breathPhase]}
        </p>
        <p
          key={affirmKey}
          style={{
            fontSize: "13px", color: "rgba(196,181,253,0.58)",
            fontStyle: "italic", letterSpacing: "0.4px",
            animation: "affirmFade 5s ease-in-out",
            minHeight: "20px",
          }}
        >
          {affirmation}
        </p>
      </div>

      <p style={{ fontSize: "10px", color: "rgba(196,181,253,0.28)", letterSpacing: "1.1px", textTransform: "uppercase" }}>
        Hold the orb when overwhelmed
      </p>
    </div>
  );
}

/* ── Worries Screen ──────────────────────────────────────────────── */
function WorriesScreen({ worryText, setWorryText, onSubmit, worryCount }) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [releasing, setReleasing] = useState(false);
  const [particles, setParticles] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const textareaRef = useRef(null);

  const handleRelease = () => {
    if (!worryText.trim() || releasing) return;

    const rect = textareaRef.current?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    const newParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      cx, cy,
      startX: rect ? rect.left + Math.random() * rect.width : cx,
      startY: rect ? rect.top + Math.random() * rect.height : cy,
      endX: window.innerWidth * (0.1 + Math.random() * 0.8),
      endY: window.innerHeight * (0.02 + Math.random() * 0.35),
      size: 3 + Math.random() * 5,
      delay: Math.random() * 400,
      hue: 240 + Math.random() * 60,
    }));

    setReleasing(true);
    setParticles(newParticles);

    setTimeout(() => setShowConfirm(true), 900);
    setTimeout(() => {
      onSubmit();
      setParticles([]);
      setReleasing(false);
      setShowConfirm(false);
    }, 1800);
  };

  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      {/* Particle burst overlay */}
      {particles.length > 0 && (
        <div style={{ position: "fixed", inset: 0, zIndex: 80, pointerEvents: "none" }}>
          {particles.map((p) => (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left: p.startX,
                top: p.startY,
                width: `${p.size}px`,
                height: `${p.size}px`,
                borderRadius: "50%",
                background: `hsla(${p.hue}, 80%, 75%, 0.9)`,
                boxShadow: `0 0 ${p.size * 2}px hsla(${p.hue}, 80%, 75%, 0.6)`,
                animation: `particleRise 1.6s ${p.delay}ms cubic-bezier(0.2,0.8,0.4,1) forwards`,
                "--dx": `${p.endX - p.startX}px`,
                "--dy": `${p.endY - p.startY}px`,
              }}
            />
          ))}
          {showConfirm && (
            <div style={{
              position: "absolute",
              top: "40%", left: "50%",
              transform: "translate(-50%,-50%)",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "28px", fontStyle: "italic",
              color: "#c4b5fd",
              filter: "drop-shadow(0 0 20px rgba(139,124,247,0.8))",
              animation: "fadeUp 0.5s ease",
              whiteSpace: "nowrap",
            }}>
              ✦ Released into the sky ✦
            </div>
          )}
        </div>
      )}

      <div style={{ maxWidth: "480px", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ fontSize: "42px", marginBottom: "14px", animation: "moonDrift 6s ease-in-out infinite" }}>✨</div>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "28px", fontWeight: 300, color: "#faf5ff", marginBottom: "8px",
              animation: "fadeUp 0.8s 0.1s both ease",
            }}
          >
            Tell the night what's hurting you.
          </h2>
          <p style={{ fontSize: "12px", color: "rgba(196,181,253,0.45)", fontStyle: "italic", animation: "fadeUp 0.8s 0.2s both ease" }}>
            It will carry your worries away and turn them into stars.
          </p>
        </div>

        <div style={{ animation: "fadeUp 0.8s 0.3s both ease" }}>
          <textarea
            ref={textareaRef}
            value={worryText}
            onChange={(e) => setWorryText(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleRelease(); }}
            placeholder="I'm scared I'll fail..."
            rows={4}
            style={{
              width: "100%", boxSizing: "border-box",
              background: releasing ? "rgba(139,124,247,0.06)" : "rgba(255,255,255,0.04)",
              border: `1px solid rgba(139,124,247,${focused ? "0.5" : "0.2"})`,
              borderRadius: "16px", color: releasing ? "rgba(196,181,253,0.2)" : "#e2d9f3",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "18px", padding: "16px", resize: "none", outline: "none",
              transition: "all 0.6s ease",
              boxShadow: releasing
                ? "0 0 40px rgba(139,124,247,0.25)"
                : focused
                  ? "0 0 24px rgba(139,124,247,0.15), inset 0 0 20px rgba(139,124,247,0.04)"
                  : "none",
            }}
          />
        </div>

        <button
          onClick={handleRelease}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          disabled={releasing}
          style={{
            width: "100%", padding: "15px",
            marginTop: "12px", borderRadius: "16px", border: "none",
            background: releasing
              ? "linear-gradient(135deg, rgba(139,124,247,0.15), rgba(88,28,135,0.2))"
              : "linear-gradient(135deg, rgba(139,124,247,0.28), rgba(88,28,135,0.38))",
            color: releasing ? "rgba(226,217,243,0.4)" : "#e2d9f3",
            fontFamily: "'Nunito', sans-serif",
            fontSize: "14px", fontWeight: 600,
            cursor: releasing ? "default" : "pointer",
            letterSpacing: "0.4px", backdropFilter: "blur(12px)",
            boxShadow: releasing ? "none" : hovered ? "0 0 50px rgba(139,124,247,0.38)" : "0 0 28px rgba(139,124,247,0.18)",
            transition: "all 0.45s cubic-bezier(0.22,1,0.36,1)",
            transform: hovered && !releasing ? "translateY(-2px) scale(1.01)" : "translateY(0) scale(1)",
            animation: "fadeUp 0.8s 0.4s both ease",
          }}
        >
          Release into the sky ✦
        </button>

        {worryCount > 0 && (
          <p
            style={{
              textAlign: "center", marginTop: "18px",
              fontSize: "12px", color: "rgba(196,181,253,0.38)", fontStyle: "italic",
              animation: "fadeUp 0.5s ease",
            }}
          >
            {worryCount} {worryCount === 1 ? "worry" : "worries"} released into the stars.
            <br />Click any glowing ✦ in the sky to revisit it.
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Cards Screen ────────────────────────────────────────────────── */
function CardsScreen() {
  const [idx, setIdx] = useState(0);
  const [dragStart, setDragStart] = useState(null);
  const [delta, setDelta] = useState(0);
  const [animOut, setAnimOut] = useState(null); // "left" | "right" | null
  const [touchStart, setTouchStart] = useState(null);

  const card = CARDS[idx];
  const isGolden = card?.type === "golden";

  const go = (dir) => {
    if (animOut) return;
    setAnimOut(dir > 0 ? "left" : "right");
    setTimeout(() => {
      setIdx((i) => (i + dir + CARDS.length) % CARDS.length);
      setAnimOut(null);
      setDelta(0);
    }, 320);
  };

  const cardTransform = animOut
    ? `translateX(${animOut === "left" ? "-110%" : "110%"}) rotate(${animOut === "left" ? "-8deg" : "8deg"})`
    : `translateX(${delta}px) rotate(${delta * 0.04}deg)`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "28px", maxWidth: "420px", width: "100%" }}>
      <div style={{ textAlign: "center", animation: "fadeUp 0.7s 0.05s both ease" }}>
        <div style={{ fontSize: "34px", marginBottom: "10px" }}>🫶</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 300, color: "#faf5ff", marginBottom: "4px" }}>
          Why I believe in you
        </h2>
        <p style={{ fontSize: "11px", color: "rgba(196,181,253,0.38)", fontStyle: "italic" }}>
          {idx + 1} of {CARDS.length}
        </p>
      </div>

      <div
        onMouseDown={(e) => setDragStart(e.clientX)}
        onMouseMove={(e) => { if (dragStart !== null) setDelta(e.clientX - dragStart); }}
        onMouseUp={() => { if (Math.abs(delta) > 75) go(delta > 0 ? -1 : 1); setDragStart(null); setDelta(0); }}
        onMouseLeave={() => { setDragStart(null); setDelta(0); }}
        onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
        onTouchMove={(e) => { if (touchStart !== null) setDelta(e.touches[0].clientX - touchStart); }}
        onTouchEnd={() => { if (Math.abs(delta) > 60) go(delta > 0 ? -1 : 1); setTouchStart(null); setDelta(0); }}
        style={{
          width: "100%", minHeight: "210px",
          borderRadius: "24px", padding: "34px 30px",
          background: isGolden
            ? "linear-gradient(135deg, rgba(251,191,36,0.1), rgba(245,158,11,0.07), rgba(139,124,247,0.09))"
            : "rgba(255,255,255,0.04)",
          backdropFilter: "blur(22px)",
          border: isGolden
            ? "1px solid rgba(251,191,36,0.28)"
            : "1px solid rgba(255,255,255,0.07)",
          boxShadow: isGolden ? "0 0 40px rgba(251,191,36,0.08)" : "inset 0 1px 0 rgba(255,255,255,0.05)",
          transform: cardTransform,
          opacity: animOut ? 0 : 1,
          transition: animOut
            ? "transform 0.32s cubic-bezier(0.4,0,0.6,1), opacity 0.32s ease"
            : delta !== 0
              ? "none"
              : "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
          cursor: "grab", userSelect: "none",
          position: "relative",
          boxSizing: "border-box",
          animation: animOut ? "none" : "cardEnter 0.55s cubic-bezier(0.22,1,0.36,1) both",
        }}
      >
        {isGolden && (
          <div style={{
            position: "absolute", top: "16px", right: "18px", fontSize: "15px",
            color: "rgba(251,191,36,0.7)", filter: "drop-shadow(0 0 6px rgba(251,191,36,0.5))",
            animation: "twinkle 3s ease-in-out infinite",
          }}>
            ✦
          </div>
        )}
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "21px", lineHeight: 1.65,
            color: isGolden ? "#fef3c7" : "#e2d9f3",
            fontStyle: "italic", fontWeight: 300, margin: 0,
          }}
        >
          "{card?.text}"
        </p>
      </div>

      <div style={{ display: "flex", gap: "12px", alignItems: "center", animation: "fadeUp 0.7s 0.3s both ease" }}>
        <IconBtn onClick={() => go(-1)}>←</IconBtn>
        <p style={{ fontSize: "11px", color: "rgba(196,181,253,0.35)", fontStyle: "italic", margin: 0 }}>swipe or tap to explore</p>
        <IconBtn onClick={() => go(1)}>→</IconBtn>
      </div>

      <div style={{ display: "flex", gap: "6px", animation: "fadeUp 0.7s 0.4s both ease" }}>
        {CARDS.map((c, i) => (
          <div
            key={i}
            onClick={() => { if (!animOut) { setAnimOut(i > idx ? "left" : "right"); setTimeout(() => { setIdx(i); setAnimOut(null); }, 320); } }}
            style={{
              width: i === idx ? "20px" : "6px", height: "6px",
              borderRadius: "3px", cursor: "pointer",
              background: i === idx
                ? (c.type === "golden" ? "rgba(251,191,36,0.7)" : "rgba(139,124,247,0.7)")
                : "rgba(139,124,247,0.18)",
              transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function IconBtn({ onClick, children }) {
  const [hov, setHov] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        background: hov ? "rgba(139,124,247,0.2)" : "rgba(139,124,247,0.1)",
        border: "1px solid rgba(139,124,247,0.2)",
        borderRadius: "50%", width: "38px", height: "38px",
        color: "#c4b5fd", cursor: "pointer", fontSize: "15px",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
        transform: pressed ? "scale(0.88)" : hov ? "scale(1.12)" : "scale(1)",
        boxShadow: hov ? "0 0 18px rgba(139,124,247,0.25)" : "none",
      }}
    >
      {children}
    </button>
  );
}

/* ── Sleep Screen ────────────────────────────────────────────────── */
function SleepScreen() {
  const [lineIdx, setLineIdx] = useState(0);

  const [ceilStars] = useState(() =>
    Array.from({ length: 45 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 85,
      size: 0.8 + Math.random() * 2, delay: Math.random() * 5, dur: 4 + Math.random() * 4,
    }))
  );

  useEffect(() => {
    const t = setInterval(() => setLineIdx((i) => (i + 1) % SLEEP_LINES.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ maxWidth: "420px", width: "100%", textAlign: "center" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 4 }}>
        {ceilStars.map((s) => (
          <div
            key={s.id}
            style={{
              position: "absolute", left: `${s.x}%`, top: `${s.y}%`,
              width: `${s.size}px`, height: `${s.size}px`,
              borderRadius: "50%", background: "rgba(196,181,253,0.85)",
              boxShadow: `0 0 ${s.size * 2}px rgba(196,181,253,0.5)`,
              animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <div
        style={{
          width: "96px", height: "96px", borderRadius: "50%",
          background: "radial-gradient(circle at 37% 35%, rgba(250,245,255,0.88), rgba(196,181,253,0.55))",
          boxShadow: "0 0 55px rgba(196,181,253,0.28)",
          margin: "0 auto 38px",
          animation: "sleepFloat 8s ease-in-out infinite",
        }}
      />

      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "34px", fontWeight: 300,
          color: "#faf5ff", marginBottom: "18px", fontStyle: "italic",
          animation: "fadeUp 1.2s 0.2s both ease",
        }}
      >
        Rest now, love.
      </h2>

      <p
        key={lineIdx}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "22px", color: "rgba(196,181,253,0.75)",
          fontStyle: "italic", marginBottom: "48px",
          animation: "affirmFade 4s ease-in-out",
          minHeight: "36px",
        }}
      >
        {SLEEP_LINES[lineIdx]}
      </p>

      <div
        style={{
          width: "76px", height: "76px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,124,247,0.35), rgba(88,28,135,0.18))",
          margin: "0 auto 14px",
          boxShadow: "0 0 28px rgba(139,124,247,0.28)",
          animation: "breathIn 5s ease-in-out alternate infinite",
        }}
      />
      <p style={{ fontSize: "11px", color: "rgba(196,181,253,0.32)", fontStyle: "italic" }}>
        breathe with this orb  in and out
      </p>

      <p style={{ marginTop: "36px", fontSize: "10px", color: "rgba(196,181,253,0.2)", letterSpacing: "1.2px", textTransform: "uppercase" }}>
        You are safe · You can rest · ✦
      </p>
    </div>
  );
}

/* ── Main App ────────────────────────────────────────────────────── */
export default function Nightlight() {
  const [mode, setMode] = useState("landing");
  const [worries, setWorries] = useState([]);
  const [worryText, setWorryText] = useState("");
  const [breathPhase, setBreathPhase] = useState("inhale");
  const [affirmIdx, setAffirmIdx] = useState(0);
  const [showStar, setShowStar] = useState(null);
  const breathTimer = useRef(null);

  const navigate = (newMode) => {
    if (newMode === mode) return;
    setMode(newMode);
  };

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Nunito:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch { /* ignore */ } };
  }, []);

  useEffect(() => {
    if (mode !== "calm") return;
    let pi = 0;
    const tick = () => {
      const p = BREATH_PHASES[pi];
      setBreathPhase(p.phase);
      breathTimer.current = setTimeout(() => {
        pi = (pi + 1) % BREATH_PHASES.length;
        tick();
      }, p.duration);
    };
    tick();
    return () => clearTimeout(breathTimer.current);
  }, [mode]);

  useEffect(() => {
    if (mode !== "calm") return;
    const t = setInterval(() => setAffirmIdx((i) => (i + 1) % AFFIRMATIONS.length), 5000);
    return () => clearInterval(t);
  }, [mode]);

  const submitWorry = () => {
    if (!worryText.trim()) return;
    setWorries((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: worryText.trim(),
        x: 4 + Math.random() * 88,
        y: 2 + Math.random() * 48,
      },
    ]);
    setWorryText("");
  };

  const isSleep = mode === "sleep";

  const NAV = [
    { id: "landing", label: "🌙 Home" },
    { id: "calm", label: "🫁 Breathe" },
    { id: "worries", label: "✨ Release" },
    { id: "cards", label: "🫶 Cards" },
    { id: "sleep", label: "💤 Sleep" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: isSleep
          ? "linear-gradient(155deg,#020408 0%,#050815 55%,#06091a 100%)"
          : "linear-gradient(160deg,#060a1a 0%,#0c1030 22%,#18103c 52%,#0d0f2a 80%,#060c22 100%)",
        fontFamily: "'Nunito', sans-serif",
        position: "relative",
        overflow: "hidden",
        color: "#e2d9f3",
        transition: "background 3s ease",
      }}
    >
      <style>{`
        @keyframes twinkle{0%,100%{opacity:.18;transform:scale(1)}50%{opacity:.92;transform:scale(1.3)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes screenEnter{from{opacity:0;transform:translateY(16px) scale(0.985)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes cardEnter{from{opacity:0;transform:translateY(30px) scale(0.94)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes breathIn{0%{transform:scale(.8);box-shadow:0 0 28px rgba(139,124,247,.3)}100%{transform:scale(1.38);box-shadow:0 0 90px rgba(139,124,247,.65)}}
        @keyframes breathHold{0%,100%{transform:scale(1.38);box-shadow:0 0 90px rgba(139,124,247,.65)}}
        @keyframes breathOut{0%{transform:scale(1.38);box-shadow:0 0 90px rgba(139,124,247,.65)}100%{transform:scale(.8);box-shadow:0 0 28px rgba(139,124,247,.3)}}
        @keyframes pulse{0%,100%{opacity:.15;transform:scale(1)}50%{opacity:.42;transform:scale(1.04)}}
        @keyframes moonDrift{0%,100%{transform:translateY(0)}50%{transform:translateY(-11px)}}
        @keyframes cloudDrift{0%{transform:translateX(-220px)}100%{transform:translateX(calc(100vw + 220px))}}
        @keyframes affirmFade{0%,100%{opacity:0;transform:translateY(7px)}15%,85%{opacity:1;transform:translateY(0)}}
        @keyframes sleepFloat{0%,100%{transform:translateY(0);opacity:.65}50%{transform:translateY(-18px);opacity:1}}
        /* FIX: was translateY(0)translateX(0)  missing space broke the animation */
        @keyframes floatP{0%,100%{transform:translateY(0) translateX(0)}33%{transform:translateY(-22px) translateX(10px)}66%{transform:translateY(-10px) translateX(-6px)}}
        @keyframes starBirth{0%{opacity:0;transform:translate(-50%,-50%) scale(0)}60%{opacity:1;transform:translate(-50%,-50%) scale(2)}100%{opacity:.85;transform:translate(-50%,-50%) scale(1)}}
        @keyframes particleRise{0%{opacity:1;transform:translate(0,0) scale(1)}70%{opacity:0.9}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(0.2)}}
        @keyframes rippleOut{0%{transform:scale(1);opacity:0.7}100%{transform:scale(3.2);opacity:0}}
        @keyframes navPop{0%{transform:scale(0.85);opacity:0}100%{transform:scale(1);opacity:1}}
        ::-webkit-scrollbar{display:none}
        *{-webkit-tap-highlight-color:transparent;box-sizing:border-box}
        textarea::placeholder{color:rgba(196,181,253,0.38);font-style:italic}
        textarea{line-height:1.6}
      `}</style>

      <RainCanvas opacity={isSleep ? 0.22 : 0.52} />
      <StarField worries={worries} onStarClick={setShowStar} />
      <FloatingParticles />
      <Moon dim={isSleep} />
      <Cloud top="16%" delay="0s" duration="66s" opacity={isSleep ? 0.12 : 0.32} />
      <Cloud top="30%" delay="28s" duration="84s" opacity={isSleep ? 0.08 : 0.18} />

      <div style={{ position: "relative", zIndex: 10, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {/* Nav */}
        <nav style={{ display: "flex", justifyContent: "center", gap: "8px", padding: "18px 16px", flexWrap: "wrap" }}>
          {NAV.map((item, i) => (
            <NavButton
              key={item.id}
              item={item}
              active={mode === item.id}
              delay={`${i * 0.06}s`}
              onClick={() => navigate(item.id)}
            />
          ))}
        </nav>

        <div style={{ flex: 1, padding: "0 20px 44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ScreenFade modeKey={mode}>
            {mode === "landing" && <LandingScreen onNavigate={navigate} />}
            {mode === "calm" && (
              <CalmScreen
                breathPhase={breathPhase}
                affirmation={AFFIRMATIONS[affirmIdx]}
                affirmKey={affirmIdx}
              />
            )}
            {mode === "worries" && (
              <WorriesScreen
                worryText={worryText}
                setWorryText={setWorryText}
                onSubmit={submitWorry}
                worryCount={worries.length}
              />
            )}
            {mode === "cards" && <CardsScreen />}
            {mode === "sleep" && <SleepScreen />}
          </ScreenFade>
        </div>
      </div>

      {/* Worry star modal */}
      {showStar && (
        <div
          onClick={() => setShowStar(null)}
          style={{
            position: "fixed", inset: 0, zIndex: 100,
            background: "rgba(0,0,0,0.78)",
            backdropFilter: "blur(10px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "screenEnter 0.4s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div
            style={{
              maxWidth: "340px", width: "90%",
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(22px)",
              border: "1px solid rgba(139,124,247,0.3)",
              borderRadius: "26px", padding: "40px 30px",
              textAlign: "center",
              animation: "cardEnter 0.5s cubic-bezier(0.22,1,0.36,1)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: "30px", marginBottom: "18px", filter: "drop-shadow(0 0 8px rgba(196,181,253,.75))", color: "#c4b5fd", animation: "twinkle 3s ease-in-out infinite" }}>✦</div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "19px", fontStyle: "italic",
                color: "#c4b5fd", lineHeight: 1.65, marginBottom: "20px",
              }}
            >
              "{showStar.text}"
            </p>
            <p style={{ fontSize: "12px", color: "rgba(196,181,253,0.45)", fontStyle: "italic", marginBottom: "24px" }}>
              You survived this moment too. ✦
            </p>
            <button
              onClick={() => setShowStar(null)}
              style={{
                background: "rgba(139,124,247,0.15)",
                border: "1px solid rgba(139,124,247,0.3)",
                borderRadius: "12px",
                color: "rgba(196,181,253,0.7)",
                fontSize: "11px", letterSpacing: "0.8px",
                padding: "8px 20px", cursor: "pointer",
                fontFamily: "'Nunito', sans-serif",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,124,247,0.28)"; e.currentTarget.style.color = "#c4b5fd"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(139,124,247,0.15)"; e.currentTarget.style.color = "rgba(196,181,253,0.7)"; }}
            >
              close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Nav Button ──────────────────────────────────────────────────── */
function NavButton({ item, active, delay, onClick }) {
  const [hov, setHov] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        background: active
          ? "rgba(139,124,247,0.2)"
          : hov
            ? "rgba(139,124,247,0.1)"
            : "rgba(255,255,255,0.04)",
        border: `1px solid rgba(139,124,247,${active ? "0.45" : hov ? "0.28" : "0.14"})`,
        color: active ? "#c4b5fd" : hov ? "rgba(226,217,243,0.85)" : "rgba(226,217,243,0.58)",
        padding: "7px 14px", borderRadius: "20px",
        cursor: "pointer", fontFamily: "'Nunito', sans-serif",
        fontSize: "12px", letterSpacing: "0.3px",
        transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
        transform: pressed ? "scale(0.92)" : hov ? "translateY(-2px) scale(1.04)" : "translateY(0) scale(1)",
        boxShadow: active ? "0 0 18px rgba(139,124,247,0.2)" : hov ? "0 4px 16px rgba(139,124,247,0.1)" : "none",
        backdropFilter: "blur(12px)",
        animation: `navPop 0.5s ${delay} both ease`,
      }}
    >
      {item.label}
    </button>
  );
}