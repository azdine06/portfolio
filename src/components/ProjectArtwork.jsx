function NetworkDrawing() {
  return (
    <svg viewBox="0 0 640 360" focusable="false">
      <path className="art-line" d="M145 180h92m0 0 48-82m-48 82 48 82m0-164h108m-108 164h108m0-164 102 82-102 82" />
      <path className="art-line art-line-soft" d="M237 180h156m-108-82v164m108-164v164" />
      {[[145,180,27],[237,180,17],[285,98,24],[285,262,24],[393,98,24],[393,262,24],[495,180,36]].map(([cx, cy, r]) => (
        <circle className="art-node" cx={cx} cy={cy} r={r} key={`${cx}-${cy}`} />
      ))}
      <circle className="art-core" cx="145" cy="180" r="6" />
      <circle className="art-core" cx="495" cy="180" r="9" />
      <text x="104" y="235">CORE</text><text x="454" y="245">SERVICES</text>
      <text x="263" y="57">ARCHITECTURE</text>
    </svg>
  );
}

function PortDrawing() {
  return (
    <svg viewBox="0 0 640 360" focusable="false">
      <path className="art-horizon" d="M0 238h640M0 268h640M0 299h640" />
      <path className="art-crane" d="M142 238V75h15v163m-28-163h151m-31 0v26h-95m66 0v54h18V98m-169 140v-90h10v90m-25-90h39m-28 0v-25m177 175H70m158 0H58" />
      <path className="art-crane art-crane-secondary" d="M388 238V118h13v120m-28-120h119m-26 0v25h-65m47 0v42h15v-42m-85 155h120" />
      <path className="art-water" d="M0 317c47-10 83 10 128 0s81-10 126 0 81 10 126 0 81-10 126 0 87 10 134 0" />
      <path className="art-water" d="M0 338c47-10 83 10 128 0s81-10 126 0 81 10 126 0 81-10 126 0 87 10 134 0" />
      <text x="438" y="78">TANGER MED</text>
      <text x="438" y="99">PORT OPERATIONS</text>
    </svg>
  );
}

function WindDrawing() {
  return (
    <svg viewBox="0 0 640 360" focusable="false">
      <path className="art-wind" d="M42 88c78-38 108 40 187 0s111 26 181-4 111 23 183-5" />
      <path className="art-wind art-wind-secondary" d="M28 120c74-28 114 34 186 3s107 22 178-5 112 13 203-14" />
      <path className="art-turbine" d="M167 318 179 153m0 0-70-57m70 57 62-72m-62 72 88 21M334 318l10-130m0 0-55-46m55 46 55-61m-55 61 72 18M490 318l7-98m0 0-41-35m41 35 41-46m-41 46 53 14" />
      <circle className="art-node" cx="179" cy="153" r="9" /><circle className="art-node" cx="344" cy="188" r="8" /><circle className="art-node" cx="497" cy="220" r="7" />
      <path className="art-horizon" d="M74 319h492" />
      <text x="70" y="66">WIND / MONITORING</text>
    </svg>
  );
}

const drawings = {
  FRIMAKE: NetworkDrawing,
  'RBN Somalev': PortDrawing,
  WindShield: WindDrawing,
};

function ProjectArtwork({ project, index = 0 }) {
  const Drawing = drawings[project.name] || NetworkDrawing;

  return (
    <div className={`project-art project-art-${index + 1}`} aria-hidden="true">
      <span className="project-art-label">SELECTED WORK&nbsp; / &nbsp;0{index + 1}</span>
      <Drawing />
      <span className="project-art-title">{project.name}</span>
    </div>
  );
}

export default ProjectArtwork;
