import { Header } from '../organisms/Header';

export function LandingTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto p-8">{children}</main>
    </div>
  );
}

export default LandingTemplate;
