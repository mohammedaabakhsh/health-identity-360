import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "الهوية الصحية 360 | رعاية لا تنقطع",
  description: "هوية صحية موحّدة تربط الفرد والجهات الصحية والأهل والطوارئ بصلاحيات واضحة.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
