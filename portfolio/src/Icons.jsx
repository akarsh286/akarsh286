import React from 'react';
const paths={
  mail:<><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  download:<><path d="M12 3v12m-4-4 4 4 4-4M4.5 16v4h15v-4"/></>,
  location:<><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></>,
  orbit:<><circle cx="12" cy="12" r="6.7"/><ellipse cx="12" cy="12" rx="11" ry="3.7" transform="rotate(-40 12 12)"/></>,
  grid:<><rect x="3.5" y="3.5" width="6" height="6" rx="1.2"/><rect x="14.5" y="3.5" width="6" height="6" rx="1.2"/><rect x="3.5" y="14.5" width="6" height="6" rx="1.2"/><rect x="14.5" y="14.5" width="6" height="6" rx="1.2"/></>,
  github:<><path d="M9 20c-4 .8-4-2-6-2.7m12 4v-3.5a3.1 3.1 0 0 0-.85-2.4c2.85-.33 5.85-1.45 5.85-6.5a5 5 0 0 0-1.35-3.55c.15-.36.6-1.8-.15-3.35 0 0-1.15-.36-3.75 1.35a12.9 12.9 0 0 0-6.8 0C5.3 1.65 4.15 2 4.15 2c-.75 1.55-.3 3-.15 3.35a5 5 0 0 0-1.35 3.55c0 5.05 3 6.17 5.85 6.5A3.1 3.1 0 0 0 7.65 18v3.3" transform="translate(1 0)"/></>,
  copy:<><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V4.5A1.5 1.5 0 0 0 14.5 3h-10A1.5 1.5 0 0 0 3 4.5v10A1.5 1.5 0 0 0 4.5 16H8"/></>,
  menu:<path d="M3 6h18M3 12h18M3 18h18"/>,close:<path d="m5 5 14 14M19 5 5 19"/>,
  plus:<path d="M12 5v14M5 12h14"/>,reset:<><path d="M4 5v5h5"/><path d="M4.7 10a7.5 7.5 0 1 1 1.4 7"/></>,
  check:<path d="m4 12 5 5L20 6"/>,code:<><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
  file:<><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h4M9 11h6m-6 4h6"/></>
};
export function Icon({name,size=18}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>}
