import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">Page not found</p>
        <h1 className="display-1">This floor hasn’t been laid yet.</h1>
        <p className="muted">The page you were looking for doesn’t exist or may have moved.</p>
        <div className="btn-row">
          <Button href="/" arrow>Back to home</Button>
          <Button href="/services/" variant="outline">Flooring services</Button>
        </div>
      </div>
    </section>
  );
}
