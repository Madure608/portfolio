const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const IconNetwork = (props) => (
  <svg {...baseProps} {...props}>
    <circle cx="12" cy="12" r="3" />
    <circle cx="4" cy="6" r="2" />
    <circle cx="20" cy="6" r="2" />
    <circle cx="4" cy="18" r="2" />
    <circle cx="20" cy="18" r="2" />
    <path d="M10 11L6 7M14 11L18 7M10 13L6 17M14 13L18 17" />
  </svg>
)

export const IconShield = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M12 3L19 6V11C19 16 15.5 19.5 12 21C8.5 19.5 5 16 5 11V6L12 3Z" />
    <path d="M9 12L11 14L15 10" />
  </svg>
)

export const IconServer = (props) => (
  <svg {...baseProps} {...props}>
    <rect x="4" y="4" width="16" height="6" rx="2" />
    <rect x="4" y="14" width="16" height="6" rx="2" />
    <path d="M7 7H7.01M7 17H7.01" />
  </svg>
)

export const IconTerminal = (props) => (
  <svg {...baseProps} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M7 9L10 12L7 15" />
    <path d="M12 15H17" />
  </svg>
)

export const IconTools = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M14 7L17 4L20 7L17 10" />
    <path d="M14 7L8 13L6 11L12 5" />
    <path d="M6 11L4 13" />
    <path d="M12 5L10 3" />
  </svg>
)

export const IconCode = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M8 6L2 12L8 18" />
    <path d="M16 6L22 12L16 18" />
    <path d="M10 20L14 4" />
  </svg>
)

export const IconMail = (props) => (
  <svg {...baseProps} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7L12 13L21 7" />
  </svg>
)

export const IconPhone = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M6 4H9L10 8L8 9C9.5 12 12 14.5 15 16L16 14L20 15V18C20 19 19 20 18 20C10 19 5 14 4 6C4 5 5 4 6 4Z" />
  </svg>
)

export const IconLink = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M10 13A5 5 0 0 1 10 6H7A5 5 0 0 0 7 16H10" />
    <path d="M14 11A5 5 0 0 1 14 18H17A5 5 0 0 0 17 8H14" />
    <path d="M9 12H15" />
  </svg>
)

export const iconMap = {
  network: IconNetwork,
  tools: IconTools,
  code: IconCode,
  mail: IconMail,
  phone: IconPhone,
  github: IconLink,
  linkedin: IconLink,
}

export const Icon = ({ name, className }) => {
  const Component = iconMap[name] || IconNetwork
  return <Component className={className} />
}
