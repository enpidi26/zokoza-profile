function GrassBackdrop() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 12% 85%, #5c8e35 0, transparent 32%), radial-gradient(circle at 82% 20%, #7ea94e 0, transparent 38%), linear-gradient(135deg, #2f5d2d, #5a8b3c 45%, #2c5529)",
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(72deg, transparent 0 10px, rgba(155,211,103,.35) 10px 12px, transparent 12px 24px)",
        }}
      />
    </div>
  );
}

export function HeroScene() {
  return (
    <svg
      viewBox="0 0 800 450"
      className="h-full w-full"
      role="img"
      aria-label="Ilustrasi orang sedang menjelaskan di depan laptop"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="hero-wall" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#c3e0d8" />
          <stop offset="1" stopColor="#9cc7bb" />
        </linearGradient>
        <linearGradient id="hero-laptop" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#4a4f56" />
          <stop offset="1" stopColor="#171b20" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#hero-wall)" />
      <rect y="330" width="800" height="120" fill="#83ae9f" opacity=".55" />
      {[70, 255, 440, 625].map((x, i) => (
        <g key={x}>
          <rect x={x} y="120" width="130" height="120" rx="2" fill="#f6f0e5" stroke="#7e6b58" strokeWidth="5" />
          <rect
            x={x + 9}
            y="129"
            width="112"
            height="102"
            fill={["#e8647c", "#f0c96b", "#93b577", "#4a88be"][i]}
            opacity=".85"
          />
          <circle cx={x + 65} cy={178 + (i % 2) * 12} r="34" fill="#fff" opacity=".2" />
        </g>
      ))}
      <g opacity=".9">
        <path d="M44 450c-6-60 4-98 24-126 12-17 27-24 27-24s-4 26-14 48c18-26 40-40 40-40s-10 32-24 54c16-16 32-22 32-22s-16 32-28 52c14-8 26-9 26-9l-9 67z" fill="#3d6d45" />
        <rect x="52" y="404" width="74" height="46" rx="3" fill="#8a5c42" />
      </g>
      {/* person */}
      <g>
        <path d="M300 450c4-96 30-142 98-151 72-9 112 39 124 151z" fill="#d7e7df" />
        <path d="M360 312c4 38 18 63 40 63s38-25 40-65l-20-16h-40z" fill="#c19b7d" />
        <ellipse cx="400" cy="259" rx="52" ry="61" fill="#d5ad8c" />
        <path d="M349 252c-4-45 15-70 52-70 38 0 57 27 52 70-5-23-17-35-30-40-17 14-47 17-74 40z" fill="#4a3427" />
        <path d="M371 255c8-6 18-6 25 0M405 255c8-6 18-6 25 0" stroke="#4a3427" strokeWidth="3" fill="none" />
        <circle cx="383" cy="260" r="14" fill="none" stroke="#2c2c2c" strokeWidth="3" />
        <circle cx="417" cy="260" r="14" fill="none" stroke="#2c2c2c" strokeWidth="3" />
        <path d="M397 258h6" stroke="#2c2c2c" strokeWidth="3" />
        <path d="M387 290c9 7 18 7 27 0" stroke="#8a5947" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M366 284c-4 19 5 34 13 39-24-4-38-23-35-45z" fill="#6b4734" />
        <path d="M434 284c4 19-5 34-13 39 24-4 38-23 35-45z" fill="#6b4734" />
      </g>
      {/* laptop */}
      <g transform="rotate(-12 520 330)">
        <rect x="455" y="250" width="188" height="132" rx="9" fill="url(#hero-laptop)" stroke="#0e1114" strokeWidth="3" />
        <rect x="466" y="261" width="166" height="110" rx="2" fill="#263b4a" />
        <rect x="472" y="267" width="154" height="98" fill="#34627a" opacity=".5" />
        <path d="M472 330h154M472 348h100" stroke="#9fd1e0" strokeWidth="4" opacity=".55" />
        <circle cx="549" cy="257" r="1.8" fill="#8a9299" />
        <path d="M455 382h188l26 26H430z" fill="#9aa2a8" stroke="#6f767c" strokeWidth="2" />
        <path d="M510 382h78l7 11h-92z" fill="#7d858b" />
      </g>
      <rect x="0" y="0" width="800" height="450" fill="#000" opacity=".04" />
    </svg>
  );
}

