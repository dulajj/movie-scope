import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "MovieScope",
  description: "Search and save your favorite movies",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link> | <Link href="/favorites">Favorites</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
