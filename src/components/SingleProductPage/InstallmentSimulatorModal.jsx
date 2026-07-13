import { useState, useEffect } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const ANNUAL_RATE = 0.15; // 15 % APR simulada

const INSTALLMENT_OPTIONS = [3, 6, 12, 18, 24, 36];

/**
 * Calcula la cuota mensual usando la fórmula de amortización francesa.
 *  sinIntereses → simple division
 *  conIntereses → French amortisation at ANNUAL_RATE
 */
function calcMonthlyPayment(principal, months, withInterest) {
  if (!principal || principal <= 0) return 0;
  if (!withInterest) return principal / months;

  const r = ANNUAL_RATE / 12; // tasa mensual
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

/** Animated SVG Credit Card */
function CreditCardVisual({ currencyIcon, price, months, monthly, withInterest }) {
  return (
    <div className="sim-card-wrapper">
      <div className="sim-card">
        {/* Chip */}
        <div className="sim-chip">
          <div className="sim-chip-inner" />
        </div>

        {/* Contactless icon */}
        <svg className="sim-nfc" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" fill="rgba(255,255,255,.4)"/>
          <path d="M8.1 16.9c-.3-.3-.3-.8 0-1.1 2.1-2.1 2.1-5.5 0-7.6-.3-.3-.3-.8 0-1.1s.8-.3 1.1 0c2.7 2.7 2.7 7 0 9.7-.2.3-.8.4-1.1.1z" fill="rgba(255,255,255,.6)"/>
          <path d="M11.1 13.9c-.3-.3-.3-.8 0-1.1.5-.5.5-1.3 0-1.8-.3-.3-.3-.8 0-1.1s.8-.3 1.1 0c1.1 1.1 1.1 2.9 0 4-.3.3-.8.3-1.1 0z" fill="rgba(255,255,255,.8)"/>
        </svg>

        {/* Network logo */}
        <div className="sim-network">
          <div className="sim-circle sim-circle-left" />
          <div className="sim-circle sim-circle-right" />
        </div>

        {/* Price display */}
        <div className="sim-price-block">
          <span className="sim-label">Precio del producto</span>
          <span className="sim-amount">{currencyIcon}{parseFloat(price).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        {/* Monthly installment highlight */}
        <div className="sim-installment-display">
          <span className="sim-inst-count">{months}x</span>
          <span className="sim-inst-value">{currencyIcon}{parseFloat(monthly).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          {withInterest && <span className="sim-interest-badge">c/interés</span>}
          {!withInterest && <span className="sim-no-interest-badge">sin interés</span>}
        </div>
      </div>
    </div>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────

export default function InstallmentSimulatorModal({ onClose, price, currencyIcon }) {
  const [months, setMonths] = useState(6);
  const [withInterest, setWithInterest] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  const basePrice = parseFloat(price) || 0;
  const monthly = calcMonthlyPayment(basePrice, months, withInterest);
  const total = monthly * months;
  const interestTotal = withInterest ? total - basePrice : 0;

  useEffect(() => {
    // trigger entrance animation
    requestAnimationFrame(() => setAnimateIn(true));
    // lock body scroll
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleClose = () => {
    setAnimateIn(false);
    setTimeout(onClose, 280);
  };

  // close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      {/* ── Styles ── */}
      <style>{`
        /* ─── Overlay ─── */
        .sim-overlay {
          position: fixed; inset: 0; z-index: 9999;
          display: flex; align-items: center; justify-content: center;
          padding: 16px;
          background: rgba(0,0,0,0.55);
          backdrop-filter: blur(6px);
          opacity: 0; transition: opacity .28s ease;
        }
        .sim-overlay.sim-in { opacity: 1; }

        /* ─── Panel ─── */
        .sim-panel {
          position: relative;
          width: 100%; max-width: 480px;
          background: #0d1117;
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 24px;
          overflow: hidden;
          transform: translateY(40px) scale(.96);
          transition: transform .3s cubic-bezier(.22,1,.36,1), opacity .28s ease;
          opacity: 0;
          box-shadow: 0 32px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04);
        }
        .sim-overlay.sim-in .sim-panel {
          transform: translateY(0) scale(1);
          opacity: 1;
        }

        /* decorative gradient blobs */
        .sim-panel::before {
          content:''; position:absolute; inset:0; z-index:0;
          background: radial-gradient(ellipse 300px 200px at 80% -10%, rgba(34,197,94,.12) 0%, transparent 70%),
                      radial-gradient(ellipse 250px 180px at -10% 110%, rgba(59,130,246,.10) 0%, transparent 70%);
          pointer-events:none;
        }

        .sim-content { position: relative; z-index:1; padding: 28px 28px 32px; }

        /* ─── Header ─── */
        .sim-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 24px;
        }
        .sim-title-group { display:flex; align-items:center; gap:10px; }
        .sim-icon-wrap {
          width:38px; height:38px; border-radius:10px;
          background: linear-gradient(135deg,#22c55e,#16a34a);
          display:flex; align-items:center; justify-content:center;
          box-shadow: 0 4px 14px rgba(34,197,94,.35);
        }
        .sim-icon-wrap svg { width:20px; height:20px; fill:white; }
        .sim-title { font-size:17px; font-weight:700; color:#f0fdf4; letter-spacing:-.3px; }
        .sim-subtitle { font-size:11px; color:#6b7280; margin-top:1px; }
        .sim-close {
          border:none; background:rgba(255,255,255,.06); color:#9ca3af;
          width:32px; height:32px; border-radius:8px; cursor:pointer;
          display:flex; align-items:center; justify-content:center;
          transition: background .15s, color .15s;
          font-size:18px; line-height:1;
        }
        .sim-close:hover { background:rgba(239,68,68,.15); color:#ef4444; }

        /* ─── Credit Card ─── */
        .sim-card-wrapper { perspective: 1000px; margin-bottom: 24px; }
        .sim-card {
          position: relative;
          width: 100%; height: 170px; border-radius: 18px;
          background: linear-gradient(135deg, #1a2e1a 0%, #14532d 35%, #052e16 100%);
          border: 1px solid rgba(34,197,94,.2);
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.07);
          transition: transform .4s ease;
        }
        .sim-card:hover { transform: rotateY(-4deg) rotateX(2deg); }
        /* sheen */
        .sim-card::after {
          content:''; position:absolute; inset:0;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,.05) 50%, transparent 60%);
          pointer-events:none;
        }

        /* chip */
        .sim-chip {
          position:absolute; top:22px; left:24px;
          width:40px; height:30px; border-radius:6px;
          background: linear-gradient(135deg,#d4af37,#f5d060,#b8860b);
          border: 1px solid rgba(255,255,255,.3);
          display:flex; align-items:center; justify-content:center;
        }
        .sim-chip-inner {
          width:28px; height:20px; border-radius:3px;
          border: 1px solid rgba(0,0,0,.2);
          background: linear-gradient(135deg,#c9a227,#f5d060);
        }

        /* NFC */
        .sim-nfc { position:absolute; top:20px; right:20px; width:26px; height:26px; }

        /* Mastercard-style circles */
        .sim-network { position:absolute; bottom:18px; right:20px; display:flex; }
        .sim-circle {
          width:30px; height:30px; border-radius:50%;
          opacity:.85;
        }
        .sim-circle-left  { background:#ef4444; margin-right:-10px; }
        .sim-circle-right { background:#f97316; }

        /* price block */
        .sim-price-block {
          position:absolute; bottom: 50px; left: 24px;
          display:flex; flex-direction:column;
        }
        .sim-label  { font-size:9px; color:rgba(255,255,255,.45); text-transform:uppercase; letter-spacing:.8px; margin-bottom:2px; }
        .sim-amount { font-size:15px; font-weight:700; color:rgba(255,255,255,.9); font-family:monospace; }

        /* installment display */
        .sim-installment-display {
          position:absolute; bottom:14px; left:24px;
          display:flex; align-items:center; gap:8px;
        }
        .sim-inst-count {
          font-size:13px; font-weight:800; color:#4ade80;
          background:rgba(34,197,94,.12); padding:2px 8px; border-radius:20px;
          border:1px solid rgba(34,197,94,.25);
        }
        .sim-inst-value { font-size:14px; font-weight:700; color:#f0fdf4; font-family:monospace; }
        .sim-interest-badge {
          font-size:9px; font-weight:600; color:#fb923c;
          background:rgba(251,146,60,.12); padding:2px 6px; border-radius:20px;
          border:1px solid rgba(251,146,60,.25);
        }
        .sim-no-interest-badge {
          font-size:9px; font-weight:600; color:#4ade80;
          background:rgba(34,197,94,.12); padding:2px 6px; border-radius:20px;
          border:1px solid rgba(34,197,94,.25);
        }

        /* ─── Toggle ─── */
        .sim-toggle-row {
          display:flex; align-items:center; justify-content:space-between;
          background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.07);
          border-radius:14px; padding:12px 16px; margin-bottom:20px;
        }
        .sim-toggle-label { font-size:13px; color:#d1d5db; }
        .sim-toggle-sub   { font-size:11px; color:#6b7280; margin-top:2px; }
        .sim-toggle-btn {
          position:relative; width:44px; height:24px; border-radius:12px;
          border:none; cursor:pointer;
          background: #374151; transition: background .2s;
          flex-shrink:0;
        }
        .sim-toggle-btn.active { background: linear-gradient(90deg,#16a34a,#22c55e); box-shadow: 0 0 12px rgba(34,197,94,.35); }
        .sim-toggle-thumb {
          position:absolute; top:3px; left:3px;
          width:18px; height:18px; border-radius:50%; background:#fff;
          transition: transform .2s cubic-bezier(.22,1,.36,1);
          box-shadow: 0 1px 4px rgba(0,0,0,.3);
        }
        .sim-toggle-btn.active .sim-toggle-thumb { transform: translateX(20px); }

        /* ─── Month pills ─── */
        .sim-months-label { font-size:12px; color:#9ca3af; margin-bottom:10px; text-transform:uppercase; letter-spacing:.6px; }
        .sim-months-grid {
          display:grid; grid-template-columns: repeat(6,1fr); gap:8px;
          margin-bottom:24px;
        }
        .sim-month-pill {
          border:1px solid rgba(255,255,255,.1); border-radius:10px;
          background:rgba(255,255,255,.04); color:#9ca3af;
          font-size:13px; font-weight:600; cursor:pointer;
          padding:10px 0; text-align:center;
          transition: all .15s ease;
        }
        .sim-month-pill:hover { border-color:rgba(34,197,94,.4); color:#4ade80; background:rgba(34,197,94,.06); }
        .sim-month-pill.selected {
          border-color:#22c55e; color:#4ade80;
          background: linear-gradient(135deg,rgba(34,197,94,.15),rgba(22,163,74,.08));
          box-shadow: 0 0 12px rgba(34,197,94,.2);
        }

        /* ─── Result cards ─── */
        .sim-results { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:8px; }
        .sim-result-card {
          background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.07);
          border-radius:14px; padding:16px;
        }
        .sim-result-card.highlight {
          background: linear-gradient(135deg,rgba(34,197,94,.12),rgba(22,163,74,.06));
          border-color:rgba(34,197,94,.25);
        }
        .sim-result-label { font-size:11px; color:#6b7280; margin-bottom:6px; text-transform:uppercase; letter-spacing:.5px; }
        .sim-result-value { font-size:20px; font-weight:800; color:#f0fdf4; font-family:monospace; line-height:1; }
        .sim-result-sub   { font-size:10px; color:#9ca3af; margin-top:4px; }

        /* interest warning */
        .sim-interest-note {
          font-size:11px; color:#fb923c; text-align:center; padding:8px;
          background:rgba(251,146,60,.06); border-radius:8px;
          border:1px solid rgba(251,146,60,.15); margin-bottom:8px; display:none;
        }
        .sim-interest-note.visible { display:block; }

        /* disclaimer */
        .sim-disclaimer { font-size:10px; color:#374151; text-align:center; margin-top:16px; }

        @media(max-width:420px){
          .sim-months-grid { grid-template-columns: repeat(3,1fr); }
          .sim-results { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── Overlay ── */}
      <div
        className={`sim-overlay ${animateIn ? "sim-in" : ""}`}
        onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
      >
        <div className="sim-panel">
          <div className="sim-content">

            {/* Header */}
            <div className="sim-header">
              <div className="sim-title-group">
                <div className="sim-icon-wrap">
                  <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
                </div>
                <div>
                  <div className="sim-title">Simulador de cuotas</div>
                  <div className="sim-subtitle">Compra diferida · Solo informativo</div>
                </div>
              </div>
              <button className="sim-close" onClick={handleClose} aria-label="Cerrar simulador">×</button>
            </div>

            {/* Visual Credit Card */}
            <CreditCardVisual
              currencyIcon={currencyIcon}
              price={basePrice}
              months={months}
              monthly={monthly}
              withInterest={withInterest}
            />

            {/* Interest toggle */}
            <div className="sim-toggle-row">
              <div>
                <div className="sim-toggle-label">Con intereses (15% APR simulado)</div>
                <div className="sim-toggle-sub">Activar para ver cuota con tasa de interés</div>
              </div>
              <button
                id="sim-interest-toggle"
                className={`sim-toggle-btn ${withInterest ? "active" : ""}`}
                onClick={() => setWithInterest(!withInterest)}
                aria-pressed={withInterest}
                aria-label="Activar/desactivar intereses"
              >
                <span className="sim-toggle-thumb" />
              </button>
            </div>

            {/* Month selector */}
            <div className="sim-months-label">Cantidad de cuotas</div>
            <div className="sim-months-grid">
              {INSTALLMENT_OPTIONS.map((m) => (
                <button
                  key={m}
                  id={`sim-month-${m}`}
                  className={`sim-month-pill ${months === m ? "selected" : ""}`}
                  onClick={() => setMonths(m)}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="sim-results">
              <div className="sim-result-card highlight">
                <div className="sim-result-label">Cuota mensual</div>
                <div className="sim-result-value">
                  {currencyIcon}{monthly.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="sim-result-sub">{months} cuota{months > 1 ? "s" : ""} de este valor</div>
              </div>
              <div className="sim-result-card">
                <div className="sim-result-label">Total a pagar</div>
                <div className="sim-result-value">
                  {currencyIcon}{total.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="sim-result-sub">
                  {withInterest
                    ? `+${currencyIcon}${interestTotal.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} en intereses`
                    : "Sin recargo adicional"}
                </div>
              </div>
            </div>

            {/* Interest warning */}
            <div className={`sim-interest-note ${withInterest ? "visible" : ""}`}>
              ⚠️ Esta es una simulación con tasa anual del 15% (APR). Los valores reales dependen del banco emisor.
            </div>

            <div className="sim-disclaimer">
              Este simulador es solo orientativo. Los valores finales pueden variar según el banco y la entidad financiera.
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
