import { useState, useEffect, useRef } from 'react';
import { Skull, Eye, Sparkles, RotateCcw, AlertTriangle, Brain } from 'lucide-react';

/* ----------------------------------------------------------------------------
   QUESTIONS
   Each option has a `shift` value: how much it pushes the IQ from the center 100.
   Negative = toward the "blissful brainlet" left side.
   Positive = toward the "schizo monk" right side.
   Near zero = midwit center (cringe).
---------------------------------------------------------------------------- */

const QUESTIONS = [
  {
    q: "Lavorare sodo porta al successo?",
    options: [
      { t: "Sì.", s: -22 },
      { t: "Dipende: privilegio, sistema, capitale culturale, intersezioni di classe e razza, biases dell'aneddotica neoliberista...", s: 2 },
      { t: "Sì, ma solo perché 'sodo' va inteso come allocazione marginale del tempo come unità di scambio esistenziale.", s: 24 },
    ],
  },
  {
    q: "Quante schede hai aperte nel browser, ora, in questo momento?",
    options: [
      { t: "Zero. Chiudo sempre tutto.", s: -18 },
      { t: "Tre o quattro, le sto guardando.", s: -8 },
      { t: "Tipo quindici. Sono ansioso.", s: 4 },
      { t: "Più di cinquanta. Stanno per uccidermi il portatile.", s: 22 },
      { t: "Ho rinunciato a contarle nel 2021.", s: 30 },
    ],
  },
  {
    q: "Quando vedi numeri 'che si ripetono' (targhe, orologi, ricevute)?",
    options: [
      { t: "Boh non ci faccio caso.", s: -14 },
      { t: "Lo noto ma è solo confirmation bias, ho letto Kahneman.", s: 4 },
      { t: "Li annoto su un foglio. Stanno succedendo cose.", s: 24 },
      { t: "Sono messaggi diretti. Lo sa solo chi deve sapere.", s: 32 },
    ],
  },
  {
    q: "C'è un argomento di cui parleresti per tre ore senza accorgertene?",
    options: [
      { t: "No, niente mi prende così tanto.", s: -12 },
      { t: "Sì: il mio lavoro, le mie relazioni, l'ultimo film visto.", s: 2 },
      { t: "Sì: cefalopodi / impero romano / storia ferroviaria / lore di un anime / fisica delle code / un singolo album.", s: 26 },
      { t: "Sì e a cena nessuno mi invita più.", s: 30 },
    ],
  },
  {
    q: "La maggior parte delle persone è felice della propria vita?",
    options: [
      { t: "Sì, credo proprio di sì.", s: -20 },
      { t: "È complicato, dipende dai criteri del benessere soggettivo, paradosso di Easterlin...", s: 2 },
      { t: "No. Vivono vite di silenziosa disperazione, e lo sanno.", s: 26 },
    ],
  },
  {
    q: "Hai mai riascoltato la stessa canzone più di 50 volte di fila?",
    options: [
      { t: "Cosa? No, è strano.", s: -14 },
      { t: "Sì, dieci volte, normale fissa.", s: 2 },
      { t: "Sì, anche duecento. Ne sto smontando la struttura.", s: 24 },
      { t: "La sto ascoltando da quattro giorni mentre rispondo.", s: 30 },
    ],
  },
  {
    q: "L'aria del mattino ha un sapore diverso da quella della sera?",
    options: [
      { t: "Cosa? L'aria non ha sapore.", s: -16 },
      { t: "Beh, c'è più umidità e ossigeno la mattina.", s: 4 },
      { t: "Sì, completamente diversa. Anche i giorni della settimana hanno un colore.", s: 28 },
      { t: "Il mercoledì sa di rame.", s: 34 },
    ],
  },
  {
    q: "Entri in una stanza nuova. Cosa noti per primo?",
    options: [
      { t: "Le persone.", s: -10 },
      { t: "L'atmosfera, il vibe generale.", s: 2 },
      { t: "Le uscite, la simmetria, il pattern del pavimento, la temperatura.", s: 24 },
      { t: "Le anomalie. Qualcosa non torna sempre.", s: 30 },
    ],
  },
  {
    q: "Il tuo cervello ripropone conversazioni di anni fa senza preavviso?",
    options: [
      { t: "No, mai.", s: -16 },
      { t: "Solo quelle imbarazzanti, prima di dormire.", s: 2 },
      { t: "Sì, anche del 2009. A volte le emendo mentalmente.", s: 26 },
    ],
  },
  {
    q: "Il libero arbitrio esiste?",
    options: [
      { t: "Sì, certo.", s: -22 },
      { t: "No, siamo determinati dalla biologia/società/fortuna.", s: 4 },
      { t: "La domanda è mal posta: esiste a un livello descrittivo e non esiste a un altro. Entrambi simultaneamente.", s: 26 },
    ],
  },
  {
    q: "Collezioni qualcosa di leggermente strano?",
    options: [
      { t: "No.", s: -10 },
      { t: "Libri, vinili, cose normali da collezionare.", s: 2 },
      { t: "Sassi / biglietti del treno / screenshots di cose / portachiavi di hotel / scontrini significativi.", s: 24 },
      { t: "Sì, e ognuno è catalogato in un foglio Excel con coordinate GPS.", s: 32 },
    ],
  },
  {
    q: "Senti il bisogno di correggere/spiegare le cose quando senti dire qualcosa di sbagliato?",
    options: [
      { t: "No, lascio perdere.", s: -12 },
      { t: "Solo se la cosa mi tocca direttamente.", s: 4 },
      { t: "Sì sempre. Anche su Reddit. Anche se a) non mi conoscono e b) hanno sbagliato per davvero.", s: 22 },
      { t: "Ho smesso. La gente è perduta, non si può salvare tutti.", s: 30 },
    ],
  },
  {
    q: "Quanto pianifichi una giornata 'normale'?",
    options: [
      { t: "Vado a sentimento, non pianifico nulla.", s: -14 },
      { t: "Una lista mentale dei tre/quattro punti chiave.", s: 4 },
      { t: "Time-blocking di Google Calendar al quarto d'ora, con buffer.", s: 22 },
      { t: "Foglio Excel, weekly review, sistema PARA in Notion, retrospettive personali.", s: 28 },
    ],
  },
  {
    q: "Le coincidenze davvero strane (pensare a qualcuno e poi incontrarlo, ecc.)?",
    options: [
      { t: "Capitano, è probabilità.", s: -16 },
      { t: "Sono il prodotto dell'apofenia, principio di Ramsey, large numbers.", s: 4 },
      { t: "Sono troppo precise per essere casuali. C'è qualcos'altro.", s: 26 },
      { t: "Non esistono coincidenze.", s: 34 },
    ],
  },
  {
    q: "Cosa pensi del mainstream, di ciò che 'tutti dicono che è giusto'?",
    options: [
      { t: "Se lo dicono tutti, di solito è giusto.", s: -22 },
      { t: "Vado caso per caso, mi informo, leggo fonti diverse, formo la mia opinione.", s: 6 },
      { t: "Se lo dicono tutti, è sospetto. Default skeptical.", s: 26 },
    ],
  },
];

