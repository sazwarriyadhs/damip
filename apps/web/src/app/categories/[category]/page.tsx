import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, ArrowUpRight, Activity, BarChart3, Database, ShieldCheck
} from "lucide-react";

const categories = {
  rifle: {
    name: "Rifle",
    image: "/images/categories/rifle.jpg",
    focus: "Price Volatility Intelligence",
    description: "Price movement and cross-market spread analysis.",
    dimensions: ["Price movement","Cross-market spread","Historical volatility","Price distribution"],
  },
  pistol: {
    name: "Pistol",
    image: "/images/categories/pistol.jpg",
    focus: "Liquidity Intelligence",
    description: "Trading activity and liquidity indicators.",
    dimensions: ["Trading activity","Market depth","Price distribution","Liquidity indicators"],
  },
  awp: {
    name: "AWP",
    image: "/images/categories/awp.jpg",
    focus: "Premium Valuation Intelligence",
    description: "Premium pricing and market variance analysis.",
    dimensions: ["Premium price variance","Reference valuation","Price range analysis","Market positioning"],
  },
  knife: {
    name: "Knife",
    image: "/images/categories/knife.jpg",
    focus: "Rarity & Premium Intelligence",
    description: "Collectible rarity, pattern, phase, and float analysis.",
    dimensions: ["Rarity classification","Pattern and phase","Float value","Premium valuation"],
  },
  gloves: {
    name: "Gloves",
    image: "/images/categories/gloves.jpg",
    focus: "Wear & Collectible Intelligence",
    description: "Wear condition and collectible market analysis.",
    dimensions: ["Wear condition","Float value","Collectible attributes","Price distribution"],
  },
  stickers: {
    name: "Stickers",
    image: "/images/categories/stickers.jpg",
    focus: "Rarity & Collection Intelligence",
    description: "Rarity, collection, and supply analysis.",
    dimensions: ["Rarity classification","Collection analysis","Supply indicators","Collectible valuation"],
  },
};

type CategorySlug = keyof typeof categories;

export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!Object.prototype.hasOwnProperty.call(categories, category)) {
    notFound();
  }

  const item = categories[category as CategorySlug];

  return (
    <main className="category-workspace">
      <div className="category-breadcrumb">
        <Link href="/"><ArrowLeft size={15}/> Market Overview</Link>
        <span>/</span>
        <span>{item.name} Intelligence</span>
      </div>

      <section className="category-hero">
        <div className="category-hero-image">
          <img src={item.image} alt={`${item.name} CS2 assets`} />
          <div className="category-hero-shade"/>
          <span className="category-hero-tag">DAMIP CATEGORY INTELLIGENCE</span>
        </div>
        <div className="category-hero-content">
          <div className="category-eyebrow"><span/>{item.name.toUpperCase()} MARKET INTELLIGENCE</div>
          <h1>{item.name} Intelligence</h1>
          <h2>{item.focus}</h2>
          <p>{item.description}</p>
          <div className="category-status"><ShieldCheck size={15}/> SIMULATED ENVIRONMENT</div>
        </div>
      </section>

      <section className="category-intelligence-section">
        <div className="category-section-heading">
          <div>
            <span className="category-section-label">ANALYTICS FRAMEWORK</span>
            <h2>Intelligence dimensions</h2>
            <p>Analysis dimensions planned for this asset category</p>
          </div>
          <span className="category-demo-badge">DEVELOPMENT</span>
        </div>

        <div className="category-dimension-grid">
          {item.dimensions.map((dimension, index) => (
            <article className="category-dimension-card" key={dimension}>
              <div className="category-dimension-icon">
                {index % 2 === 0 ? <BarChart3 size={19}/> : <Activity size={19}/>}
              </div>
              <span>ANALYSIS {String(index + 1).padStart(2,"0")}</span>
              <h3>{dimension}</h3>
              <p>Awaiting validated market data and intelligence integration.</p>
              <div className="category-dimension-status">NOT YET ACTIVE</div>
            </article>
          ))}
        </div>
      </section>

      <section className="category-data-notice">
        <Database size={20}/>
        <div>
          <strong>Intelligence engine integration</strong>
          <p>This category workspace is currently a framework. Live analytics, historical datasets, and verified market signals are not yet available.</p>
        </div>
      </section>

      <div className="category-back-link">
        <Link href="/"><ArrowLeft size={15}/> Back to Market Overview</Link>
        <Link href="/workspace/price-intelligence">Open Price Intelligence <ArrowUpRight size={15}/></Link>
      </div>
    </main>
  );
}