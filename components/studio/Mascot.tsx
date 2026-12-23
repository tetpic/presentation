import s from "./studio.module.scss";

export default function Mascot({bird = false}) {
  const color = bird ? "#ffda50" : "#fff3d6";
  return <g id={bird ? "tet" : "pic"} transform={bird?"translate(249 524)":"translate(934 335)"} filter="url(#lift)">
    <g className={bird?s.tetZoom:s.picZoom}>
    <g className={bird?s.breathe:s.work}>
      <g id={bird?"curious":"hatHead"}>
        <path fill={color} d="M-124 -9Q-124 -84 -61 -87Q-8 -91 62 -87Q126 -84 125 -12L124 23Q121 87 54 87L-56 86Q-122 87 -124 25Z"/>
        {bird ? <g className={s.crest}>
          <path fill="#ff5537" d="M-81 -75Q-98 -125 -28 -181Q-19 -187 -24 -175Q-39 -146 -34 -129Q-8 -164 16 -161Q23 -160 16 -149Q7 -129 11 -118Q43 -145 55 -141Q62 -140 52 -128L45 -106Q75 -130 90 -121L75 -97Q124 -116 114 -103Q88 -86 77 -68Q70 -58 -6 -60Q-72 -59 -81 -75Z"/>
          <path d="M-59 -112q-5 19 4 29m15 -26q-5 17 4 28m18 -25q-5 18 2 26m21 -22v21m21 -18l-4 17m25 -15 -5 14m21 -13 -5 12" fill="none" strokeWidth="4"/>
        </g> : <g>
          <path fill="#426ae1" d="M-95 -78Q-98 -134 -43 -135Q92 -144 94 -83Z"/>
          <path fill="#6189ff" d="M-110 -68Q-118 -102 -88 -103L96 -100Q125 -99 111 -66Q95 -55 -95 -60Z"/>
          <path fill="none" strokeWidth="4" d="M-58 -114l5 -11m32 12 3 -12m32 14 2 -13m29 12 -3 -10m-128 47 3 13m20 -12 3 12m22 -11 2 12m24 -12v13m25 -13 -2 13m26 -13 -2 12m22 -12 -2 12m22 -13 -3 12"/>
        </g>}
        <g id={bird?"tetLook":"picLook"} strokeWidth="7" fill="none">
          <g className={bird?s.blink:s.wink}>
            {bird ? [-61,61].map(x=><g key={x} transform={`translate(${x} 0)`}>
              <path d="M-26 -18Q0 -5 26 -19"/>
              <path fill="#201c20" d="M-3 -11L-3 30L9 7L2 -11Z"/>
            </g>) : <>
              <path d="M-85 35Q-99 10 -93 -24Q-40 -30 -42 -2Q-43 19 -94 17M87 -23Q36 -30 35 0Q35 27 86 22"/>
              <g id="pupils" fill="#201c20" stroke="none"><g id="scan"><ellipse cx="-68" cy="-4" rx="6" ry="9"/><ellipse cx="63" cy="-4" rx="6" ry="9"/></g></g>
            </>}
          </g>
          {bird ? <g strokeWidth="5" fill="#ff8838">
            <path id="tongue" fill="#ff625c" strokeWidth="4" transform="scale(0)"
              d="M-10 -6Q5 -9 19 -4Q24 -1 18 2L-10 6Z"/>
            <path id="upperBeak" d="M-12 0L-12 -18Q8 -15 24 0Z"/>
            <path id="lowerBeak" d="M-12 0L24 0Q8 15 -12 18Z"/>
          </g> : <path d="M-5 -21Q-10 4 -3 23"/>}
        </g>
      </g>
    </g>
    </g>
  </g>
}
