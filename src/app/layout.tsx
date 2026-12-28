import type { Metadata } from "next";
import "./globals.css";
import "./rush.css";

export const metadata: Metadata = {
  title: "POLA RUSH",
  metadataBase: new URL("https://pola-rush-web.vercel.app"),
  icons: {icon:"/icon.png"},
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>;
}
