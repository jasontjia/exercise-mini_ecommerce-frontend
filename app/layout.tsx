import "./globals.css";

export const metadata = {
  title: "Mini E-Commerce",
  description: "Frontend mini e-commerce with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
