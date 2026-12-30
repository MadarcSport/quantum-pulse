import Image from "next/image";
import { AnimatedEbookPreview } from "./animated-ebook-preview";
import { HeroSection3 } from "../components/hero-section-3";
import { EbookRequestForm } from "./ebook-request-form";
import { getNewsletterConfig } from "./ebook-request-config";
import styles from "./page.module.css";

const recommendedBooks = [
  {
    title: "Quantum Physics for Beginners",
    cover: "https://res.cloudinary.com/db7i9febj/image/upload/v1798656096/Quantum_Physics_for_Beginners_ubmpet.avif",
    level: "Beginner",
    description:
      "Start with the physics behind quantum computing, from wave-particle duality to entanglement.",
    url: "https://www.amazon.com/dp/B08YQJD281",
  },
  {
    title: "Quantum Computing for Everyone",
    cover: "https://res.cloudinary.com/db7i9febj/image/upload/v1798656096/Quantum_Computing_for_Everyone_bmr28z.avif",
    level: "Beginner to intermediate",
    description:
      "Follow Chris Bernhardt from bits to qubits and see how quantum gates work together in a circuit.",
    url: "https://www.amazon.com/dp/0262539535",
  },
];

export default function EbookPage() {
  return (
    <main
      style={{ padding: "32px 24px 48px", maxWidth: 1180, margin: "0 auto" }}
    >
      <HeroSection3
        title="Quantum Ebook"
        description="Explore the ebook preview and learning resources for quantum computing stocks."
      >
        <div className={styles.bannerWrap}>
          <Image
            src="https://res.cloudinary.com/db7i9febj/image/upload/v1798408996/Quantum-pulse-222_ys8ctc.png"
            alt="Quantum ebook preview banner"
            fill
            sizes="100vw"
            className={styles.bannerImage}
            unoptimized
          />
        </div>
        <AnimatedEbookPreview />
        <EbookRequestForm newsletterEnabled={getNewsletterConfig() !== null} />
      </HeroSection3>
      <section className={styles.reading} aria-labelledby="reading-title">
        <h2 id="reading-title">Continue Your Quantum Journey</h2>
        <div className={styles.books}>
          {recommendedBooks.map((book) => (
            <article key={book.url} className={styles.book}>
              <Image
                className={styles.cover}
                src={book.cover}
                alt=""
                width={110}
                height={165}
                unoptimized
              />
              <span>{book.level}</span>
              <h3>{book.title}</h3>
              <p>{book.description}</p>
              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View on Amazon: ${book.title} (opens in a new tab)`}
              >
                View on Amazon <span aria-hidden="true">&#8599;</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
