
export const metadata = { title: 'JS Gym Portal — Healthcheck', description: 'Deployment & DB check' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body style={{ fontFamily:'system-ui, Segoe UI, Roboto, Arial', margin:0 }}>
      <div style={{ maxWidth: 900, margin:'0 auto', padding: 24 }}>{children}</div>
    </body></html>
  );
}