/* ----------------------------------------------------------------------------
   LOADING MESSAGES (terminal-style schizo flair)
---------------------------------------------------------------------------- */

const LOADING_MESSAGES = [
  "> calibrando midwit detector...",
  "> misurando coefficiente schizofrenico (CS)...",
  "> stimando autistic quotient (AQ)...",
  "> verificando distanza dal centro piangente...",
  "> consultando il demiurgo (timeout 2s)...",
  "> triangolando posizione nella bell curve...",
  "> RISULTATO PRONTO.",
];

/* ----------------------------------------------------------------------------
   DIAGNOSES — tiered output labels
---------------------------------------------------------------------------- */

const DIAGNOSES = [
  {
    min: 0, max: 64,
    label: "BLISSFUL BRAINLET",
    emoji: "🧘",
    desc: "Hai capito tutto senza pensarci. Beato te. Il midwit ti odia e non sa perché.",
    color: "#7ab8e8",
  },
  {
    min: 65, max: 79,
    label: "NPC BASED",
    emoji: "😌",
    desc: "Vivi una vita semplice. Mangi, dormi, esisti. Non sei una minaccia per nessuno, neanche per te stesso. Forse sei l'unico illuminato.",
    color: "#8cc4eb",
  },
  {
    min: 80, max: 92,
    label: "QUASI-MIDWIT",
    emoji: "😬",
    desc: "Stai per piangere. Hai iniziato a leggere libri di self-help. Pericoloso. Torna indietro finché puoi.",
    color: "#a8d2ef",
  },
  {
    min: 93, max: 107,
    label: "PEAK CRYING MIDWIT",
    emoji: "😭",
    desc: "TU SEI IL MEME. Sei la faccia che piange con gli occhiali nel centro della curva. Hai letto un articolo del NYT stamattina e ne hai parlato a colazione. Pensi di essere informato. Non lo sei.",
    color: "#e07a7a",
  },
  {
    min: 108, max: 122,
    label: "AUTISTIC EMERGENCE",
    emoji: "🤓",
    desc: "Hai iniziato a vedere i pattern. Stai per riempire il primo quaderno. Tra sei mesi avrai un foglio Excel di tracking del sonno. Welcome.",
    color: "#a8d2ef",
  },
  {
    min: 123, max: 137,
    label: "SCHIZO-AUTISTIC FUSION",
    emoji: "🧙",
    desc: "Hai trasceso il consenso. Hai un quaderno. Forse due. Operi al di sopra delle convenzioni sociali. Il midwit ti percepisce come 'inquietante' ma non sa articolare perché.",
    color: "#8cc4eb",
  },
  {
    min: 138, max: 200,
    label: "DEMIURGE TIER",
    emoji: "🪬",
    desc: "I muri ti parlano. Tu rispondi. Loro ascoltano. Hai chiuso questo tab tre volte mentre leggevi la domanda. Non eri tu a rispondere. Lo sai.",
    color: "#7ab8e8",
  },
];

