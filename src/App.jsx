function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#fff' }}>
      <svg
        width="360"
        height="380"
        viewBox="0 0 360 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Ears — rounded, slightly inward */}
        <path d="M108 118 Q90 78 118 88 Q126 98 130 114 Z" stroke="#111" strokeWidth="2.5" fill="white" />
        <path d="M252 118 Q270 78 242 88 Q234 98 230 114 Z" stroke="#111" strokeWidth="2.5" fill="white" />
        <path d="M112 114 Q98 86 120 94 Q126 102 128 112 Z" stroke="#111" strokeWidth="1.5" fill="white" />
        <path d="M248 114 Q262 86 240 94 Q234 102 232 112 Z" stroke="#111" strokeWidth="1.5" fill="white" />

        {/* Head — broad and square, jaguar is stocky */}
        <path d="M96 170 Q92 130 108 112 Q130 96 180 94 Q230 96 252 112 Q268 130 264 170 Q268 200 252 220 Q230 240 180 242 Q130 240 108 220 Q92 200 96 170 Z" stroke="#111" strokeWidth="2.5" fill="white" />

        {/* Brow ridge lines — strong brow */}
        <path d="M118 148 Q136 140 152 146" stroke="#111" strokeWidth="2" fill="none" />
        <path d="M242 148 Q224 140 208 146" stroke="#111" strokeWidth="2" fill="none" />

        {/* Eyes — wide set, slightly almond */}
        <path d="M118 162 Q134 150 150 162 Q134 176 118 162 Z" stroke="#111" strokeWidth="2.5" fill="white" />
        <path d="M210 162 Q226 150 242 162 Q226 176 210 162 Z" stroke="#111" strokeWidth="2.5" fill="white" />
        {/* Pupils */}
        <ellipse cx="134" cy="162" rx="7" ry="10" fill="#111" />
        <ellipse cx="226" cy="162" rx="7" ry="10" fill="#111" />
        {/* Eye shine */}
        <circle cx="138" cy="157" r="2.5" fill="white" />
        <circle cx="230" cy="157" r="2.5" fill="white" />

        {/* Nose — wide, flat */}
        <path d="M166 196 Q180 188 194 196 Q188 206 180 208 Q172 206 166 196 Z" stroke="#111" strokeWidth="2" fill="#111" />
        {/* Nose bridge line */}
        <line x1="180" y1="170" x2="180" y2="190" stroke="#111" strokeWidth="1.5" />

        {/* Mouth */}
        <path d="M180 208 Q164 220 154 216" stroke="#111" strokeWidth="2" fill="none" />
        <path d="M180 208 Q196 220 206 216" stroke="#111" strokeWidth="2" fill="none" />

        {/* Whisker dots */}
        <circle cx="152" cy="204" r="2" fill="#111" />
        <circle cx="152" cy="213" r="2" fill="#111" />
        <circle cx="152" cy="222" r="2" fill="#111" />
        <circle cx="208" cy="204" r="2" fill="#111" />
        <circle cx="208" cy="213" r="2" fill="#111" />
        <circle cx="208" cy="222" r="2" fill="#111" />

        {/* Whiskers */}
        <line x1="54" y1="202" x2="146" y2="206" stroke="#111" strokeWidth="1.8" />
        <line x1="52" y1="214" x2="146" y2="214" stroke="#111" strokeWidth="1.8" />
        <line x1="56" y1="226" x2="146" y2="221" stroke="#111" strokeWidth="1.8" />
        <line x1="306" y1="202" x2="214" y2="206" stroke="#111" strokeWidth="1.8" />
        <line x1="308" y1="214" x2="214" y2="214" stroke="#111" strokeWidth="1.8" />
        <line x1="304" y1="226" x2="214" y2="221" stroke="#111" strokeWidth="1.8" />

        {/* Face rosette spots — jaguar's signature marking */}
        {/* Left cheek rosette */}
        <path d="M116 182 Q122 176 128 182 Q122 188 116 182 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="122" cy="182" r="2" fill="#111" />
        {/* Right cheek rosette */}
        <path d="M232 182 Q238 176 244 182 Q238 188 232 182 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="238" cy="182" r="2" fill="#111" />
        {/* Forehead spots */}
        <circle cx="160" cy="126" r="3.5" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="180" cy="118" r="3" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="200" cy="126" r="3.5" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="160" cy="126" r="1.2" fill="#111" />
        <circle cx="180" cy="118" r="1.2" fill="#111" />
        <circle cx="200" cy="126" r="1.2" fill="#111" />

        {/* Body — muscular, low and wide */}
        <path d="M112 250 Q86 300 94 344 Q180 364 266 344 Q274 300 248 250" stroke="#111" strokeWidth="2.5" fill="white" />

        {/* Body rosettes */}
        {/* Left side */}
        <path d="M104 272 Q112 264 120 272 Q114 280 104 272 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="112" cy="272" r="2" fill="#111" />
        <path d="M100 296 Q108 288 116 296 Q110 304 100 296 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="108" cy="296" r="2" fill="#111" />
        {/* Center */}
        <path d="M162 258 Q172 250 182 258 Q174 268 162 258 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="172" cy="258" r="2" fill="#111" />
        <path d="M158 282 Q168 274 178 282 Q170 292 158 282 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="168" cy="282" r="2" fill="#111" />
        {/* Right side */}
        <path d="M240 272 Q248 264 256 272 Q250 280 240 272 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="248" cy="272" r="2" fill="#111" />
        <path d="M244 296 Q252 288 260 296 Q254 304 244 296 Z" stroke="#111" strokeWidth="1.5" fill="none" />
        <circle cx="252" cy="296" r="2" fill="#111" />

        {/* Front paws — big and wide */}
        <ellipse cx="116" cy="346" rx="26" ry="11" stroke="#111" strokeWidth="2" fill="white" />
        <ellipse cx="244" cy="346" rx="26" ry="11" stroke="#111" strokeWidth="2" fill="white" />
        {/* Paw toes */}
        <path d="M98 342 Q100 335 105 342" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M112 340 Q114 333 119 340" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M126 342 Q128 335 133 342" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M226 342 Q228 335 233 342" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M240 340 Q242 333 247 340" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M254 342 Q256 335 261 342" stroke="#111" strokeWidth="1.5" fill="none" />

        {/* Tail — thick, with ring spots */}
        <path d="M250 328 Q298 306 296 266 Q294 236 272 244 Q260 250 276 264 Q286 278 278 298 Q268 316 248 328" stroke="#111" strokeWidth="2.5" fill="none" />
        {/* Tail rings */}
        <path d="M284 256 Q292 252 294 260" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M280 272 Q289 268 290 276" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M272 286 Q280 282 282 290" stroke="#111" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  )
}

export default App
