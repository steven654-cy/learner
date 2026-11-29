"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

type Category = "All products" | "Sneakers" | "Corporate shoes" | "Palm slippers" | "Sandals";

type Product = {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, "All products">;
  price: number;
  image: string;
  imageAlt: string;
  background: string;
  label?: string;
};

type CartLine = {
  productId: string;
  size: string;
  quantity: number;
};

type IconName =
  | "arrow"
  | "bag"
  | "check"
  | "chevron"
  | "close"
  | "heart"
  | "menu"
  | "minus"
  | "plus"
  | "search"
  | "shield"
  | "truck"
  | "whatsapp";

const products: Product[] = [
  {
    id: "sprint-one",
    name: "Sprint One",
    subtitle: "Everyday runner · Chalk / Gold",
    category: "Sneakers",
    price: 58000,
    image: "https://images.pexels.com/photos/28381500/pexels-photo-28381500.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "White and grey running shoe with a sculpted sole",
    background: "#e6e5dd",
    label: "New arrival",
  },
  {
    id: "court-73",
    name: "Court 73",
    subtitle: "Low profile · White / Red",
    category: "Sneakers",
    price: 49000,
    image: "https://images.pexels.com/photos/14174472/pexels-photo-14174472.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Clean white court sneaker photographed from the side",
    background: "#e9e8e2",
  },
  {
    id: "dusk-runner",
    name: "Dusk Runner",
    subtitle: "Responsive knit · Slate / Ice",
    category: "Sneakers",
    price: 65000,
    image: "https://images.pexels.com/photos/6748330/pexels-photo-6748330.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Colour-blocked performance sneaker with a cushioned sole",
    background: "#e7d8d4",
    label: "Bestseller",
  },
  {
    id: "motion-low",
    name: "Motion Low",
    subtitle: "Everyday classic · Cloud / Stone",
    category: "Sneakers",
    price: 54000,
    image: "https://images.pexels.com/photos/26852035/pexels-photo-26852035.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Pair of soft grey and white everyday sneakers",
    background: "#e0e0dc",
  },
  {
    id: "frame-02",
    name: "Frame 02",
    subtitle: "Retro court · Ink / Scarlet",
    category: "Sneakers",
    price: 52000,
    image: "https://images.pexels.com/photos/17918935/pexels-photo-17918935.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Black and white retro sneaker with a red detail",
    background: "#d9d8d6",
    label: "Bestseller",
  },
  {
    id: "cloudstride",
    name: "Cloudstride",
    subtitle: "Cushioned daily · White / Ember",
    category: "Sneakers",
    price: 62000,
    image: "https://images.pexels.com/photos/11324548/pexels-photo-11324548.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "White everyday sneaker with a modern low-profile shape",
    background: "#e8d8d2",
  },
  {
    id: "executive-derby",
    name: "Executive Derby",
    subtitle: "Polished leather · Classic black",
    category: "Corporate shoes",
    price: 72000,
    image: "https://images.pexels.com/photos/34279969/pexels-photo-34279969.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Classic polished black leather corporate shoes",
    background: "#d9d8d4",
    label: "Workwear",
  },
  {
    id: "heritage-oxford",
    name: "Heritage Oxford",
    subtitle: "Timeless lace-up · Deep brown",
    category: "Corporate shoes",
    price: 68000,
    image: "https://images.pexels.com/photos/6766308/pexels-photo-6766308.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Brown leather oxford shoes on a dark display",
    background: "#dedbd4",
  },
  {
    id: "palm-essential",
    name: "Palm Essential",
    subtitle: "Easy everyday slide · Sand / Black",
    category: "Palm slippers",
    price: 18000,
    image: "https://images.pexels.com/photos/8223777/pexels-photo-8223777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Comfortable slip-on slippers ready for everyday wear",
    background: "#e5ded0",
    label: "Easy comfort",
  },
  {
    id: "palm-flex",
    name: "Palm Flex",
    subtitle: "Soft sole slide · Everyday black",
    category: "Palm slippers",
    price: 22000,
    image: "https://images.pexels.com/photos/38556275/pexels-photo-38556275.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "A colorful display of casual slippers and shoes",
    background: "#e1dbd0",
  },
  {
    id: "coast-sandal",
    name: "Coast Sandal",
    subtitle: "Relaxed straps · Natural tan",
    category: "Sandals",
    price: 26000,
    image: "https://images.pexels.com/photos/5414818/pexels-photo-5414818.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Comfortable everyday sandals in a relaxed outdoor setting",
    background: "#ddd9cf",
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    subtitle: "A little dressed up · Warm gold",
    category: "Sandals",
    price: 32000,
    image: "https://images.pexels.com/photos/6862846/pexels-photo-6862846.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Warm gold sandals arranged on a textured rug",
    background: "#e8dfd3",
    label: "Customer favourite",
  },
];

