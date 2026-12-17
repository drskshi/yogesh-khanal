import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="content" className="grid min-h-[70vh] place-items-center px-6 py-24">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="section-title mt-3 text-ink">This page is not on the site.</h1>
        <p className="mt-4 text-slate">The address does not match a page in this portfolio.</p>
        <div className="mt-6 flex justify-center">
          <Button href="/">Back to the portfolio</Button>
        </div>
      </div>
    </main>
  );
}
