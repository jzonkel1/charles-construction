// Clean 1.5px line icons, construction-themed. Inherit currentColor.
const base = {
  width: 30,
  height: 30,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const Icon = ({ name, ...props }) => {
  const paths = {
    home: (
      <>
        <path d="M3 11.5 12 4l9 7.5" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
    reno: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V8l7-4 7 4v13" />
        <path d="M9 21v-6h6v6" />
        <path d="M14.5 3.5l2.5 2.5-1.6 1.6-2.5-2.5z" />
      </>
    ),
    building: (
      <>
        <path d="M4 21V4h10v17" />
        <path d="M14 9h6v12" />
        <path d="M7 8h4M7 12h4M7 16h4M17 13h0M17 17h0" />
        <path d="M3 21h18" />
      </>
    ),
    buildout: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V6h9v15" />
        <path d="M14 11h5v10" />
        <path d="M8 21v-5h3v5" />
        <path d="M8 9h3" />
      </>
    ),
    remodel: (
      <>
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6 2 2 6-6a4 4 0 0 0 5.4-5.4l-2.3 2.3-2-2z" />
        <path d="M15 15l5 5" />
      </>
    ),
    addition: (
      <>
        <path d="M3 21h18" />
        <path d="M4 21V9l6-3v15" />
        <path d="M10 21V11h7v10" />
        <path d="M14 5v4M12 7h4" />
      </>
    ),
    contract: (
      <>
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M14 3v4h4" />
        <path d="M9 12h6M9 16h6M9 8h2" />
      </>
    ),
    improve: (
      <>
        <path d="M3 21h18" />
        <path d="M6 21V7h12v14" />
        <path d="M6 11h12" />
        <path d="M10 7V3l2-1 2 1v4" />
        <path d="M10 15h0M14 15h0" />
      </>
    ),
    phone: (
      <>
        <path d="M5 4h3l1.6 4.2-2 1.4a11 11 0 0 0 5.2 5.2l1.4-2L21 16v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="m3.5 6.5 8.5 6 8.5-6" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    check: <path d="M4 12.5l5 5 11-11" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    quote: (
      <>
        <path d="M9 7c-2.5 0-4 2-4 4.5V18h6v-6H7.5C7.5 9.5 8 8.5 9 8z" />
        <path d="M19 7c-2.5 0-4 2-4 4.5V18h6v-6h-3.5c0-2.5.5-3.5 1.5-4z" />
      </>
    ),
  }
  return (
    <svg {...base} {...props} aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

export default Icon
