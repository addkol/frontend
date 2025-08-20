import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "OpenEdu",
  description: "Онлайн-обучение: курсы и программы",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-gray-50 text-gray-900">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
