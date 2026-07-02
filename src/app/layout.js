import "./globals.css";

export const metadata = {
  title: "Design Agency",
  description: "Creative Design Agency",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
