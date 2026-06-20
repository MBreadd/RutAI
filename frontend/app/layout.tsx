import { AppProvider } from '@/context/RoleContext';
import Header from '@/components/layout/Header';
import './globals.css';

export const metadata = {
  title: 'Autoevaluación IA - MVP',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      {/* Las clases de diseño global y el gradiente ahora viven aquí */}
      <body className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 min-h-screen text-slate-800 antialiased bg-fixed">
        <AppProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}