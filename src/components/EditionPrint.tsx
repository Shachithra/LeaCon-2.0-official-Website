import { assets } from '../config/site'

/** Nested cut-paper frames form the edition print when photography is unavailable. */
export function EditionPrint() {
  return <figure className="edition-print">
    <div className="print-registration" aria-hidden="true"><i/><i/><i/><i/></div>
    <div className="print-sheet">
      <div className="print-top"><span>LeaCon II</span><span>Edition / 02</span></div>
      <div className="print-image">
        {assets.hero.src ? <img src={assets.hero.src} alt={assets.hero.alt} fetchPriority="high" /> :
          <svg viewBox="0 0 460 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#bed6b7" strokeOpacity=".24"/></pattern>
              <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="m0 4 4-4" stroke="#9cbf9d" strokeWidth=".8"/></pattern>
            </defs>
            <rect width="460" height="420" fill="#144c36"/><rect width="460" height="420" fill="url(#grid)"/>
            <g transform="translate(234 213) rotate(-17) skewX(-11)">
              {Array.from({ length: 29 }, (_, i) => {
                const size = 326 - i * 8.8
                return <g key={i} transform={`translate(${i * .3} ${i * -.85}) rotate(${i * 2.45})`}>
                  <rect x={-size/2} y={-size/2} width={size} height={size} fill={i % 2 ? '#154633' : '#c3d6b4'} stroke="#163f2d" strokeWidth="1.5"/>
                  {i % 2 === 0 && <rect x={-size/2} y={-size/2} width={size} height={size} fill="url(#hatch)"/>}
                </g>
              })}
            </g>
            <g stroke="#e3e9d9" strokeWidth="1.25"><path d="M12 22h18m-9-9v18M430 398h18m-9-9v18"/></g>
          </svg>}
      </div>
      <div className="print-base"><img src="/images/brand/leacon-ii-white.webp" alt="" width="1440" height="231"/><span className="print-bars" aria-hidden="true"/></div>
    </div>
    <figcaption><span>Fig. 01</span> {assets.hero.src ? 'LeaCon II' : 'Edition study'}</figcaption>
  </figure>
}
