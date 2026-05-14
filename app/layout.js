import { DM_Mono } from "next/font/google";

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
});

export const metadata = {
  title: "Never Maind — Content Generator Agent",
  description: "L'AI che lavora al posto tuo. Genera contenuti social per Never Maind.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body className={dmMono.variable} style={{ margin: 0, padding: 0, background: "#080808" }}>
        {children}
      </body>
    </html>
  );
}
