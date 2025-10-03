import Header from "./Header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 flex flex-col bg-muted/40 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