function getDiagnosis(iq) {
  return DIAGNOSES.find(d => iq >= d.min && iq <= d.max) || DIAGNOSES[3];
}

/* ----------------------------------------------------------------------------
   MEME MARKER — overlays a "TU SEI QUI" pin on the original meme image.
   Falls back to the SVG BellCurve if the image fails to load (e.g. preview env).
---------------------------------------------------------------------------- */

function MemeMarker({ iq }) {
  const [imgError, setImgError] = useState(false);

  // Map IQ -> x-percent of the meme image.
  // Calibrated from the original: IQ 55 sits at ~27%, IQ 145 at ~78%.
  const clamped = Math.max(55, Math.min(145, iq));
  const xPercent = 27 + (clamped - 55) * (78 - 27) / (145 - 55);

  if (imgError) {
    return <BellCurve iq={iq} />;
  }

  return (
    <div className="relative w-full select-none">
      <img
        src="/meme.png"
        alt="IQ bell curve meme"
        className="block w-full h-auto"
        onError={() => setImgError(true)}
      />
      {/* Marker overlay */}
      <div
        className="absolute top-0 bottom-0 pointer-events-none"
        style={{ left: `${xPercent}%`, width: 0 }}
      >
        {/* vertical dashed line */}
        <div
          className="absolute"
          style={{
            top: '14%',
            bottom: '16%',
            left: '-1px',
            width: '2px',
            backgroundImage: 'repeating-linear-gradient(to bottom, #c73838 0 5px, transparent 5px 10px)',
            animation: 'fadein 0.6s ease-out 0.4s both',
          }}
        />

        {/* TU SEI QUI label at top */}
        <div
          className="absolute"
          style={{
            top: '2%',
            transform: 'translateX(-50%)',
            animation: 'popin 0.5s ease-out 0.9s both',
          }}
        >
          <div
            className="px-2 py-1 md:px-3 md:py-1.5 text-white whitespace-nowrap text-[10px] md:text-base shadow-lg"
            style={{
              fontFamily: "'Bowlby One', sans-serif",
              backgroundColor: '#c73838',
              letterSpacing: '0.05em',
            }}
          >
            TU SEI QUI
          </div>
          <div
            className="mx-auto"
            style={{
              width: 0,
              height: 0,
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '7px solid #c73838',
            }}
          />
        </div>

        {/* IQ value badge near the axis */}
        <div
          className="absolute"
          style={{
            top: '78%',
            transform: 'translateX(-50%)',
            animation: 'popin 0.5s ease-out 1.1s both',
          }}
        >
          <div
            className="px-1.5 py-0.5 md:px-2.5 md:py-1 text-white whitespace-nowrap shadow-lg text-[9px] md:text-[13px]"
            style={{
              fontFamily: "'Bowlby One', sans-serif",
              backgroundColor: '#1a1a1a',
            }}
          >
            IQ {iq}
          </div>
        </div>

        {/* pulsing dot mid-line */}
        <div
          className="absolute w-2.5 h-2.5 md:w-3.5 md:h-3.5"
          style={{
            top: '40%',
            left: '-5px',
            borderRadius: '50%',
            backgroundColor: '#c73838',
            border: '2px solid #fff',
            boxShadow: '0 0 0 1.5px #c73838',
            animation: 'popin 0.5s ease-out 1.0s both, pulse 1.6s ease-in-out 1.5s infinite',
            marginLeft: 'calc(-0.25rem)',
          }}
        />
      </div>

      <style>{`
        @keyframes popin {
          from { opacity: 0; transform: translateX(-50%) scale(0.5); }
          70%  { opacity: 1; transform: translateX(-50%) scale(1.15); }
          to   { opacity: 1; transform: translateX(-50%) scale(1); }
        }
        @keyframes fadein {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.35); }
        }
      `}</style>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   BELL CURVE COMPONENT — SVG fallback used when the meme image fails to load
---------------------------------------------------------------------------- */

function BellCurve({ iq }) {
  // viewBox: 0 0 800 420
  // IQ range plotted: 40 — 160
  // map IQ -> x: x = 50 + (iq - 40) / 120 * 700
  const iqToX = (val) => 50 + ((val - 40) / 120) * 700;

  // Gaussian: y peak at 100, sd = 15
  const gauss = (x) => Math.exp(-Math.pow(x - 100, 2) / (2 * 15 * 15));

  // build path
  const points = [];
  for (let x = 40; x <= 160; x += 1) {
    const px = iqToX(x);
    const py = 350 - gauss(x) * 280;
    points.push(`${px},${py}`);
  }
  const path = `M ${iqToX(40)},350 L ${points.join(' L ')} L ${iqToX(160)},350 Z`;

  const ticks = [55, 70, 85, 100, 115, 130, 145];
  const userX = iqToX(iq);
  const userY = 350 - gauss(iq) * 280;

  return (
    <svg viewBox="0 0 800 420" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      {/* baseline */}
      <line x1="30" y1="350" x2="780" y2="350" stroke="#1a1a1a" strokeWidth="2" />

      {/* curve fill */}
      <path d={path} fill="#9bd0f5" opacity="0.95" />

      {/* horizontal % bands (faint) */}
      <g opacity="0.4" fontFamily="'Space Mono', monospace" fontSize="13" fill="#6a7a90">
        <text x={iqToX(100)} y={350 - gauss(85) * 280 + 4} textAnchor="middle">68%</text>
        <text x={iqToX(100)} y={350 - gauss(70) * 280 + 4} textAnchor="middle">95%</text>
      </g>

      {/* % labels at the segments */}
      <g fontFamily="'Space Mono', monospace" fontSize="13" fill="#1a1a1a" fontWeight="700">
        <text x={iqToX(92)} y="200" textAnchor="middle">34%</text>
        <text x={iqToX(108)} y="200" textAnchor="middle">34%</text>
        <text x={iqToX(78)} y="290" textAnchor="middle">14%</text>
        <text x={iqToX(122)} y="290" textAnchor="middle">14%</text>
        <text x={iqToX(63)} y="338" textAnchor="middle">2%</text>
        <text x={iqToX(137)} y="338" textAnchor="middle">2%</text>
        <text x={iqToX(50)} y="338" textAnchor="middle">0.1%</text>
        <text x={iqToX(150)} y="338" textAnchor="middle">0.1%</text>
      </g>

      {/* IQ tick marks + labels */}
      <g>
        {ticks.map(t => (
          <g key={t}>
            <line x1={iqToX(t)} y1="350" x2={iqToX(t)} y2="358" stroke="#1a1a1a" strokeWidth="2" />
            <text
              x={iqToX(t)}
              y="380"
              textAnchor="middle"
              fill="#c73838"
              fontFamily="'Bowlby One', sans-serif"
              fontSize="18"
            >{t}</text>
          </g>
        ))}
        <text x="30" y="380" fill="#c73838" fontFamily="'Space Mono', monospace" fontSize="11">IQ score</text>
      </g>

      {/* meme positions: brainlet (left), midwit (center top), monk (right) */}
      <g fontSize="40" textAnchor="middle">
        <text x={iqToX(60)} y="120">😌</text>
        <text x={iqToX(100)} y="55">😭</text>
        <text x={iqToX(140)} y="120">🧙</text>
      </g>

      {/* user marker — animated */}
      <g>
        <line
          x1={userX} y1={userY - 4}
          x2={userX} y2="350"
          stroke="#1a1a1a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          style={{
            animation: 'dropdown 0.7s ease-out 0.3s both',
          }}
        />
        <circle
          cx={userX}
          cy={userY}
          r="9"
          fill="#fff"
          stroke="#1a1a1a"
          strokeWidth="3"
          style={{
            animation: 'pulse 1.4s ease-in-out infinite, popin 0.5s ease-out 1s both',
            transformOrigin: `${userX}px ${userY}px`,
          }}
        />
        <g style={{ animation: 'fadein 0.5s ease-out 1.2s both' }}>
          <rect
            x={userX - 50}
            y={userY - 48}
            width="100"
            height="28"
            rx="3"
            fill="#1a1a1a"
          />
          <polygon
            points={`${userX - 6},${userY - 20} ${userX + 6},${userY - 20} ${userX},${userY - 12}`}
            fill="#1a1a1a"
          />
          <text
            x={userX}
            y={userY - 28}
            textAnchor="middle"
            fill="#fff"
            fontFamily="'Bowlby One', sans-serif"
            fontSize="14"
          >TU SEI QUI</text>
        </g>
      </g>

      <style>{`
        @keyframes dropdown {
          from { transform: scaleY(0); transform-origin: bottom; }
          to { transform: scaleY(1); transform-origin: bottom; }
        }
        @keyframes popin {
          from { transform: scale(0); }
          70% { transform: scale(1.4); }
          to { transform: scale(1); }
        }
        @keyframes pulse {
          0%, 100% { stroke-width: 3; }
          50% { stroke-width: 5; }
        }
        @keyframes fadein {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   SCREENS
---------------------------------------------------------------------------- */

function IntroScreen({ onStart }) {
  return (
    <div className="max-w-2xl mx-auto py-8 md:py-12 px-4 md:px-6">
      <div className="mb-8">
        <div className="inline-block px-3 py-1 mb-4 bg-black text-[#9bd0f5] text-[10px] md:text-xs tracking-widest" style={{ fontFamily: "'Space Mono', monospace" }}>
          MIDWIT_DETECTOR v0.3
        </div>
        <h1
          className="text-[2.5rem] leading-[0.95] md:text-6xl md:leading-none mb-4 text-black"
          style={{ fontFamily: "'Bowlby One', sans-serif", letterSpacing: '-0.02em' }}
        >
          DOVE TI<br/>COLLOCHI NELLA<br/><span style={{ color: '#c73838' }}>BELL CURVE?</span>
        </h1>
        <p className="text-base md:text-lg text-neutral-700 leading-relaxed" style={{ fontFamily: "'Space Mono', monospace" }}>
          15 domande. Niente algebra, niente matrici di Raven. Solo vibe,
          pattern recognition e introspezione brutale.
        </p>
      </div>

      <div className="border-2 border-black p-4 md:p-5 mb-6 bg-[#fffaf0]">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="shrink-0 mt-0.5 md:mt-1" />
          <p className="text-xs md:text-sm leading-relaxed" style={{ fontFamily: "'Space Mono', monospace" }}>
            <b>Disclaimer:</b> questo NON è un test psicometrico. Non misura nulla di reale.
            È un meme generator che ti piazza sulla curva in base a quanto sei "midwit".
            Risposte estreme = estremi della curva. Risposte ragionevoli = centro piangente.
          </p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full px-8 md:px-10 py-4 bg-black text-white text-lg md:text-xl hover:bg-[#c73838] active:bg-[#c73838] active:scale-[0.98] transition-all"
        style={{ fontFamily: "'Bowlby One', sans-serif", letterSpacing: '0.04em' }}
      >
        INIZIA →
      </button>

      <div className="mt-8 md:mt-10 text-[11px] md:text-xs text-neutral-500 flex flex-wrap gap-x-3 gap-y-1" style={{ fontFamily: "'Space Mono', monospace" }}>
        <span>tempo: ~3 min</span>
        <span aria-hidden="true">·</span>
        <span>domande: 15</span>
        <span aria-hidden="true">·</span>
        <span>output: posizione sulla curva</span>
      </div>
    </div>
  );
}

function QuizScreen({ qIndex, onAnswer }) {
  const q = QUESTIONS[qIndex];
  const progress = ((qIndex) / QUESTIONS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto py-6 md:py-8 px-4 md:px-6">
      {/* progress */}
      <div className="mb-6 md:mb-8">
        <div className="flex justify-between text-[11px] md:text-xs mb-2" style={{ fontFamily: "'Space Mono', monospace" }}>
          <span>DOMANDA {qIndex + 1} / {QUESTIONS.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1 bg-neutral-200 w-full overflow-hidden">
          <div
            className="h-full bg-black transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2
        className="text-xl md:text-3xl leading-tight mb-6 md:mb-8 text-black"
        style={{ fontFamily: "'Bowlby One', sans-serif", letterSpacing: '-0.01em' }}
      >
        {q.q}
      </h2>

      <div className="flex flex-col gap-2.5 md:gap-3">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(opt.s)}
            className="text-left p-4 md:p-5 border-2 border-black bg-white hover:bg-black hover:text-white active:bg-black active:text-white active:scale-[0.99] transition-all group text-[15px] md:text-base leading-snug"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            <span className="inline-block mr-2.5 md:mr-3 px-1.5 md:px-2 py-0.5 border border-black group-hover:border-white group-active:border-white text-[10px] md:text-xs align-middle">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="align-middle">{opt.t}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function LoadingScreen({ onDone }) {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    if (msgIdx >= LOADING_MESSAGES.length) {
      const t = setTimeout(onDone, 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setMsgIdx(i => i + 1), 480);
    return () => clearTimeout(t);
  }, [msgIdx, onDone]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 md:px-6 py-8">
      <div
        className="w-full max-w-2xl bg-black text-[#5cff5c] p-5 md:p-8 text-[13px] md:text-base"
        style={{
          fontFamily: "'Space Mono', monospace",
          boxShadow: "0 0 0 4px #1a1a1a, 0 0 0 5px #5cff5c33",
        }}
      >
        <div className="text-[10px] md:text-xs text-[#5cff5c]/60 mb-3 md:mb-4">MIDWIT_DETECTOR // ANALISI IN CORSO</div>
        {LOADING_MESSAGES.slice(0, msgIdx).map((m, i) => (
          <div key={i} className="mb-1 opacity-90 break-words">{m}</div>
        ))}
        {msgIdx < LOADING_MESSAGES.length && (
          <div className="flex items-baseline break-words">
            <span>{LOADING_MESSAGES[msgIdx]}</span>
            <span className="ml-1 inline-block w-1.5 md:w-2 h-3.5 md:h-4 bg-[#5cff5c] animate-pulse shrink-0" />
          </div>
        )}
      </div>
    </div>
  );
}

function ResultScreen({ iq, scoreSum, onRestart }) {
  const diag = getDiagnosis(iq);

  return (
    <div className="max-w-3xl mx-auto py-6 md:py-8 px-4 md:px-6">
      <div className="text-[10px] md:text-xs tracking-widest mb-2 text-neutral-500" style={{ fontFamily: "'Space Mono', monospace" }}>
        REPORT FINALE
      </div>

      <div className="flex items-baseline gap-3 md:gap-4 flex-wrap mb-2">
        <div
          className="text-6xl md:text-8xl text-black"
          style={{ fontFamily: "'Bowlby One', sans-serif", letterSpacing: '-0.03em', lineHeight: 1 }}
        >
          {iq}
        </div>
        <div className="text-[10px] md:text-xs text-neutral-500 leading-tight" style={{ fontFamily: "'Space Mono', monospace" }}>
          IQ approssimato<br/>(meme units)
        </div>
      </div>

      <div
        className="text-xl md:text-3xl mb-5 md:mb-6 leading-tight"
        style={{ fontFamily: "'Bowlby One', sans-serif", color: diag.color === '#e07a7a' ? '#c73838' : '#1a1a1a' }}
      >
        {diag.emoji} {diag.label}
      </div>

      {/* The original meme with marker */}
      <div className="border-2 border-black bg-white mb-5 md:mb-6 overflow-hidden">
        <MemeMarker iq={iq} />
      </div>

      {/* Diagnosis card */}
      <div className="p-4 md:p-6 mb-5 md:mb-6 bg-[#fffaf0] border-2 border-black">
        <div className="flex items-start gap-2.5 md:gap-3">
          <Brain size={20} className="shrink-0 mt-0.5 md:mt-1" />
          <div className="min-w-0">
            <div className="text-[10px] md:text-xs tracking-widest mb-2" style={{ fontFamily: "'Space Mono', monospace" }}>DIAGNOSI</div>
            <p className="text-sm md:text-lg leading-relaxed text-black break-words" style={{ fontFamily: "'Space Mono', monospace" }}>
              {diag.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 md:gap-3 mb-6 md:mb-8">
        <div className="border-2 border-black p-2.5 md:p-4 min-w-0">
          <div className="text-[9px] md:text-xs text-neutral-500 leading-tight mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>shift dal centro</div>
          <div className="text-lg md:text-2xl leading-none" style={{ fontFamily: "'Bowlby One', sans-serif" }}>
            {scoreSum >= 0 ? '+' : ''}{scoreSum}
          </div>
        </div>
        <div className="border-2 border-black p-2.5 md:p-4 min-w-0">
          <div className="text-[9px] md:text-xs text-neutral-500 leading-tight mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>midwit-ratio</div>
          <div className="text-lg md:text-2xl leading-none" style={{ fontFamily: "'Bowlby One', sans-serif" }}>
            {Math.max(0, 100 - Math.abs(iq - 100) * 3)}%
          </div>
        </div>
        <div className="border-2 border-black p-2.5 md:p-4 min-w-0">
          <div className="text-[9px] md:text-xs text-neutral-500 leading-tight mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>percentile</div>
          <div className="text-lg md:text-2xl leading-none" style={{ fontFamily: "'Bowlby One', sans-serif" }}>
            {iqToPercentile(iq)}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 md:gap-3">
        <button
          onClick={onRestart}
          className="px-6 py-3 bg-black text-white hover:bg-[#c73838] active:bg-[#c73838] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm md:text-base"
          style={{ fontFamily: "'Bowlby One', sans-serif", letterSpacing: '0.04em' }}
        >
          <RotateCcw size={16} /> RIFAI
        </button>
        <button
          onClick={() => {
            const text = `Ho fatto il midwit-detector: IQ ${iq} — ${diag.label} ${diag.emoji}`;
            navigator.clipboard?.writeText(text);
          }}
          className="px-6 py-3 border-2 border-black text-black hover:bg-black hover:text-white active:bg-black active:text-white active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm md:text-base"
          style={{ fontFamily: "'Bowlby One', sans-serif", letterSpacing: '0.04em' }}
        >
          <Sparkles size={16} /> COPIA RISULTATO
        </button>
      </div>

      <div className="mt-8 md:mt-10 text-[10px] md:text-xs text-neutral-400 leading-relaxed" style={{ fontFamily: "'Space Mono', monospace" }}>
        Reminder: questo non misura nulla di scientificamente valido. Stai vibrando con una curva normale satirica. Buon divertimento.
      </div>
    </div>
  );
}

function iqToPercentile(iq) {
  // pseudo, NOT a real cumulative normal — just memetic
  const sd = 15;
  const z = (iq - 100) / sd;
  // approximation: erf-ish
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  if (z > 0) p = 1 - p;
  return Math.round(p * 1000) / 10 + '%';
}

/* ----------------------------------------------------------------------------
   ROOT APP
---------------------------------------------------------------------------- */

export default function App() {
  const [phase, setPhase] = useState('intro'); // intro | quiz | loading | result
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const fontsInjected = useRef(false);

  // Inject Google Fonts once
  useEffect(() => {
    if (fontsInjected.current) return;
    fontsInjected.current = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Bowlby+One&family=Space+Mono:wght@400;700&display=swap';
    document.head.appendChild(link);
  }, []);

  const scoreSum = answers.reduce((a, b) => a + b, 0);
  const rawIq = 100 + scoreSum;
  const iq = Math.max(55, Math.min(150, rawIq));

  const handleAnswer = (shift) => {
    const next = [...answers, shift];
    setAnswers(next);
    if (next.length >= QUESTIONS.length) {
      setPhase('loading');
    } else {
      setQIndex(next.length);
    }
  };

  const handleRestart = () => {
    setPhase('intro');
    setQIndex(0);
    setAnswers([]);
  };

  return (
    <div className="min-h-screen bg-[#f5f1ea] text-black" style={{ fontFamily: "'Space Mono', monospace" }}>
      {/* subtle grain background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative">
        {phase === 'intro' && <IntroScreen onStart={() => setPhase('quiz')} />}
        {phase === 'quiz' && <QuizScreen qIndex={qIndex} onAnswer={handleAnswer} />}
        {phase === 'loading' && <LoadingScreen onDone={() => setPhase('result')} />}
        {phase === 'result' && (
          <ResultScreen iq={iq} scoreSum={scoreSum} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}
