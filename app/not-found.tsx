import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-aurora pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex min-h-[80svh] max-w-page flex-col items-center justify-center px-5 pt-24 text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-4 text-4xl font-semibold md:text-6xl">This page doesn&apos;t exist.</h1>
        <p className="mt-5 max-w-md text-lg text-muted">The link may be old or mistyped. Here are some places to go instead.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" arrow>
            Back to home
          </Button>
          <Button href="/our-work" variant="quiet">
            See our work
          </Button>
        </div>
      </div>
    </section>
  );
}
