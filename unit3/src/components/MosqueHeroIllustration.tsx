"use client";

import {
  calcPercent,
  calcStars,
  formatDateGregorianAr,
  formatDateHijriAr,
  getGradeLabel,
  GRADE_TITLE,
  HERO_TITLE_BADGE,
  LESSON_SHORT_TITLE,
  SUBJECT_TITLE,
  UNIT_LABEL,
} from "@/lib/lesson-data";

export function MosqueHeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 560"
      className={className}
      role="img"
      aria-label="رسم توضيحي لبرج قلعة طينية ومسجد جامع الإمام تركي وأفق مدينة الرياض وعلم المملكة العربية السعودية"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="u3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbe9f5" />
          <stop offset="60%" stopColor="#f2f7fc" />
          <stop offset="100%" stopColor="#f8ecd9" />
        </linearGradient>
        <linearGradient id="u3-mud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7b477" />
          <stop offset="100%" stopColor="#b0773a" />
        </linearGradient>
        <linearGradient id="u3-mud-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c98f4e" />
          <stop offset="100%" stopColor="#8a5a24" />
        </linearGradient>
        <linearGradient id="u3-flag" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        <linearGradient id="u3-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e5a80" />
          <stop offset="100%" stopColor="#123a56" />
        </linearGradient>
      </defs>

      <rect width="800" height="560" rx="40" fill="url(#u3-sky)" />

      {/* Sun */}
      <circle cx="650" cy="90" r="48" fill="#fde047" opacity="0.9" />
      <circle cx="650" cy="90" r="66" fill="#fde047" opacity="0.22" />

      {/* Clouds */}
      <g fill="#ffffff" opacity="0.9">
        <ellipse cx="140" cy="78" rx="46" ry="15" />
        <ellipse cx="176" cy="70" rx="32" ry="17" />
        <ellipse cx="420" cy="58" rx="40" ry="13" />
      </g>

      {/* Riyadh modern skyline silhouette (العاصمة الجديدة) */}
      <g fill="#7d9db8" opacity="0.75">
        <rect x="45" y="250" width="26" height="150" rx="3" />
        <rect x="76" y="220" width="22" height="180" rx="3" />
        <polygon points="87,190 98,220 76,220" fill="#7d9db8" />
        <rect x="100" y="260" width="24" height="140" rx="3" />
        <rect x="600" y="240" width="26" height="160" rx="3" />
        <rect x="632" y="210" width="24" height="190" rx="3" />
        <polygon points="644,180 656,210 632,210" fill="#7d9db8" />
        <rect x="662" y="255" width="22" height="145" rx="3" />
        <polygon points="655,255 659,255 657,180 653,180" fill="#5c7f96" />
      </g>

      {/* Distant dunes */}
      <path d="M0 340 Q200 305 400 330 T800 315 V560 H0 Z" fill="#eedcb8" />
      <rect x="0" y="400" width="800" height="160" fill="#eecf97" />
      <path d="M0 400 H800 V432 Q600 418 400 428 T0 424 Z" fill="#e5bd7c" />

      {/* جامع الإمام تركي + قصر الحكم (مباني طينية) */}
      <g>
        <rect x="150" y="290" width="300" height="115" fill="url(#u3-mud)" stroke="#8a5a24" strokeWidth="3" />
        {[160, 190, 220, 250, 280, 310, 340, 370, 400, 430].map((x) => (
          <rect key={x} x={x} y="276" width="18" height="18" fill="url(#u3-mud)" stroke="#8a5a24" strokeWidth="2.2" />
        ))}
        {/* أقواس الجامع */}
        {[185, 245, 305, 365].map((x) => (
          <path key={x} d={`M${x} 405 V340 A22 24 0 0 1 ${x + 44} 340 V405 Z`} fill="#4a2c12" />
        ))}
        {[190, 250, 310, 370].map((x) => (
          <path key={x} d={`M${x} 405 V343 A17 20 0 0 1 ${x + 34} 343 V405 Z`} fill="#fff3d6" opacity="0.9" />
        ))}
      </g>

      {/* برج القلعة العالي (قلعة الإمام تركي) */}
      <g>
        <rect x="475" y="180" width="72" height="225" fill="url(#u3-mud-dark)" stroke="#6b4423" strokeWidth="3" />
        <polygon points="475,180 547,180 511,138" fill="url(#u3-mud-dark)" stroke="#6b4423" strokeWidth="3" />
        <rect x="497" y="230" width="28" height="40" rx="4" fill="#3b2210" />
        <path d="M500 405 V352 A12 13 0 0 1 524 352 V405 Z" fill="#3b2210" />
        {/* علم السعودية */}
        <line x1="511" y1="138" x2="511" y2="76" stroke="#6b4423" strokeWidth="5" />
        <rect x="511" y="76" width="90" height="44" rx="4" fill="url(#u3-flag)" />
        <text x="556" y="97" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Amiri, serif">
          لَا إِلَهَ إِلَّا اللَّهُ
        </text>
        <line x1="522" y1="108" x2="590" y2="108" stroke="#ffffff" strokeWidth="2.5" />
      </g>

      {/* نخيل وادي حنيفة */}
      {[
        { x: 95, y: 388, s: 1 },
        { x: 640, y: 390, s: 0.9 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x},${p.y}) scale(${p.s})`}>
          <path d="M0 0 Q6 -55 4 -100" stroke="#8a5a24" strokeWidth="9" fill="none" strokeLinecap="round" />
          {[-50, -25, 0, 25, 50].map((a) => (
            <path
              key={a}
              d={`M4 -100 Q ${a} -122 ${a * 1.6} -106`}
              stroke="#1e6b45"
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <circle cx="4" cy="-96" r="7" fill="#d97706" />
        </g>
      ))}

      {/* جمل يسير (عودة الإمام فيصل من مصر) */}
      <g fill="#8a5a24" opacity="0.9">
        <path d="M210 455 q7 -16 18 -11 q5 -13 13 -2 q11 -4 13 9 q11 2 9 13 l-7 2 l-2 -9 q-4 6 -9 6 l-2 11 l-7 0 l2 -13 q-9 -2 -11 -11 q-9 4 -18 2 Z" />
        <circle cx="252" cy="424" r="7" fill="#8a5a24" />
      </g>

      {/* نجوم متلألئة */}
      {[75, 155, 255, 470, 610, 720, 760].map((x, i) => {
        const y = 42 + (i % 3) * 30;
        return (
          <path
            key={i}
            d={`M${x} ${y} l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z`}
            fill="#c0392b"
            opacity="0.9"
          >
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur="2.6s"
              begin={`${(i % 5) * 0.5}s`}
              repeatCount="indefinite"
            />
          </path>
        );
      })}

      {/* شريط الخط الزمني للوحدة الثالثة */}
      <rect x="150" y="466" width="500" height="70" rx="18" fill="#ffffff" stroke="#1e5a80" strokeWidth="3" />
      <text
        x="400"
        y="496"
        textAnchor="middle"
        fill="#123a56"
        fontSize="16"
        fontWeight="900"
        fontFamily="Cairo, sans-serif"
      >
        🏛️ تأسيس الثانية 1240هـ — معركة الحلوة 1253هـ
      </text>
      <text
        x="400"
        y="520"
        textAnchor="middle"
        fill="#c0392b"
        fontSize="12.5"
        fontWeight="800"
        fontFamily="Cairo, sans-serif"
      >
        ولادة الملك عبدالعزيز 1293هـ • نهاية الثانية 1308هـ • عودة الدولة من جديد
      </text>
    </svg>
  );
}

export function MosqueCertificate({
  name,
  classroom,
  score,
  maxScore,
  date,
  schoolName,
  teacherName,
  subjectTitle = SUBJECT_TITLE,
  gradeTitle = GRADE_TITLE,
  unitLabel = UNIT_LABEL,
  lessonShortTitle = LESSON_SHORT_TITLE,
  heroBadge = HERO_TITLE_BADGE,
}: {
  name: string;
  classroom: string;
  score: number;
  maxScore: number;
  date: Date;
  schoolName: string;
  teacherName: string;
  subjectTitle?: string;
  gradeTitle?: string;
  unitLabel?: string;
  lessonShortTitle?: string;
  heroBadge?: string;
}) {
  const percent = calcPercent(score, maxScore);
  const stars = calcStars(score, maxScore);
  const hijri = formatDateHijriAr(date);
  const gregorian = formatDateGregorianAr(date);

  return (
    <div id="certificate-wrap" className="w-full">
      <style>{`
        @media print {
          @page { size: A4 landscape; margin: 8mm; }
          #certificate-wrap { width: 272mm !important; max-width: 272mm !important; margin: 0 auto !important; }
          #certificate { box-shadow: none !important; }
        }
      `}</style>

      <div
        id="certificate"
        dir="rtl"
        className="relative mx-auto aspect-[1.414/1] w-full overflow-hidden rounded-3xl border-8 border-[#1e4a6b] bg-[#f8fbfd] text-[#123a56] shadow-2xl"
        style={{
          printColorAdjust: "exact",
          WebkitPrintColorAdjust: "exact",
        }}
      >
        {/* نمط هندسي خفيف */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="u3-cert-geo"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <g
                fill="none"
                stroke="#1e5a80"
                strokeOpacity="0.2"
                strokeWidth="1.2"
              >
                <rect x="16" y="16" width="32" height="32" />
                <rect
                  x="16"
                  y="16"
                  width="32"
                  height="32"
                  transform="rotate(45 32 32)"
                />
                <circle cx="32" cy="32" r="6" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#u3-cert-geo)" />
        </svg>

        <div className="pointer-events-none absolute inset-3 rounded-2xl border-2 border-[#c0392b]" />
        <div className="pointer-events-none absolute inset-5 rounded-xl border border-[#1e5a80]/40" />

        <div className="relative z-10 flex h-full flex-col items-center justify-between px-8 py-6 text-center sm:px-14 sm:py-10">
          <div>
            <p className="text-base font-black text-[#1e5a80] sm:text-xl">
              🏛️ {schoolName}
            </p>
            <p className="text-xs font-bold text-slate-500 sm:text-sm">
              {subjectTitle} • {gradeTitle} • {unitLabel}
            </p>
          </div>

          <div className="space-y-1 sm:space-y-2">
            <h2 className="font-amiri text-3xl font-bold text-[#c0392b] sm:text-5xl">
              شَهَادَةُ شُكْرٍ وَتَقْدِيرٍ
            </h2>
            <p className="text-sm font-bold text-[#123a56] sm:text-lg">
              تَفْخَرُ إِدَارَةُ المَدْرَسَةِ وَمُعَلِّمُ المَادَّةِ بِتَكْرِيمِ الطَّالِبِ:
            </p>
            <p className="mx-auto inline-block rounded-2xl border-2 border-[#1e5a80]/60 bg-white/90 px-8 py-2 font-amiri text-2xl font-bold text-[#123a56] shadow-sm sm:text-4xl">
              {name || "بطل الوحدة الثالثة"}
            </p>
            <p className="text-xs font-extrabold text-slate-600 sm:text-base">
              الفصل: <span className="text-[#1e5a80]">{classroom}</span> • لإتقانه
              مراجعة {unitLabel}:{" "}
              <span className="font-black text-[#123a56]">
                «{lessonShortTitle}»
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full bg-[#e3eef7] px-4 py-1.5 text-xs font-black text-[#123a56] sm:text-base">
              🏅 اللقب: {heroBadge}
            </span>
            <span className="rounded-full bg-[#fde8d0] px-4 py-1.5 text-xs font-black text-[#92600e] sm:text-base">
              📊 النتيجة: {score} / {maxScore} ({percent}% — {getGradeLabel(percent)})
            </span>
            <span className="text-lg sm:text-2xl">{"⭐".repeat(stars)}</span>
          </div>

          <div className="flex w-full items-end justify-between border-t border-[#c0392b]/30 pt-3 text-xs font-bold text-slate-600 sm:text-sm">
            <div className="text-right">
              <p>📅 التاريخ الهجري: {hijri}</p>
              <p>🗓️ الموافق: {gregorian}</p>
            </div>
            <div className="text-left">
              <p className="font-black text-[#123a56]">إشراف المعلم</p>
              <p className="text-[#1e5a80]">{teacherName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
