import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="flex justify-center px-5 py-8">
        <SocialLinks tone="light" />
      </div>
    </footer>
  );
}
