import "@fontsource/cmu-serif/500.css";
import "@fontsource/cmu-serif/500-italic.css";
import "@fontsource/cmu-serif/700.css";
import "@fontsource/cmu-serif/700-italic.css";
import "./globals.css";

export const metadata = {
  title: "Aashish Vishavkarma – Senior Android Engineer",
  description: "Senior Android Engineer with 5+ years of experience in fintech, telecom, and e-commerce.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
