import { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { HiOutlineShieldCheck } from "react-icons/hi2";
import styles from "./RewardBanner.module.css";

export default function RewardBanner({ banner, index }) {
  const [pressed, setPressed] = useState(false);

  const openFeature = () => {
    setPressed(true);
    window.setTimeout(() => setPressed(false), 260);
    window.open(banner.route, "_blank", "noopener,noreferrer");
  };

  return (
    <article id={banner.id} className={`${styles.banner} ${styles[banner.theme]}`}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}><Sparkles size={14} aria-hidden="true" />{banner.eyebrow}</span>
        <h2>{banner.title}</h2>
        <p>{banner.description}</p>
        <div className={styles.value}><Check size={15} aria-hidden="true" />{banner.value}</div>
        <button className={pressed ? styles.pressed : ""} type="button" onClick={openFeature} aria-label={`${banner.cta} - opens VELOOP Rewards`}>
          {banner.cta}<span><ArrowRight size={18} aria-hidden="true" /></span>
        </button>
        <small><HiOutlineShieldCheck aria-hidden="true" /> Eligible rewards follow platform rules</small>
      </div>
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.glow} />
        <div className={styles.imageWindow}>
          <img src={banner.image} alt="" width="1536" height="768" loading={index > 1 ? "lazy" : "eager"} />
          <i className={styles.shine} />
        </div>
        <i className={styles.particleOne}>✦</i><i className={styles.particleTwo}>•</i><i className={styles.particleThree}>✦</i>
      </div>
    </article>
  );
}
