export function StaticCoreFallback() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-40"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 400"
        className="w-[min(78vw,520px)] h-[min(78vw,520px)]"
        fill="none"
      >
        <circle cx="200" cy="200" r="165" stroke="#2A2F34" strokeWidth="1.5" strokeDasharray="16 8" />
        <circle cx="200" cy="200" r="132" stroke="#B8BEC4" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="48 18" />
        <circle cx="200" cy="200" r="98" stroke="#929AA3" strokeWidth="1" strokeOpacity="0.4" />
        <polygon
          points="200,136 255,168 255,232 200,264 145,232 145,168"
          stroke="#3DF58A"
          strokeWidth="1.5"
          fill="#171A1D"
          fillOpacity="0.85"
        />
        <polygon points="200,156 238,200 200,244 162,200" stroke="#3DF58A" strokeWidth="1" strokeOpacity="0.65" />
      </svg>
    </div>
  )
}
