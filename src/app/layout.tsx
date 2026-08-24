import { iranYekan } from "./fonts";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={iranYekan.variable}>
        {children}
      </body>
    </html>
  );
}