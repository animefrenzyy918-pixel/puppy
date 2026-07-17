export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-cream-deep/60 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 text-center text-sm text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
        <p className="font-serif text-base text-foreground">The Puppy Playbook</p>
        <p>
          Questions?{" "}
          <a
            href="mailto:hello@thepuppyplaybook.com"
            className="underline decoration-primary/40 underline-offset-4 hover:text-foreground"
          >
            hello@thepuppyplaybook.com
          </a>
        </p>
        <p className="text-xs">© {new Date().getFullYear()} The Puppy Playbook</p>
      </div>
    </footer>
  );
}
