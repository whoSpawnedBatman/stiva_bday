let counter=0;
function cassette(id,side='A',label='For Stiva',colour='#e9989e'){
 const k='c'+(++counter),ref=x=>'url(#'+k+x+')';
 const x=(a,b)=>'<g transform="translate('+a+' '+b+')"><circle r="8" fill="#230f249e"/><circle cy="1" r="6" fill="'+ref('steel')+'"/><path d="M-3.6 1h7.2M0-2.6v7.2" stroke="#4d3634" stroke-width="1.7" transform="rotate(25)"/></g>';
 const spool=(p,r)=>'<g transform="translate('+p+' 169)"><circle r="'+r+'" fill="#261b25" stroke="#4b3445" stroke-width="3"/><circle r="'+(r-7)+'" fill="none" stroke="#6c4b55" stroke-width="4" stroke-dasharray="1 2"/><circle r="39" fill="#0d0b16" stroke="#a68885" stroke-width="2"/><g class="rotor"><circle r="31" fill="'+ref('steel')+'"/><circle r="23" fill="#141321"/>'+Array.from({length:6},(_,j)=>'<path d="M-4-25V-15H4V-25Z" fill="#f5e8cd" transform="rotate('+j*60+')"/>').join('')+'<circle r="12" fill="#0c0c18" stroke="#453b42"/></g></g>';
 return `<svg viewBox="0 0 540 344" role="img" aria-label="Cassette ${id}, side ${side}" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="${k}body" x2=".26" y2="1"><stop stop-color="#ffdfd2"/><stop offset=".24" stop-color="${colour}"/><stop offset=".6" stop-color="${colour}"/><stop offset="1" stop-color="#884559"/></linearGradient>
 <linearGradient id="${k}steel" x2=".3" y2="1"><stop stop-color="#fffcea"/><stop offset=".55" stop-color="#ffe9d3"/><stop offset="1" stop-color="#998483"/></linearGradient>
 <linearGradient id="${k}label" x2=".86" y2=".44"><stop stop-color="#f9e3ca"/><stop offset=".54" stop-color="#fff0d9"/><stop offset="1" stop-color="#f2dabd"/></linearGradient>
 <linearGradient id="${k}sheen" x2="1" y2=".34"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".32" stop-color="#fff" stop-opacity=".11"/><stop offset=".33" stop-color="#fff" stop-opacity="0"/><stop offset=".68" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity=".12"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <clipPath id="${k}window"><rect x="100" y="126" width="340" height="86" rx="42"/></clipPath>
 <pattern id="${k}lines" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M0 0V4" stroke="#531e39" stroke-width="1.4"/></pattern>
 </defs>
 <rect x="4" y="10" width="532" height="329" rx="24" fill="#63344a" stroke="#3e2331" stroke-width="3"/>
 <rect x="3" y="3" width="534" height="328" rx="22" fill="${ref('body')}" stroke="#ffe3d1" stroke-width="2"/>
 <rect x="11" y="11" width="518" height="312" rx="15" fill="none" stroke="#72394d" stroke-opacity=".5" stroke-width="2"/>
 <rect x="31" y="32" width="478" height="234" rx="28" fill="#603047" stroke="#ffd8c6" stroke-width="2"/>
 <rect x="36" y="37" width="468" height="224" rx="24" fill="${ref('label')}"/>
 <path d="M36 132H504V191H36Z" fill="${colour}"/><path d="M36 191H504V206H36Z" fill="#bf5267"/><path d="M36 206H504V213H36Z" fill="#8a374f"/>
 <rect x="58" y="59" width="46" height="46" rx="7" fill="#703b49"/>
 <g text-anchor="middle" fill="#673044" font-family="Arial,sans-serif"><text x="81" y="94" fill="#fff3d8" font-size="33" font-weight="bold">${side}</text>
 <text x="450" y="81" font-size="21" font-weight="bold">${id}</text>
 <text x="450" y="97" font-size="11" letter-spacing="1.4">STEREO</text>
 <text x="106" y="244" font-size="15" font-weight="bold" letter-spacing="2">TYPE I</text>
 <text x="271" y="245" font-size="16" font-weight="bold" letter-spacing="3.2">29 · 12 · 26</text>
 <text x="439" y="244" font-size="16" font-weight="bold" letter-spacing="2">C60</text></g>
 <path d="M118 103H412M118 78H412" stroke="#997969" stroke-width="1" opacity=".6"/>
 <g transform="rotate(-3 262 74)" fill="#572334">
 <text x="257" y="88" font-size="${label.length>12?29:39}" font-family="'Segoe Script','Snell Roundhand','Brush Script MT',Georgia,serif" font-style="italic" text-anchor="middle">${label}</text>
 <path d="M371 67Q353 46 353 63Q353 71 372 84Q401 46 371 67Z" fill="#b63654"/></g>
 <rect x="93" y="118" width="354" height="101" rx="50" fill="#f2d6bd" stroke="#783a52" stroke-width="3"/>
 <g clip-path="${ref('window')}"><rect x="100" y="126" width="340" height="86" fill="#81575e"/>${spool(160,94)}${spool(380,64)}
 <rect x="215" y="146" width="110" height="46" fill="#170f24aa" rx="6" stroke="#c19084"/>
 <path d="M224 170H316M230 160v10m10-6v6m10-10v10m10-6v6m10-10v10m10-6v6m10-10v10m10-6v6m10-10v10" stroke="#ead2b6" stroke-width="2"/>
 </g>
 <rect x="100" y="126" width="340" height="86" rx="42" fill="none" stroke="#4e3041" stroke-width="3"/>
 <path d="M19 270h73v45H19zm429 0h73v45h-73z" fill="${ref('lines')}" opacity=".67"/>
 <path d="M93 330L109 280Q112 271 124 271H416Q427 271 430 280L447 330Z" fill="${colour}" stroke="#71384a" stroke-width="3"/>
 <path d="M101 324l15-45h307l15 45Z" fill="#3315301c" stroke="#ffdaba"/>
 <g fill="#2f1a2c" stroke="#ffe0bd" stroke-width="2"><circle cx="149" cy="305" r="12"/><circle cx="391" cy="305" r="12"/><circle cx="202" cy="300" r="9"/><circle cx="338" cy="300" r="9"/></g>
 ${x(23,23)}${x(517,23)}${x(23,310)}${x(517,310)}${x(270,298)}
 <rect x="4" y="3" width="531" height="324" rx="22" fill="${ref('sheen')}"/>
 </svg>`
}
