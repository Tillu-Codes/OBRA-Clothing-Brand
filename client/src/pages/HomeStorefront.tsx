import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import ProductScene from "@/components/three/ProductScene";
import { craftImages, formatPrice, lookbook, products, Product } from "@/content/catalog";
import "../obra.css";

type BagLine = { key: string; product: Product; size: string };

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`wordmark${footer ? " wordmark-footer" : ""}`} href="#top" aria-label="OBRA home">
      <span className="wordmark-o">O<span className="wordmark-seam" /></span><span>BRA</span>
    </a>
  );
}

function QuickView({
  product,
  onClose,
  onAdd,
}: {
  product: Product;
  onClose: () => void;
  onAdd: (product: Product, size: string) => void;
}) {
  const [size, setSize] = useState(product.sizes.includes("M") ? "M" : product.sizes[0]);
  return (
    <motion.div
      className="modal-scrim"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.section
        className="quick-view"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        initial={{ y: 22, opacity: 0, scale: 0.985 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 12, opacity: 0, scale: 0.99 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="icon-button quick-close" type="button" onClick={onClose} aria-label="Close product details">
          <X size={19} strokeWidth={1.5} />
        </button>
        <div className="quick-stage">
          <div className="quick-stage-tag"><span className="status-dot" /> 3D OBJECT / {product.color.toUpperCase()}</div>
          <ProductScene src={product.model} className="quick-model" modelScale={2.25} label={`${product.name}, interactive 3D model`} />
          <p className="turn-hint">Move to turn</p>
          <span className="stage-cross stage-cross-one" /><span className="stage-cross stage-cross-two" />
        </div>
        <div className="quick-details">
          <div className="eyebrow">{product.category} <span>—</span> {product.material}</div>
          <h2 id="quick-view-title">{product.name}</h2>
          <p className="quick-price">{formatPrice(product.price)} <span>USD</span></p>
          <p className="quick-description">{product.description}</p>
          <div className="quick-meta"><span>Colour</span><span>{product.color}</span></div>
          <div className="size-heading"><span>Size</span><span className="size-note">Choose your usual size</span></div>
          <div className="size-list" role="group" aria-label="Choose a size">
            {product.sizes.map((option) => (
              <button
                key={option}
                className={`size-option${size === option ? " is-selected" : ""}`}
                type="button"
                onClick={() => setSize(option)}
                aria-pressed={size === option}
              >{option}</button>
            ))}
          </div>
          <button className="button-dark add-button" type="button" onClick={() => onAdd(product, size)}>
            Add to bag <span>{formatPrice(product.price)}</span><ArrowRight size={16} />
          </button>
          <div className="made-note"><span className="status-dot" /> {product.note}</div>
        </div>
      </motion.section>
    </motion.div>
  );
}

function BagDrawer({
  items,
  onClose,
  onRemove,
}: {
  items: BagLine[];
  onClose: () => void;
  onRemove: (key: string) => void;
}) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price, 0);
  return (
    <motion.div className="drawer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="drawer-scrim" aria-label="Close bag" onClick={onClose} />
      <motion.aside
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="drawer-head">
          <div><div className="eyebrow">YOUR EDIT</div><h2 id="bag-title">The bag <span>({items.length})</span></h2></div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close bag"><X size={19} strokeWidth={1.5} /></button>
        </div>
        {items.length === 0 ? (
          <div className="bag-empty"><span className="bag-empty-mark"><ShoppingBag size={23} strokeWidth={1.2} /></span><h3>Nothing here yet.</h3><p>Find the pieces you’ll keep reaching for.</p><button className="text-link" type="button" onClick={onClose}>Explore the edit <ArrowRight size={14} /></button></div>
        ) : (
          <>
            <div className="bag-items">
              {items.map(({ key, product, size }) => (
                <article className="bag-item" key={key}>
                  <div className="bag-thumb"><img src={product.image} alt="" /></div>
                  <div className="bag-item-copy"><p className="bag-item-name">{product.name}</p><p>{product.color} · {size}</p><span>{formatPrice(product.price)}</span></div>
                  <button className="remove-link" type="button" onClick={() => onRemove(key)} aria-label={`Remove ${product.name}`}>Remove</button>
                </article>
              ))}
            </div>
            <div className="drawer-bottom">
              <div className="subtotal-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <p className="shipping-note">Shipping and taxes calculated at checkout.</p>
              <button className="button-dark checkout-button" type="button" disabled>Checkout <ArrowRight size={15} /></button>
              <p className="demo-note">Checkout is not connected in this storefront preview.</p>
            </div>
          </>
        )}
      </motion.aside>
    </motion.div>
  );
}

