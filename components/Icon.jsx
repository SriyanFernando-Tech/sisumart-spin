const paths = {
 home:'M3 10 12 2l9 8v12H3Z M9 22V11h6v11',
 grid:'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 12h18M12 3v18',
 down:'M5 9l7 7 7-7', right:'M9 5l7 7-7 7',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 21v-2q0-5 7-5t7 5v2',
 people:'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21v-2q0-5 7-5t7 5v2M17 4q6 3 0 7M19 15q4 1 3 6',
 about:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6M12 7v.4',
 search:'M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0ZM17 17l5 5',
 heart:'M12 22 3 13C-3 6 6-1 12 6c6-7 15 0 9 7Z',
 cart:'M1 3h3l3 13h13l3-10H5M10 21a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 21a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20',
 calendar:'M4 4h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M7 1v4m10-4v4M2 9h20',
 wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 2v8m0 4v8M2 12h8m4 0h8M5 5l5.5 5.5m3 3L19 19M5 19l5.5-5.5m3-3L19 5',
 check:'M8 5H4v17h16V5h-4M8 7V4h2a2 2 0 0 1 4 0h2v3ZM8 14l3 3 6-6',
 gift:'M2 8h20v4H2ZM4 12v10h16V12M12 8v14M12 8C-2 8 8-6 12 8c14 0 4-14 0 0',
 signal:'M4 20v-3m5 3v-7m5 7V9m5 11V4', close:'M6 6l12 12M6 18 18 6'
}
export default function Icon({name}) {
 return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={paths[name]}/></svg>
}
