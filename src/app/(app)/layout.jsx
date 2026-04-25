import ThemeProvider from "@/components/theme-provider";
import AppHeader from "@/components/app-header";
import BottomNav from "@/components/bottom-nav";

export default function AppLayout({ children }) {
  return (
    <ThemeProvider>
      <div style={{
        background: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
        minHeight: "100vh",
      }}>
        <AppHeader />
        <div style={{ paddingBottom: 64 }}>{children}</div>
        <BottomNav />
      </div>
    </ThemeProvider>
  );
}
