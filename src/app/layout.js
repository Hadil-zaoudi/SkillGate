import "./globals.css";
import { Providers } from "./providers";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata = {
  title: "Knowlo",
  description: "Knowlo Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body>
        <Providers>{children}</Providers>
       {/*  <SpeedInsights /> */}
      </body>
    </html>
  );
}
