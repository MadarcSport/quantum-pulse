import Image from "next/image";
import { AnimatedEbookPreview } from "./animated-ebook-preview";
import { HeroSection3 } from "../components/hero-section-3";
import { EbookRequestForm } from "./ebook-request-form";
import { getNewsletterConfig } from "./ebook-request-config";
import styles from "./page.module.css";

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
            src="https://res.cloudinary.com/db7i9febj/image/upload/v1783752419/2TRbookCoverMockUp_xceelm.png"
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
    </main>
  );
}
