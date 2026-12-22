import { Link } from "react-router";
import { PAGES } from "../content/pages";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.notFound);

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="h1 max-w-3xl">Tahle stránka se ztratila jako kapesné v pátek večer</h1>
      <Link to="/" className="btn btn-primary mt-8">
        Zpět na úvod
      </Link>
    </section>
  );
}
