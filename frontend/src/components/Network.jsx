const nodes = [[144,215],[226,156],[284,259],[365,173],[466,229],[406,333],[253,405],[504,313]]
const links = [
  'M144 215 Q168 76 226 156','M226 156 Q308 72 365 173',
  'M284 259 Q324 114 466 229','M226 156 Q290 170 284 259',
  'M144 215 Q210 175 284 259','M365 173 Q439 92 466 229',
  'M284 259 Q255 317 253 405','M253 405 Q299 323 406 333',
  'M406 333 Q421 228 504 313','M365 173 Q352 264 406 333',
  'M144 215 Q37 354 253 405','M466 229 Q590 194 504 313',
]

export default function Network() {
  return (
    <div className="network" aria-hidden="true">
      <img src="/network.svg" alt="" width="640" height="540" />
      <svg viewBox="0 0 640 540" fill="none">
        <g stroke="currentColor">
          <ellipse cx="320" cy="270" rx="309" ry="94" transform="rotate(-23 320 270)" opacity=".42" strokeDasharray="3 6"/>
          <circle className="orbit" cx="320" cy="270" r="231" strokeDasharray="60 285 18 363" strokeWidth="2"/>
          {links.map((d,i) => (
            <g key={d}>
              <path d={d} opacity=".47"/>
              <path d={d} className="packet" pathLength="100" strokeDasharray="9 91" style={{animationDelay: -i*.37+'s'}}/>
            </g>
          ))}
        </g>
        {nodes.map(([x,y],i) => (
          <g transform={`translate(${x} ${y})`} key={x}>
            <circle r="12" className="beacon" stroke="currentColor" style={{animationDelay: -i*.6+'s'}}/>
            <circle r="8" fill="#042322" stroke="currentColor"/>
            <circle r="4" fill="white" className="hotspot"/>
          </g>
        ))}
      </svg>
    </div>
  )
}
