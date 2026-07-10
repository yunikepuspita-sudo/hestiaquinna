import { profile, footerLinks } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 py-16 text-center">
      <p className="font-display text-2xl font-bold gradient-text">
        {profile.slogan}
      </p>
      <p className="mx-auto mt-4 max-w-md text-sm text-ice/60">
        {profile.name}&apos;s scientific journey — a living record from school
        science to the observatory, and everything in between.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-ice/50">
        {footerLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="transition hover:text-aurora"
          >
            {link.label}
          </a>
        ))}
      </div>

      <p className="mt-10 font-mono text-[11px] text-ice/30">
        {profile.domain} · © {profile.name}. Built as a digital scientific identity.
      </p>
    </footer>
  );
}
