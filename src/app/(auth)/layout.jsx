import ThemeProvider from "@/components/theme-provider";

export default function AuthLayout({ children }) {
  return (
    <ThemeProvider>
      <div style={{
        background: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
        minHeight: "100vh",
      }}>
        {children}
      </div>
    </ThemeProvider>
  );
}
