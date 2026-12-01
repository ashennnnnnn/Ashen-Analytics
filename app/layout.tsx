import "./globals.css";
export const metadata = { title: "ASHEN — Gaming. Entertainment. A voice of its own.", description: "VALORANT creator, voice actor and comedy entertainer. Part of KRYON Esports." };
export default function L({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    <link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@500;700;900&family=Ballet:opsz@16..72&family=Manrope:wght@400;500;700&display=swap" rel="stylesheet" />
  </head><body>{children}</body></html>);
}
