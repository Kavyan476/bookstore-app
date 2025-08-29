
import "../src/app/globals.css";
import Providers from "../components/Providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen font-sans">
        <div className="w-full min-h-screen flex flex-col">
          <header className="w-full py-4 px-4 bg-white shadow text-center">
            <h1 className="text-2xl font-bold tracking-tight">Bookscope</h1>
          </header>
          <main className="flex-1 w-full">
            <Providers>{children}</Providers>
          </main>
        </div>
      </body>
    </html>
  );
}
