function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#fff' }}>
      <svg
        width="320"
        height="320"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Ears */}
        <path d="M95 130 L75 70 L125 105 Z" stroke="#111" strokeWidth="2.5" fill="white" />
        <path d="M225 130 L245 70 L195 105 Z" stroke="#111" strokeWidth="2.5" fill="white" />
        {/* Inner ears */}
        <path d="M98 122 L82 82 L118 108 Z" stroke="#111" strokeWidth="1.5" fill="white" />
        <path d="M222 122 L238 82 L202 108 Z" stroke="#111" strokeWidth="1.5" fill="white" />

        {/* Head */}
        <ellipse cx="160" cy="170" rx="90" ry="80" stroke="#111" strokeWidth="2.5" fill="white" />

        {/* Eyes */}
        <ellipse cx="128" cy="158" rx="14" ry="16" stroke="#111" strokeWidth="2.5" fill="white" />
        <ellipse cx="192" cy="158" rx="14" ry="16" stroke="#111" strokeWidth="2.5" fill="white" />
        {/* Pupils */}
        <ellipse cx="128" cy="160" rx="6" ry="10" fill="#111" />
        <ellipse cx="192" cy="160" rx="6" ry="10" fill="#111" />
        {/* Eye shine */}
        <circle cx="131" cy="154" r="2.5" fill="white" />
        <circle cx="195" cy="154" r="2.5" fill="white" />

        {/* Nose */}
        <path d="M154 185 L160 180 L166 185 L160 190 Z" stroke="#111" strokeWidth="2" fill="#111" />

        {/* Mouth */}
        <path d="M160 190 Q148 200 140 197" stroke="#111" strokeWidth="2" fill="none" />
        <path d="M160 190 Q172 200 180 197" stroke="#111" strokeWidth="2" fill="none" />

        {/* Whiskers left */}
        <line x1="60" y1="183" x2="135" y2="188" stroke="#111" strokeWidth="1.8" />
        <line x1="58" y1="196" x2="134" y2="194" stroke="#111" strokeWidth="1.8" />
        <line x1="65" y1="208" x2="136" y2="200" stroke="#111" strokeWidth="1.8" />
        {/* Whiskers right */}
        <line x1="260" y1="183" x2="185" y2="188" stroke="#111" strokeWidth="1.8" />
        <line x1="262" y1="196" x2="186" y2="194" stroke="#111" strokeWidth="1.8" />
        <line x1="255" y1="208" x2="184" y2="200" stroke="#111" strokeWidth="1.8" />

        {/* Body */}
        <path d="M100 230 Q80 280 90 310 Q160 330 230 310 Q240 280 220 230" stroke="#111" strokeWidth="2.5" fill="white" />

        {/* Front paws */}
        <ellipse cx="110" cy="312" rx="22" ry="10" stroke="#111" strokeWidth="2" fill="white" />
        <ellipse cx="210" cy="312" rx="22" ry="10" stroke="#111" strokeWidth="2" fill="white" />
        {/* Paw toes */}
        <path d="M96 308 Q98 302 102 308" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M108 306 Q110 300 114 306" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M120 308 Q122 302 126 308" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M196 308 Q198 302 202 308" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M208 306 Q210 300 214 306" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M220 308 Q222 302 226 308" stroke="#111" strokeWidth="1.5" fill="none" />

        {/* Tail */}
        <path d="M220 295 Q270 270 265 230 Q260 200 240 210 Q230 215 245 230 Q255 245 245 265 Q235 285 215 295" stroke="#111" strokeWidth="2.5" fill="none" />

        {/* Chest fur detail */}
        <path d="M140 245 Q160 255 180 245" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M145 258 Q160 266 175 258" stroke="#111" strokeWidth="1.5" fill="none" />

        {/* Forehead dot */}
        <circle cx="160" cy="130" r="4" stroke="#111" strokeWidth="2" fill="white" />
      </svg>
    </div>
  )
}

export default App
