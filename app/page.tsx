export default function HomePage() {
  return (
    <main>
      <header>
        <h1>Il sentiero dell'anima</h1>
        <p>Un viaggio verso la consapevolezza</p>
      </header>
      <nav aria-label="Navigazione principale">
        <a href="/">Home</a>{" · "}
        <a href="/articoli">Articoli</a>{" · "}
        <a href="/categorie/spiritualita">Spiritualità</a>{" · "}
        <a href="/categorie/astrologia">Astrologia</a>{" · "}
        <a href="/categorie/cosmologia">Cosmologia</a>{" · "}
        <a href="/categorie/natura">Natura</a>
      </nav>
      <section>
        <h2>Uno spazio di ricerca e consapevolezza</h2>
        <p>
          Questo spazio raccoglierà riflessioni e approfondimenti dedicati al
          mondo interiore, al cielo e alla natura.
        </p>
        <p>Il blog è in fase di costruzione.</p>
      </section>
      <footer><a href="/admin/login">Accesso amministratrice</a></footer>
    </main>
  );
}
