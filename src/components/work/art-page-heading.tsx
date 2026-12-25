import { ArtVideo } from "./art-video";
import styles from "./art-page-heading.module.css";

export function ArtPageHeading({ kind }: { kind: "work" | "services" }) {
  const work = kind === "work";
  const name = work ? "bonsai" : "capital";
  return <header className={`${styles.heading} container`}>
    <div className={styles.copy}><h1>{work ? <>Work you can<br />look into.</> : <>Design with<br />a clear purpose.</>}</h1><p>{work ? "Different businesses, different requirements. Selected websites, brands and custom interfaces, with the thinking and engineering behind them." : "Design engineering, visual identity and custom web builds, connected from the start. Work with me on a complete product or a focused part of your brand or website."}</p></div>
    <div className={styles.art}><ArtVideo playback="loop" src={`/media/art/${name}.mp4`} poster={`/media/art/${name}-poster.webp`} label={work ? "bonsai animation" : "classical capital animation"} /></div>
  </header>;
}
