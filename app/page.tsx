import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <header>
        <h1>Il sentiero dell'anima</h1>
        <p>Un viaggio verso la consapevolezza</p>
      </header>
      <nav aria-label="Navigazione principale">
        <Link href="/">Home</Link>{" · "}
        <Link href="/articoli">Articoli</Link>{" · "}
        <Link href="/categorie/spiritualita">Spiritualità</Link>{" · "}
        <Link href="/categorie/astrologia">Astrologia</Link>{" · "}
        <Link href="/categorie/cosmologia">Cosmologia</Link>{" · "}
        <Link href="/categorie/natura">Natura</Link>
      </nav>
      <section>
        <h2>Uno spazio di ricerca e consapevolezza</h2>
        <p>
          Questo spazio raccoglierà riflessioni e approfondimenti dedicati al
          mondo interiore, al cielo e alla natura.
        </p>
        <p>Il blog è in fase di costruzione.</p>
      </section>
      <footer><Link href="/admin/login">Accesso amministratrice</Link></footer>
    </main>
  );
}
