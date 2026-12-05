import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteFrame({
  current,
  children,
}: {
  current: "home" | "releases" | "projects" | "contact";
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header current={current} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
