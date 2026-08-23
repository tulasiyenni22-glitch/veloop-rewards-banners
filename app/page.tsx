"use client";
import RewardBanner, { BannerKind } from "../components/RewardBanner/RewardBanner";

const banners:Array<{id:string;eyebrow:string;title:string;description:string;value:string;cta:string;kind:BannerKind;image:string}>=[
  {id:"refer",eyebrow:"REFER & EARN",title:"Invite Friends. Earn Rewards.",description:"Invite your friends to VELOOP Rewards and unlock exciting rewards when they complete eligible activities.",value:"Share • Connect • Get rewarded",cta:"Refer & Earn",kind:"refer",image:"/approved/invite-friends.png"},
  {id:"swap",eyebrow:"SMART CONVERSION",title:"Swap Center",description:"Convert eligible reward balances between supported platform currencies and manage your rewards more efficiently.",value:"VE ⇄ Supported balances",cta:"Open Swap Center",kind:"swap",image:"/approved/swap-center.png"},
  {id:"captcha",eyebrow:"TASK-BASED REWARDS",title:"Captcha Tasks",description:"Complete available captcha tasks accurately and earn rewards for eligible submissions under platform rules.",value:"Task → Verification → Reward",cta:"Start Task",kind:"captcha",image:"/approved/captcha-tasks.png"},
  {id:"exchange",eyebrow:"REWARD CONVERSION",title:"Exchange Center",description:"Convert eligible Gems into VEs through a simple, secure and guided exchange experience.",value:"Select Gems → Convert → Receive VEs",cta:"Open Exchange Center",kind:"exchange",image:"/approved/exchange-center.png"},
  {id:"bonus",eyebrow:"BONUS VEs",title:"Get Extra VEs",description:"Complete eligible activities and unlock additional VEs through special bonus opportunities and campaigns.",value:"Activities • Check-ins • Bonuses",cta:"Explore Bonus",kind:"bonus",image:"/approved/bonus-ves.png"},
];

export default function Home(){return <main>
  <nav className="topbar"><a className="brand" href="#top"><span className="brandMark">V</span><span>VELOOP <b>Rewards</b></span></a><div className="navLinks">{banners.map(b=><a key={b.id} href={`#${b.id}`}>{b.title.split(".")[0]}</a>)}</div></nav>
  <header className="projectIntro" id="top"><span>FRONTEND DEVELOPMENT TASK 08</span><h1>Rewards & Engagement<br/>Banner Redesign</h1><p>Five premium, responsive and reward-focused experiences designed for the VELOOP Rewards platform.</p><div><b>05 Banners</b><b>100% Responsive</b><b>Optimized Assets</b></div></header>
  <section className="bannerList" aria-label="VELOOP reward banners">{banners.map((banner,index)=><div className="bannerItem" key={banner.id}><div className="bannerNumber">0{index+1} / 05</div><RewardBanner {...banner} index={index+1} onAction={()=>{}}/></div>)}</section>
  <section className="projectNotes"><div><span>DESIGN STANDARD</span><h2>Premium fintech, not gaming UI.</h2></div><p>Deep navy surfaces, restrained gold and purple accents, meaningful visuals, accessible controls and subtle interaction across every device.</p></section>
  <footer><a className="brand" href="#top"><span className="brandMark">V</span><span>VELOOP <b>Rewards</b></span></a><p>Task 08 • Rewards & Engagement Banner Redesign</p></footer>
</main>}