const categories: Category[] = ["All products", "Sneakers", "Corporate shoes", "Palm slippers", "Sandals"];
const sizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];
const money = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

function Icon({
  name,
  size = 20,
  filled = false,
}: {
  name: IconName;
  size?: number;
  filled?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "arrow" && <path d="M5 19 19 5M7 5h12v12" />}
      {name === "bag" && (
        <>
          <path d="M5 8h14l1 12H4L5 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </>
      )}
      {name === "check" && <path d="m5 12 4 4L19 6" />}
      {name === "chevron" && <path d="m9 18 6-6-6-6" />}
      {name === "close" && <path d="m6 6 12 12M18 6 6 18" />}
      {name === "heart" && (
        <path d="M20.8 8.7c0 4.4-8.8 10.1-8.8 10.1S3.2 13.1 3.2 8.7a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z" />
      )}
      {name === "menu" && <path d="M4 7h16M4 12h16M4 17h16" />}
      {name === "minus" && <path d="M5 12h14" />}
      {name === "plus" && <path d="M12 5v14M5 12h14" />}
      {name === "search" && (
        <>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4 4" />
        </>
      )}
      {name === "shield" && (
        <>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {name === "truck" && (
        <>
          <path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z" />
          <circle cx="7.5" cy="18" r="1.5" />
          <circle cx="17.5" cy="18" r="1.5" />
        </>
      )}
      {name === "whatsapp" && (
        <>
          <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.3L3 20l1-4.9a8.2 8.2 0 1 1 16.2-3.3Z" />
          <path d="M8.1 8.1c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.9 1.2 1.6 2.1 2.1.3.2.5.2.7 0l.8-.9c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.5 0 .6-.3 1.2-.7 1.6-.5.4-1.1.7-1.8.6-1.1-.2-2.4-.8-3.8-2.1-1.3-1.2-2.2-2.7-2.4-3.8-.2-.8.1-1.6.5-2.1Z" />
        </>
      )}
    </svg>
  );
}

export default function Storefront({ whatsappNumber }: { whatsappNumber: string }) {
  const [activeCategory, setActiveCategory] = useState<Category>("All products");
  const deliveryThreshold = 100000;
  const whatsappDigits = whatsappNumber.replace(/\D/g, "");
  const whatsappRecipient = whatsappDigits.startsWith("0")
    ? `234${whatsappDigits.slice(1)}`
    : whatsappDigits;
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bag, setBag] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All products" || product.category === activeCategory;
      const matchesSearch =
        !term ||
        `${product.name} ${product.subtitle} ${product.category}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartCount = bag.reduce((count, line) => count + line.quantity, 0);
  const subtotal = bag.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.productId);
    return sum + (product?.price ?? 0) * line.quantity;
  }, 0);
  const shipping = subtotal === 0 || subtotal >= deliveryThreshold ? 0 : 3500;
  const total = subtotal + shipping;

  useEffect(() => {
    const hasOverlay = drawerOpen || Boolean(quickProduct) || checkoutOpen;
    if (!hasOverlay) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        setQuickProduct(null);
        setCheckoutOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, quickProduct, checkoutOpen]);

  function openQuickAdd(product: Product) {
    setSelectedSize("");
    setQuickProduct(product);
  }

  function addToBag() {
    if (!quickProduct || !selectedSize) return;
    setBag((current) => {
      const existing = current.find(
        (line) => line.productId === quickProduct.id && line.size === selectedSize,
      );
      if (existing) {
        return current.map((line) =>
          line.productId === quickProduct.id && line.size === selectedSize
            ? { ...line, quantity: line.quantity + 1 }
            : line,
        );
      }
      return [...current, { productId: quickProduct.id, size: selectedSize, quantity: 1 }];
    });
    setQuickProduct(null);
    setDrawerOpen(true);
  }

  function changeQuantity(productId: string, size: string, delta: number) {
    setBag((current) =>
      current
        .map((line) =>
          line.productId === productId && line.size === size
            ? { ...line, quantity: line.quantity + delta }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }

  function removeFromBag(productId: string, size: string) {
    setBag((current) =>
      current.filter((line) => !(line.productId === productId && line.size === size)),
    );
  }

  function toggleFavorite(productId: string) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((item) => item !== productId)
        : [...current, productId],
    );
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const address = String(formData.get("address") ?? "").trim();
    const note = String(formData.get("note") ?? "").trim();
    const lines = bag
      .map((line) => {
        const product = products.find((item) => item.id === line.productId);
        return product
          ? `• ${product.name} / EU ${line.size} × ${line.quantity} — ${money(product.price * line.quantity)}`
          : "";
      })
      .filter(Boolean);
    const message = [
      "Hi Dynamic Kicks! I'd like to place an order:",
      "",
      ...lines,
      "",
      `Subtotal: ${money(subtotal)}`,
      `Delivery: ${shipping === 0 ? "Complimentary" : money(shipping)}`,
      `Total: ${money(total)}`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Delivery address: ${address}`,
      note ? `Order note: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const destination = whatsappRecipient
      ? `https://wa.me/${whatsappRecipient}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.location.assign(destination);
  }

  return (
    <div className="storefront" id="top">
      <div className="announcement-bar">
        <span className="announcement-dot" />
        <p>Complimentary delivery on orders over {money(100000)}</p>
        <a href="#shop" className="announcement-link">
          Shop the latest <Icon name="arrow" size={13} />
        </a>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <button
            className="mobile-menu-button icon-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={22} />
          </button>
          <a className="brand-lockup" href="#top" aria-label="Dynamic Kicks home">
            <img className="brand-logo" src="/images/dynamic-kicks-logo.svg" alt="" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#shop">Shop all</a>
            <a href="#shop" onClick={() => setActiveCategory("Sneakers")}>Sneakers</a>
            <a href="#shop" onClick={() => setActiveCategory("Corporate shoes")}>Corporate</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button search-trigger"
              type="button"
              aria-label={searchOpen ? "Close search" : "Search shoes"}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <Icon name={searchOpen ? "close" : "search"} size={20} />
            </button>
            <button
              className="bag-button"
              type="button"
              aria-label={`Open shopping bag, ${cartCount} items`}
              onClick={() => setDrawerOpen(true)}
            >
              <span className="bag-label">Bag</span>
              <span className="bag-icon-wrap"><Icon name="bag" size={19} /></span>
              <span className="bag-count">{cartCount}</span>
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="search-panel">
            <Icon name="search" size={19} />
            <input
              autoFocus
              aria-label="Search the shoe collection"
              placeholder="Search styles, categories, colour..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button className="search-clear" type="button" onClick={() => setSearch("")}>
                Clear
              </button>
            )}
          </div>
        )}
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop all <Icon name="arrow" size={15} /></a>
            <a href="#shop" onClick={() => { setActiveCategory("Sneakers"); setMenuOpen(false); }}>Sneakers <Icon name="arrow" size={15} /></a>
            <a href="#shop" onClick={() => { setActiveCategory("Corporate shoes"); setMenuOpen(false); }}>Corporate shoes <Icon name="arrow" size={15} /></a>
            <a href="#shop" onClick={() => { setActiveCategory("Palm slippers"); setMenuOpen(false); }}>Palm slippers <Icon name="arrow" size={15} /></a>
            <a href="#shop" onClick={() => { setActiveCategory("Sandals"); setMenuOpen(false); }}>Sandals <Icon name="arrow" size={15} /></a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact us <Icon name="arrow" size={15} /></a>
          </nav>
        )}
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-image" />
          <div className="hero-grain" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> Dynamic Kicks · Nigeria</p>
            <h1 id="hero-heading">Find your<br /><em>next pair.</em></h1>
            <p className="hero-copy">
              Good shoes for every kind of day. Discover fresh sneakers, sharp corporate shoes,
              easy palm slippers, and sandals made for the weekend.
            </p>
            <p className="hero-deals-label">Deals on</p>
            <div className="hero-category-list" aria-label="Shop our footwear collections">
              {categories.slice(1).map((category) => (
                <a href="#shop" key={category} onClick={() => setActiveCategory(category)}>{category}</a>
              ))}
            </div>
            <div className="hero-buttons">
              <a className="button button-lime" href="#shop">
                Shop the collection <Icon name="arrow" size={17} />
              </a>
              <a className="hero-story-link" href={`https://wa.me/${whatsappRecipient}`} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={16} /> Chat with us
              </a>
            </div>
            <div className="hero-contact-row">
              <a href="tel:+2348066049217"><span className="contact-symbol">☎</span> 08066049217</a>
              <a href={`https://wa.me/${whatsappRecipient}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={15} /> 08114386070</a>
            </div>
          </div>
          <div className="hero-edition"><span>DK</span><span>MOVE IN YOUR OWN DIRECTION</span></div>
        </section>

        <div className="ticker" aria-label="Dynamic Kicks footwear collections">
          <div className="ticker-track">
            {Array.from({ length: 4 }, (_, index) => (
              <span className="ticker-item" key={index}>
                SNEAKERS <span className="ticker-mark">✳</span> CORPORATE SHOES <span className="ticker-mark">✳</span> PALM SLIPPERS <span className="ticker-mark">✳</span> SANDALS <span className="ticker-mark">✳</span>
              </span>
            ))}
          </div>
        </div>

        <section className="shop-section page-container" id="shop" aria-labelledby="shop-title">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow section-eyebrow"><span>01</span> Shop the collection</p>
              <h2 id="shop-title">Your next <em>good pair.</em></h2>
            </div>
            <p className="section-intro">Sneakers, corporate shoes,<br className="desktop-break" /> palm slippers & sandals.</p>
          </div>

          <div className="shop-controls">
            <div className="category-tabs" role="tablist" aria-label="Filter shoes by category">
              {categories.map((category) => (
                <button
                  className={`category-tab${activeCategory === category ? " is-active" : ""}`}
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="results-count">{visibleProducts.length} styles</span>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product, index) => {
                const isFavorite = favorites.includes(product.id);
                return (
                  <article className="product-card" key={product.id} style={{ animationDelay: `${index * 50}ms` }}>
                    <div className="product-visual" style={{ backgroundColor: product.background }}>
                      <a className="product-image-link" href="#shop" onClick={(event) => { event.preventDefault(); openQuickAdd(product); }} aria-label={`Choose a size for ${product.name}`}>
                        <img src={product.image} alt={product.imageAlt} loading="lazy" />
                      </a>
                      {product.label && <span className="product-label">{product.label}</span>}
                      <button
                        className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
                        type="button"
                        aria-label={isFavorite ? `Remove ${product.name} from saved styles` : `Save ${product.name}`}
                        aria-pressed={isFavorite}
                        onClick={() => toggleFavorite(product.id)}
                      >
                        <Icon name="heart" size={18} filled={isFavorite} />
                      </button>
                      <button className="quick-add-button" type="button" onClick={() => openQuickAdd(product)} aria-label={`Quick add ${product.name}`}>
                        <span>Quick add</span><span className="quick-add-plus"><Icon name="plus" size={17} /></span>
                      </button>
                    </div>
                    <div className="product-details">
                      <div>
                        <p className="product-category">{product.category}</p>
                        <h3>{product.name}</h3>
                        <p className="product-subtitle">{product.subtitle}</p>
                      </div>
                      <span className="product-price">{money(product.price)}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-search">
              <span className="empty-search-mark"><Icon name="search" size={25} /></span>
              <h3>No pairs found just yet.</h3>
              <p>Try another style or clear the search to see the whole collection.</p>
              <button type="button" className="text-button" onClick={() => { setSearch(""); setActiveCategory("All products"); }}>
                Clear filters <Icon name="arrow" size={15} />
              </button>
            </div>
          )}
          <div className="shop-bottom-link">
            <p>Good things come in pairs.</p>
            <span>Designed for your every day <span className="small-star">✳</span></span>
          </div>
        </section>

        <section className="story-section page-container" id="story" aria-labelledby="story-title">
          <div className="story-photo">
            <img
              src="https://images.pexels.com/photos/20248582/pexels-photo-20248582.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Streetwear campaign portrait with an easy, everyday sense of movement"
              loading="lazy"
            />
            <div className="story-photo-caption"><span>DK JOURNAL / 001</span><span>THE WAY YOU MOVE</span></div>
          </div>
          <div className="story-copy-block">
            <p className="eyebrow section-eyebrow"><span>02</span> Made for your every day</p>
            <h2 id="story-title">Shoes for<br />every <em>you.</em></h2>
            <p className="story-copy">
              From clean everyday sneakers to polished corporate shoes, palm slippers, and sandals,
              find a pair for every plan. Choose your size and confirm your order with us on WhatsApp.
            </p>
            <a className="text-button" href="#shop">Find your next pair <Icon name="arrow" size={16} /></a>
            <div className="story-signature">D<span>✳</span>K</div>
          </div>
        </section>

        <section className="values-section" id="values" aria-label="The Dynamic Kicks difference">
          <div className="values-inner page-container">
            <div className="value-item">
              <span className="value-icon"><Icon name="truck" size={22} /></span>
              <div><h3>On your doorstep</h3><p>Free delivery over {money(100000)}</p></div>
            </div>
            <div className="value-divider" />
            <div className="value-item">
              <span className="value-icon"><Icon name="check" size={22} /></span>
              <div><h3>Made to feel right</h3><p>Comfort in every detail</p></div>
            </div>
            <div className="value-divider" />
            <div className="value-item">
              <span className="value-icon"><Icon name="whatsapp" size={22} /></span>
              <div><h3>Here to help</h3><p>Easy, personal ordering</p></div>
            </div>
          </div>
        </section>

        <section className="closing-banner page-container">
          <div className="closing-content">
            <p className="eyebrow"><span>03</span> Start somewhere good</p>
            <h2>Every day is<br /><em>your runway.</em></h2>
            <a href="#shop" className="button button-lime">Find your pair <Icon name="arrow" size={17} /></a>
          </div>
          <div className="closing-stamp"><span>DK</span><span>KEEP IT<br />MOVING</span><span>✳</span></div>
        </section>
      </main>

        <footer className="site-footer" id="contact">
        <div className="footer-main page-container">
          <div className="footer-brand-column">
            <a className="brand-lockup footer-lockup" href="#top" aria-label="Dynamic Kicks home">
              <img className="brand-logo" src="/images/dynamic-kicks-logo.svg" alt="" />
            </a>
            <p>For weekday mornings<br />and weekend wandering.</p>
          </div>
          <div className="footer-links-group">
            <h3>Shop by style</h3>
            <a href="#shop" onClick={() => setActiveCategory("All products")}>All products</a>
            <a href="#shop" onClick={() => setActiveCategory("Sneakers")}>Sneakers</a>
            <a href="#shop" onClick={() => setActiveCategory("Corporate shoes")}>Corporate shoes</a>
            <a href="#shop" onClick={() => setActiveCategory("Palm slippers")}>Palm slippers</a>
            <a href="#shop" onClick={() => setActiveCategory("Sandals")}>Sandals</a>
          </div>
          <div className="footer-links-group footer-contact-group">
            <h3>Talk to us</h3>
            <a href="tel:+2348066049217">☎ &nbsp;08066049217</a>
            <a href={`https://wa.me/${whatsappRecipient}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={14} /> WhatsApp · 08114386070</a>
            <a href="#shop">Find your fit <Icon name="arrow" size={13} /></a>
          </div>
          <div className="footer-note">
            <span className="footer-asterisk">✳</span>
            <p>Wherever you’re headed,<br />get there in good shoes.</p>
            <span className="footer-note-small">DYNAMIC KICKS — MOVE YOUR WAY</span>
          </div>
        </div>
        <div className="footer-bottom page-container">
          <span>© {new Date().getFullYear()} Dynamic Kicks</span>
          <span>Made for the way you move <span className="small-star">✳</span></span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      {drawerOpen && (
        <div className="drawer-layer">
          <button className="drawer-backdrop" type="button" aria-label="Close shopping bag" onClick={() => setDrawerOpen(false)} />
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="drawer-heading">
              <div><p className="eyebrow">Your next favorite</p><h2 id="cart-title">Your bag <span>({cartCount})</span></h2></div>
              <button className="icon-button close-button" type="button" aria-label="Close bag" onClick={() => setDrawerOpen(false)}><Icon name="close" size={21} /></button>
            </div>
            {bag.length === 0 ? (
              <div className="empty-bag">
                <span className="empty-bag-icon"><Icon name="bag" size={25} /></span>
                <h3>Nothing in here. Yet.</h3>
                <p>Find the pair that feels like you.</p>
                <button className="button button-dark" type="button" onClick={() => { setDrawerOpen(false); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>
                  Explore the collection <Icon name="arrow" size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="shipping-progress">
                  <div className="shipping-progress-copy">
                    <span>{subtotal >= deliveryThreshold ? "You’ve unlocked free delivery" : `Add ${money(deliveryThreshold - subtotal)} for complimentary delivery`}</span>
                    <Icon name={subtotal >= deliveryThreshold ? "check" : "truck"} size={16} />
                  </div>
                  <div className="progress-track"><span style={{ width: `${Math.min((subtotal / deliveryThreshold) * 100, 100)}%` }} /></div>
                </div>
                <div className="cart-lines">
                  {bag.map((line) => {
                    const product = products.find((item) => item.id === line.productId);
                    if (!product) return null;
                    return (
                      <div className="cart-line" key={`${line.productId}-${line.size}`}>
                        <div className="cart-line-image" style={{ backgroundColor: product.background }}>
                          <img src={product.image} alt="" />
                        </div>
                        <div className="cart-line-details">
                          <div className="cart-line-top"><div><h3>{product.name}</h3><p>EU size {line.size}</p></div><strong>{money(product.price * line.quantity)}</strong></div>
                          <div className="cart-line-bottom">
                            <div className="quantity-control" aria-label={`Quantity of ${product.name}`}>
                              <button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(line.productId, line.size, -1)}><Icon name="minus" size={13} /></button>
                              <span>{line.quantity}</span>
                              <button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(line.productId, line.size, 1)}><Icon name="plus" size={13} /></button>
                            </div>
                            <button className="remove-line" type="button" onClick={() => removeFromBag(line.productId, line.size)}>Remove</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="drawer-summary">
                  <div><span>Subtotal</span><span>{money(subtotal)}</span></div>
                  <div><span>Delivery</span><span>{shipping === 0 ? "Complimentary" : money(shipping)}</span></div>
                  <div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div>
                  <button className="button button-lime checkout-button" type="button" onClick={() => { setDrawerOpen(false); setCheckoutOpen(true); }}>
                    Continue to checkout <Icon name="arrow" size={17} />
                  </button>
                  <p className="drawer-whatsapp-note"><Icon name="whatsapp" size={15} /> You’ll confirm your order on WhatsApp</p>
                  <button type="button" className="continue-shopping" onClick={() => setDrawerOpen(false)}>Keep looking <Icon name="chevron" size={14} /></button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {quickProduct && (
        <div className="modal-layer">
          <button className="modal-backdrop" type="button" aria-label="Close size selection" onClick={() => setQuickProduct(null)} />
          <section className="quick-modal" role="dialog" aria-modal="true" aria-labelledby="quick-title">
            <button className="icon-button modal-close" type="button" aria-label="Close" onClick={() => setQuickProduct(null)}><Icon name="close" size={21} /></button>
            <div className="quick-modal-image" style={{ backgroundColor: quickProduct.background }}>
              <img src={quickProduct.image} alt={quickProduct.imageAlt} />
            </div>
            <div className="quick-modal-details">
              <p className="eyebrow">{quickProduct.category} / DK collection</p>
              <h2 id="quick-title">{quickProduct.name}</h2>
              <p className="quick-modal-subtitle">{quickProduct.subtitle}</p>
              <p className="quick-modal-price">{money(quickProduct.price)}</p>
              <div className="size-label-row"><span>Select your EU size</span><button type="button" onClick={() => document.getElementById("size-guide")?.scrollIntoView({ behavior: "smooth", block: "nearest" })}>Size guide</button></div>
              <div className="size-options" role="group" aria-label="Choose EU shoe size">
                {sizes.map((size) => (
                  <button className={selectedSize === size ? "is-selected" : ""} key={size} type="button" aria-pressed={selectedSize === size} onClick={() => setSelectedSize(size)}>{size}</button>
                ))}
              </div>
              <button className="button button-lime quick-add-confirm" type="button" disabled={!selectedSize} onClick={addToBag}>
                {selectedSize ? "Add to bag" : "Choose a size"} <Icon name="arrow" size={16} />
              </button>
              <p className="quick-modal-footnote"><Icon name="check" size={14} /> Easy, personal ordering via WhatsApp</p>
              <span id="size-guide" className="size-guide-note">Between sizes? We recommend sizing up for a relaxed fit.</span>
            </div>
          </section>
        </div>
      )}

      {checkoutOpen && (
        <div className="modal-layer checkout-layer">
          <button className="modal-backdrop" type="button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)} />
          <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <button className="icon-button modal-close" type="button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)}><Icon name="close" size={21} /></button>
            <div className="checkout-intro">
              <span className="checkout-whatsapp-icon"><Icon name="whatsapp" size={23} /></span>
              <p className="eyebrow">One last step</p>
              <h2 id="checkout-title">Let’s make it <em>official.</em></h2>
              <p>Your order is ready. Add your details and we’ll open WhatsApp with everything pre-filled.</p>
            </div>
            <form className="checkout-form" onSubmit={submitOrder}>
              <label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
              <label>Phone number<input name="phone" type="tel" placeholder="Best number to reach you" autoComplete="tel" required /></label>
              <label>Delivery address<input name="address" type="text" placeholder="Street, city, postcode" autoComplete="street-address" required /></label>
              <label>Order note <span className="optional-label">Optional</span><textarea name="note" placeholder="Anything else we should know?" rows={2} /></label>
              <div className="checkout-total-line"><span>{cartCount} {cartCount === 1 ? "pair" : "pairs"} · Total</span><strong>{money(total)}</strong></div>
              <button className="button button-whatsapp" type="submit"><Icon name="whatsapp" size={19} /> Continue to WhatsApp <Icon name="arrow" size={16} /></button>
              {!whatsappNumber && <p className="whatsapp-config-note">WhatsApp will open with your order ready to share. Choose the Dynamic Kicks chat to send it.</p>}
              <p className="checkout-secure"><Icon name="shield" size={14} /> No payment taken here — confirm your order with us in chat.</p>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
