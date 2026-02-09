export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]/90 mt-16">
      <div className="container-page py-10 md:py-12 grid gap-8 md:grid-cols-4 text-sm text-[var(--text-secondary)]">
        <div className="space-y-3">
          <h3 className="text-base font-serif text-[var(--text-primary)]">Han Scents</h3>
          <p className="text-xs">
            Curated Middle Eastern fragrances, bottled memories and stories in gold, glass and
            light.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)] mb-3">
            Contact
          </h4>
          <p>Email: hello@hanscents.com</p>
          <p>Phone: +255 (0) 700 000 000</p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)] mb-3">
            Social
          </h4>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>TikTok</p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)] mb-3">
            Newsletter
          </h4>
          <p className="mb-3">Be first to know about new launches and stories.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-[var(--border)] bg-transparent px-3 py-2 text-xs outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs uppercase tracking-[0.18em]"
            >
              Join
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

