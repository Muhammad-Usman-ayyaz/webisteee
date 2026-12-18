import fs from "node:fs";
import path from "node:path";

const EXTS = ["png", "jpg", "jpeg", "webp"];

function findShot(name: string): string | null {
  for (const ext of EXTS) {
    if (fs.existsSync(path.join(process.cwd(), "public", "work", `${name}.${ext}`))) return `/work/${name}.${ext}`;
  }
  return null;
}

/** A browser-style frame showing a project screenshot, or a drawn panel when no screenshot has been added yet. */
export default function WorkShot({ shot, title, stack }: { shot: string; title: string; stack: string[] }) {
  const src = findShot(shot);
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-raised shadow-[0_30px_80px_-40px_rgba(var(--glow),0.5)]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </div>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${title} screenshot`} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <div className="relative grid aspect-[16/10] place-items-center overflow-hidden p-6 text-center">
          <div aria-hidden="true" className="bg-aurora absolute inset-0" />
          <div aria-hidden="true" className="bg-grid absolute inset-0" />
          <div className="relative">
            <p className="font-display text-2xl font-semibold md:text-3xl">{title}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {stack.map((t) => (
                <span key={t} className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
