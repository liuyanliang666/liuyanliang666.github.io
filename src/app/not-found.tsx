import { Footer } from "@/components";

export default function NotFound() {
  return (
    <>
      <main className="not-found">
        <h1>404</h1>
        <p>The page you are looking for does not exist.</p>
        <a href="/">Back to the homepage</a>
      </main>
      <Footer />
    </>
  );
}
