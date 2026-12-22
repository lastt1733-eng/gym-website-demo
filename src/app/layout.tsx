import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/inter/index.css";
import "./globals.css";
export const metadata: Metadata = {title:"Forge Fitness | Gym Demo",description:"A premium strength and conditioning gym website concept."};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
