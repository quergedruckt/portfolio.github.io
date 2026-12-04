// The bare "/" URL only decides which language to send the visitor to, so it gets
// its own minimal root layout (the real site layout lives in app/[lang]/layout.tsx).
export default function RedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>{children}</body>
    </html>
  );
}
