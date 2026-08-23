import styles from "./RewardBanner.module.css";
export type BannerKind="refer"|"swap"|"bonus"|"captcha"|"exchange";
type Props={id:string;eyebrow:string;title:string;description:string;value:string;cta:string;kind:BannerKind;image:string;index:number;onAction:(label:string)=>void};

export default function RewardBanner(p:Props){return <article id={p.id} className={`${styles.banner} ${styles[p.kind]}`}>
  <div className={styles.copy}>
    <span className={styles.eyebrow}>{p.eyebrow}</span>
    <h2>{p.title}</h2>
    <p>{p.description}</p>
    <div className={styles.value}><i>✓</i>{p.value}</div>
    <button type="button" onClick={()=>p.onAction(p.cta)}>{p.cta}<span>→</span></button>
  </div>
  <div className={styles.visual}>
    <div className={styles.glow}/>
    <div className={styles.imageWindow}><img src={p.image} alt={`${p.title} feature illustration`}/><i className={styles.shine}/></div>
    <span className={styles.particleOne}>✦</span><span className={styles.particleTwo}>•</span><span className={styles.particleThree}>✦</span>
  </div>
</article>}
