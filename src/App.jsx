import { banners } from "./data/banners";
import RewardBanner from "./components/RewardBanner";
import styles from "./App.module.css";

export default function App() {
  return <main>
    <nav className={styles.topbar} aria-label="Banner sections">
      <a className={styles.brand} href="#top"><span>V</span>VELOOP <b>Rewards</b></a>
      <div>{banners.map(({id,title}) => <a key={id} href={`#${id}`}>{title.split(".")[0]}</a>)}</div>
    </nav>
    <header className={styles.intro} id="top">
      <span>FRONTEND DEVELOPMENT TASK 08</span>
      <h1>Rewards & Engagement<br />Banner Redesign</h1>
      <p>Five premium, responsive and reward-focused experiences designed for the VELOOP Rewards platform.</p>
      <div><b>05 Banners</b><b>100% Responsive</b><b>Optimized Assets</b></div>
    </header>
    <section className={styles.list} aria-label="VELOOP reward banners">
      {banners.map((banner,index) => <div className={styles.item} key={banner.id}>
        <div className={styles.number}>0{index + 1} / 05</div>
        <RewardBanner banner={banner} index={index} />
      </div>)}
    </section>
    <section className={styles.notes}>
      <div><span>DESIGN STANDARD</span><h2>Premium fintech, not gaming UI.</h2></div>
      <p>Deep navy surfaces, restrained gold, blue and purple accents, meaningful visuals, accessible controls and subtle interaction across every device.</p>
    </section>
    <footer className={styles.footer}><a className={styles.brand} href="#top"><span>V</span>VELOOP <b>Rewards</b></a><p>Task 08 • Rewards & Engagement Banner Redesign</p></footer>
  </main>;
}