export function KeyboardScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <GrassBackdrop />
      <div
        className="absolute left-[8%] top-[16%] h-[92%] w-[88%] rotate-[-9deg] rounded-xl bg-[#c8cdd0] p-[3%] shadow-2xl"
        aria-hidden="true"
      >
        <div className="h-full w-full rounded-lg bg-[#202529] p-[3%]">
          <div className="grid h-full grid-rows-5 gap-[4px]">
            {Array.from({ length: 5 }).map((_, row) => (
              <div key={row} className="grid grid-cols-14 gap-[4px]">
                {Array.from({ length: 14 }).map((__, col) => (
                  <div
                    key={col}
                    className="rounded-[3px] bg-[#363c42] shadow-[inset_0_-2px_0_#1a1e22,inset_0_1px_0_#4b5259]"
                    style={{
                      opacity: row === 4 && col > 3 && col < 11 ? 0.55 : 1,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TrackpadScene() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, #e9e4d6, #b9b2a2 46%, #6e6a61)",
        }}
      />
      <div className="absolute -left-[8%] top-[6%] h-[110%] w-[84%] rotate-[8deg] rounded-2xl bg-gradient-to-br from-[#eceee9] via-[#c4c8c3] to-[#8d928e] p-[2%] shadow-2xl">
        <div className="h-[38%] w-full rounded-t-md bg-gradient-to-b from-[#2b3033] to-[#171a1c]" />
        <div className="h-[3%] bg-[#9da29e]" />
        <div className="h-[58%] w-[72%] rounded-b-md bg-gradient-to-br from-[#d8dbd7] to-[#a7aca8] shadow-[inset_0_2px_6px_rgba(0,0,0,.25)]" />
      </div>
      <svg viewBox="0 0 100 120" className="absolute right-[22%] top-[42%] w-[18%] drop-shadow-lg">
        <path
          d="M28 8c-4 0-7 4-7 9v65c0 5 3 8 7 8 4 0 6-3 9-7l10-14 8 22c2 5 5 7 9 5 4-2 5-6 3-10l-9-23 15 2c5 1 8-2 8-6 0-3-2-5-6-6L40 12c-3-3-6-4-12-4z"
          fill="#f3d2b4"
          stroke="#a87959"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export function SheetsScene() {
  const columns = ["A", "B", "C", "D", "E", "F"];
  const cells = [
    ["Task", "Owner", "Status", "Due", "Notes", ""],
    ["Kickoff", "Nadia", "Done", "Mar 2", "brief", ""],
    ["Design", "Rafi", "Doing", "Mar 6", "v2", ""],
    ["Build", "Yuna", "Doing", "Mar 9", "api", ""],
    ["QA", "Dika", "Todo", "Mar 12", "", ""],
    ["Launch", "Tim", "Todo", "Mar 15", "", ""],
  ];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f7f7f5]" aria-hidden="true">
      <div className="h-[9%] border-b border-[#dedede] bg-[#f2f2f2]" />
      <div className="flex h-[8%] items-center border-b border-[#dedede] bg-white px-3 text-[10px] text-[#777]">
        <span className="rounded border border-[#ddd] px-4">fx</span>
        <span className="ml-3">A1</span>
      </div>
      <div className="grid h-[83%] grid-cols-[28px_repeat(6,1fr)] grid-rows-[22px_repeat(6,1fr)] text-[9px]">
        <div className="border-b border-r border-[#e2e2e2] bg-[#f4f4f4]" />
        {columns.map((col) => (
          <div key={col} className="grid place-items-center border-b border-r border-[#e2e2e2] bg-[#f4f4f4] text-[#777]">
            {col}
          </div>
        ))}
        {cells.flatMap((row, rowIndex) => [
          <div key={`r${rowIndex}`} className="grid place-items-center border-b border-r border-[#e2e2e2] bg-[#f4f4f4] text-[#777]">
            {rowIndex + 1}
          </div>,
          ...row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={`flex items-center border-b border-r border-[#e6e6e6] px-2 ${
                rowIndex === 0 ? "bg-[#e8f3e8] font-semibold text-[#2c5b32]" : ""
              } ${cell === "Done" ? "text-[#2b8a4b]" : cell === "Doing" ? "text-[#b57a16]" : ""}`}
            >
              {cell}
            </div>
          )),
        ])}
      </div>
    </div>
  );
}
