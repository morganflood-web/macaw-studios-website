import { site } from "@/lib/site";

export function SocialLinks({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-white hover:text-white/70" : "text-[#111] hover:text-[#5c5757]";
  return (
    <ul className="flex items-center justify-center gap-3">
      {site.socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className={`block p-1 ${color}`}
          >
            <SocialIcon name={social.name} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function SocialIcon({ name }: { name: string }) {
  const props = {
    viewBox: "0 0 24 24",
    className: "h-[18px] w-[18px]",
    fill: "currentColor",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "YouTube":
      return (
        <svg {...props}>
          <path d="M23.5 6.2a4 4 0 0 0-2.8-2.8C18.8 3 12 3 12 3s-6.8 0-8.7.4A4 4 0 0 0 .5 6.2 41 41 0 0 0 0 12a41 41 0 0 0 .5 5.8 4 4 0 0 0 2.8 2.8C5.2 21 12 21 12 21s6.8 0 8.7-.4a4 4 0 0 0 2.8-2.8A41 41 0 0 0 24 12a41 41 0 0 0-.5-5.8zM9.8 15.5v-7l6.3 3.5-6.3 3.5z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...props}>
          <path d="M12 7.2A4.8 4.8 0 1 0 16.8 12 4.8 4.8 0 0 0 12 7.2zm0 7.9A3.1 3.1 0 1 1 15.1 12 3.1 3.1 0 0 1 12 15.1zM17.8 6.7a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1zM21.5 7.1a6.3 6.3 0 0 0-1.7-4.4 6.3 6.3 0 0 0-4.4-1.7C14.1 1 9.9 1 8.6 1a6.3 6.3 0 0 0-4.4 1.7A6.3 6.3 0 0 0 2.5 7.1C2.4 8.4 2.4 12.6 2.5 13.9a6.3 6.3 0 0 0 1.7 4.4 6.3 6.3 0 0 0 4.4 1.7c1.3.1 5.5.1 6.8 0a6.3 6.3 0 0 0 4.4-1.7 6.3 6.3 0 0 0 1.7-4.4c.1-1.3.1-5.5 0-6.8zm-1.8 8.2a3.6 3.6 0 0 1-2 2 5.9 5.9 0 0 1-2 .4c-1.2.1-4.8.1-6 0a5.9 5.9 0 0 1-2-.4 3.6 3.6 0 0 1-2-2 5.9 5.9 0 0 1-.4-2c-.1-1.2-.1-4.8 0-6a5.9 5.9 0 0 1 .4-2 3.6 3.6 0 0 1 2-2 5.9 5.9 0 0 1 2-.4c1.2-.1 4.8-.1 6 0a5.9 5.9 0 0 1 2 .4 3.6 3.6 0 0 1 2 2 5.9 5.9 0 0 1 .4 2c.1 1.2.1 4.8 0 6a5.9 5.9 0 0 1-.4 2z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg {...props}>
          <path d="M14.5 8.5V6.8c0-.7.5-1 1.1-1h1.4V3h-2.4C11.8 3 10.5 4.6 10.5 6.6v1.9H8.5V12h2v9h3.5v-9h2.3l.4-3.5h-2.7z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg {...props}>
          <path d="M14.8 3c.5 2.4 1.9 4 4.2 4.4v2.4a7.2 7.2 0 0 1-4.1-1.3v6.3a6.3 6.3 0 1 1-6.3-6.3c.3 0 .6 0 .9.1v2.6a3.7 3.7 0 1 0 2.6 3.5V3h2.7z" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M17.6 3H20.5l-6.7 7.7L21.5 21h-5.6l-4.4-5.8L6.4 21H3.4l7.2-8.2L2.7 3h5.7l4 5.3L17.6 3zm-1 16.2h1.6L7.5 4.7H5.8l10.8 14.5z" />
        </svg>
      );
  }
}
