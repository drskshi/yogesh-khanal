"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="content" className="grid min-h-[70vh] place-items-center px-6 py-24">
      <div className="max-w-md text-center">
        <p className="eyebrow">Error</p>
        <h1 className="section-title mt-3 text-ink">This page could not be displayed.</h1>
        <p className="mt-4 text-slate">
          Something interrupted the page. You can try loading it again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-on-accent"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