export default function HomeStorefront() {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProduct(null);
        setBagOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const openProduct = (product: Product) => setActiveProduct(product);
  const addToBag = (product: Product, size: string) => {
    setBag((items) => [...items, { key: `${product.id}-${Date.now()}-${Math.random()}`, product, size }]);
    setActiveProduct(null);
    setBagOpen(true);
  };
  const handleSignup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setJoined(true);
  };
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <div className="announcement"><span>Made with intention. Worn with ease.</span><a href="#our-way">Discover our approach <ArrowUpRight size={12} /></a></div>
      <header className="site-header">
        <button className="icon-button mobile-menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} strokeWidth={1.4} /> : <Menu size={20} strokeWidth={1.4} />}
        </button>
        <nav className={`main-nav main-nav-left${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#collection" onClick={closeMenu}>Shop</a><a href="#journal" onClick={closeMenu}>Journal</a><a href="#our-way" onClick={closeMenu}>Our way</a>
        </nav>
        <Wordmark />
        <div className="header-actions">
          <a className="account-link" href="#newsletter">The letter</a>
          <button className="bag-button" type="button" onClick={() => setBagOpen(true)} aria-label={`Open shopping bag, ${bag.length} items`}>
            Bag <span className="bag-count">{bag.length.toString().padStart(2, "0")}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-index"><span>01</span><i /> THE WINTER EDIT / 2025</div>
            <h1 id="hero-title">Clothes that<br /><em>keep their</em><br />shape.</h1>
            <p className="hero-intro">Thoughtful pieces with a little weight to them. Made to settle in, and stay in rotation.</p>
            <a className="hero-cta" href="#collection"><span>Explore the collection</span><ArrowUpRight size={16} /></a>
            <div className="hero-bottom-note"><span>01 / 06</span><span>Clothing for considered days</span></div>
          </div>
          <div className="hero-stage" aria-label="Interactive overcoat preview">
            <div className="hero-stage-top"><span><i className="status-dot" /> OBJECT STUDY No. 01</span><span>WOOL / 02—25</span></div>
            <div className="stage-ring stage-ring-a" /><div className="stage-ring stage-ring-b" />
            <div className="hero-product-caption"><span>01</span><div><strong>Kiln Overcoat</strong><small>ITALIAN DOUBLE-FACE WOOL</small></div></div>
            <ProductScene src={products[0].model} className="hero-model" modelScale={2.7} label="Move pointer or touch the canvas to turn the Kiln Overcoat" />
            <div className="hero-stage-bottom"><span><span className="turn-cursor">↗</span> MOVE TO TURN</span><a href="#collection">VIEW PIECE <ArrowRight size={13} /></a></div>
            <div className="hero-stamp">OBRA<br /><span>STUDIO / 01</span></div>
          </div>
          <a className="scroll-cue" href="#collection" aria-label="Scroll to the collection"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="collection-section section-pad" id="collection" aria-labelledby="collection-title">
          <div className="section-heading">
            <div><div className="eyebrow">THE OBRA UNIFORM <span>—</span> 01 / 06</div><h2 id="collection-title">The pieces <em>in play.</em></h2></div>
            <p>Easy to wear. Hard to wear out.<br />A considered wardrobe, one good thing at a time.</p>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <motion.article className="product-card" key={product.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}>
                <button className="product-image-button" type="button" onClick={() => openProduct(product)} aria-label={`View ${product.name} in 3D`}>
                  <div className="product-image"><img src={product.image} alt={product.name} loading="lazy" /><span className="product-view-cue">View in 3D <ArrowUpRight size={13} /></span><span className="product-number">0{index + 1}</span></div>
                </button>
                <div className="product-meta"><div><span className="product-category">{product.category}</span><h3><button type="button" onClick={() => openProduct(product)}>{product.name}</button></h3></div><button className="quick-add" type="button" onClick={() => openProduct(product)} aria-label={`Quick view ${product.name}`}><Plus size={17} strokeWidth={1.4} /></button></div>
                <div className="product-submeta"><span>{product.color} <i /></span><span>{formatPrice(product.price)}</span></div>
              </motion.article>
            ))}
          </div>
          <div className="collection-footnote"><span><span className="status-dot" /> MADE IN SMALL RUNS</span><span>Each piece is designed to keep its place.</span><a href="#our-way">Why we make this way <ArrowUpRight size={13} /></a></div>
        </section>

        <section className="lookbook-section" id="journal" aria-labelledby="journal-title">
          <div className="lookbook-heading section-pad"><div><div className="eyebrow">FIELD NOTES / NO. 01</div><h2 id="journal-title">A study in <em>soft structure.</em></h2></div><a className="text-link" href="#our-way">Read the notes <ArrowUpRight size={14} /></a></div>
          <div className="lookbook-rail">
            {lookbook.map((item) => <figure className="lookbook-card" key={item.number}><img src={item.image} alt={item.title} loading="lazy" /><figcaption><span>{item.number} / 05</span><strong>{item.title}</strong><ArrowUpRight size={15} /></figcaption></figure>)}
          </div>
          <div className="rail-note section-pad"><span>WINTER / 25</span><span>SHOT IN NATURAL LIGHT</span><span>DRAG TO DISCOVER <ArrowRight size={13} /></span></div>
        </section>

        <section className="craft-section section-pad" id="our-way" aria-labelledby="craft-title">
          <div className="craft-intro"><div className="eyebrow">LESS, BUT BETTER CONSIDERED</div><h2 id="craft-title">A thing is only<br />as good as its <em>making.</em></h2><p>We start with what a material wants to do. Then we give it a shape worth keeping. Fewer pieces, made with more thought.</p><a className="hero-cta" href="#newsletter"><span>Read our principles</span><ArrowUpRight size={16} /></a><div className="craft-index"><span>02</span><i /> THE WAY WE MAKE</div></div>
          <div className="craft-visuals"><figure className="craft-main"><img src={craftImages[0].image} alt={craftImages[0].alt} loading="lazy" /><figcaption><span>01 / MATERIAL</span><span>Natural fibers, selected for their hand and longevity.</span></figcaption></figure><figure className="craft-detail"><img src={craftImages[1].image} alt={craftImages[1].alt} loading="lazy" /><figcaption>Good work, done slowly.</figcaption></figure><div className="craft-swatch"><img src={craftImages[2].image} alt={craftImages[2].alt} loading="lazy" /><span>TOUCH BEFORE TREND</span></div></div>
        </section>

        <section className="newsletter-section section-pad" id="newsletter" aria-labelledby="newsletter-title">
          <div className="newsletter-marker"><span className="status-dot" /> A LETTER FROM OBRA <span>01 / 04</span></div>
          <div className="newsletter-content"><div><div className="eyebrow">OCCASIONAL NOTES, NEVER NOISE</div><h2 id="newsletter-title">Keep a little<br /><em>room for us.</em></h2></div><div className="newsletter-form-wrap"><p>New pieces, material stories and small things worth knowing. A note every now and then.</p>{joined ? <div className="signup-success"><span><Check size={14} /></span><div><strong>You’re on the list.</strong><small>We’ll write when there’s something worth sharing.</small></div></div> : <form className="signup-form" onSubmit={handleSignup}><label className="sr-only" htmlFor="signup-email">Email address</label><input id="signup-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" required /><button type="submit" aria-label="Join the OBRA letter"><ArrowRight size={17} /></button></form>}<span className="privacy-note">By joining, you agree to receive occasional notes from OBRA. Unsubscribe any time.</span></div></div>
          <div className="newsletter-bottom"><span>STAY CLOSE TO WHAT MATTERS.</span><span>NO SPAM. NO FILLER.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top"><div className="footer-brand"><Wordmark footer /><p>Objects for the everyday.<br />Clothing to keep in good company.</p><a className="footer-mail" href="mailto:studio@obra.studio">studio@obra.studio <ArrowUpRight size={13} /></a></div><div className="footer-links"><div><span>EXPLORE</span><a href="#collection">The collection</a><a href="#journal">Field notes</a><a href="#our-way">Our approach</a></div><div><span>FIND US</span><a href="#journal">Field notes <ArrowUpRight size={12} /></a><a href="#newsletter">The OBRA letter</a><a href="mailto:studio@obra.studio">Get in touch</a></div><div><span>THE SMALL PRINT</span><a href="mailto:studio@obra.studio?subject=Shipping%20question">Shipping questions</a><a href="#our-way">Care and materials</a><a href="mailto:studio@obra.studio?subject=General%20question">Ask us anything</a></div></div></div>
        <div className="footer-bottom"><span>© OBRA STUDIO {new Date().getFullYear()}</span><span>DESIGNED TO BE KEPT.</span><a href="#top">BACK TO THE TOP <ArrowUpRight size={12} /></a></div>
      </footer>

      <AnimatePresence>{activeProduct && <QuickView key={activeProduct.id} product={activeProduct} onClose={() => setActiveProduct(null)} onAdd={addToBag} />}</AnimatePresence>
      <AnimatePresence>{bagOpen && <BagDrawer items={bag} onClose={() => setBagOpen(false)} onRemove={(key) => setBag((items) => items.filter((item) => item.key !== key))} />}</AnimatePresence>
    </div>
  );
}
