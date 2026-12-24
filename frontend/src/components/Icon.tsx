import type { ReactNode } from 'react'

const icons = {
  down: <path d="M12 4v11m-5-4 5 5 5-5M5 20h14" />,
  check: <path d="m5 12 5 5 9-10" />,
  school: <path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6M12 9.5v.5" />,
  medal: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-1.5 7 5-3 5 3-1.5-7M10 9l1.5 1.5L14 8" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9S9 6 12 3" />
    </>
  ),
  code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />,
  book: <path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2v14" />,
  send: <path d="M21 4 3 11l6 2.5L11.5 20 21 4 9 13.5" />,
  chat: (
    <>
      <path d="M4 5h16v11h-9l-5 4v-4H4z" />
      <path d="M8.5 10.5v.1M12 10.5v.1M15.5 10.5v.1" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5c.6-4 3.5-6 7.5-6s6.9 2 7.5 6" />
    </>
  ),
  tag: <path d="M4 4h8l8.5 8.5-8 8L4 12zM8 8v.1" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.400 1.400M17.3 17.3l1.400 1.400M18.7 5.3l-1.400 1.400M6.7 17.3l-1.400 1.400" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />,
  phone: (
    <path d="M5 3h4l2 5-2.5 2a12 12 0 0 0 5.5 5.5l2-2.5 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 7 9-7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c5-5 7-8 7-11a7 7 0 0 0-14 0c0 3 2 6 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  in: <path d="M5 10v9M5 5.5v.1M10 19v-9m0 5c0-6 9-7 9-1v5" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7v.1" />
    </>
  ),
  up: <path d="M12 20V5m-6 6 6-6 6 6" />,
  arrowDown: <path d="M12 4v15m-6-6 6 6 6-6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  calc: <path d="M6 3h12v18H6zM9 7h6M9 12v.1M12 12v.1M15 12v.1M9 16v.1M12 16v.1M15 16v.1" />,
  graph: <path d="M4 3v17h17M7 6c2 13 9 13 11 0" />,
  shape: <path d="M4 19 12 4l8 15zM12 4v15" />,
  wave: <path d="M2 12c3-10 7-10 10 0s7 10 10 0" />,
  chart: <path d="M4 20h16M7 16v-5M12 16V6M17 16v-8" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12v.1" />
    </>
  ),
  text: <path d="M4 6h16M4 11h16M4 16h10" />,
  table: <path d="M3 5h18v14H3zM3 10h18M3 14.5h18M10 10v9" />,
  laptop: <path d="M5 5h14v10H5zM2 19h20" />,
  layers: <path d="m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />,
  link: <path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />,
  lock: <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2" />,
  play: <path d="M7 4v16l13-8z" />,
  loop: <path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4" />,
  bug: <path d="M8 9a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zM9.5 5 8 3M14.5 5 16 3M8 10 4 8M8 13H3M8 16l-4 2.5M16 10l4-2M16 13h5M16 16l4 2.5M12 9v10" />,
  branch: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="7" r="2" />
      <path d="M6 7v10M18 9c0 5-12 3-12 8" />
    </>
  ),
  box: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />,
  server: <path d="M4 4h16v7H4zM4 13h16v7H4zM7.5 7.5v.1M7.5 16.5v.1M11 7.5h6M11 16.5h6" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-8 13-8 13 0M15 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2.5 1 3.5 3 3.5 5.5" />
    </>
  ),
  image: <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15.5 9v.1" />,
  form: <path d="M3 4h18v6H3zM6 7v.1M3 14h18M3 19h9" />,
  palette: <path d="M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5-1-2 .5-3.5 2.5-3.5h2c2 0 3-1.5 3-3 0-5-4-9-9-9zM7.5 12v.1M9.5 7.5v.1M14.5 7.5v.1" />,
  grid: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  mobile: <path d="M7 2.5h10v19H7zM11 18.5h2" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
} satisfies Record<string, ReactNode>

type IconName = keyof typeof icons

/** Belgi nomi bazadan keladi, shuning uchun noma’lum nom ham bo‘lishi mumkin. */
export function Icon({ name }: { name: IconName | (string & {}) }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
      {icons[name as IconName] ?? icons.check}
    </svg>
  )
}
