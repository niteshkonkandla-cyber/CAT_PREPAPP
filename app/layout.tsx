import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b0d14] text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
