import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft, ArrowUpLeft, Menu, X, ShoppingBag, Heart, Search,
 Coffee, Truck, MapPin, CalendarDays, Instagram, Facebook,
  Phone, Mail, Star, Plus
} from "lucide-react";
import { categories, products } from "./data";

const money = (value: number) => `${value.toLocaleString("en-US")} ر.ي`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [language, setLanguage] = useState("العربية");
  const [showSearch, setShowSearch] = useState(false);

  const visibleProducts = useMemo(
    () => activeCategory === "الكل" ? products : products.filter(p => p.category === activeCategory),
    [activeCategory]
  );

  const toggleFavorite = (id: number) =>
    setFavorites(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);

  const navLinks = [
    ["الرئيسية", "#home"], ["من نحن", "#about"], ["المنتجات", "#products"],
    ["الخدمات", "#services"], ["الحجوزات", "#booking"], ["المقالات", "#articles"], ["تواصل معنا", "#contact"]
  ];

  return (
    <div className="site-shell" dir="rtl">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="contact-mini">
            <a href="tel:779700054"><Phone size={13} /> 779700054</a>
            <span className="top-divider" />
            <a href="mailto:MohammedAL-Sabriey@gmail.com"><Mail size={13} /> MohammedAL-Sabriey@gmail.com</a>
          </div>
          <div className="account-mini"><a href="#login">تسجيل الدخول</a><span>•</span><a href="#login">إنشاء حساب</a></div>
        </div>
      </div>

      <header className="main-header">
        <div className="container header-inner">
          <button className="icon-btn mobile-menu-btn" aria-label="فتح القائمة" onClick={() => setMenuOpen(true)}><Menu /></button>
          <a className="brand" href="#home" aria-label="مقهى مروه الصفحة الرئيسية">
            <span className="brand-mark"><Coffee size={27} /></span>
            <span className="brand-ar">مقهى مروه</span>
            <span className="brand-en">MARWAH CAFÉ</span>
          </a>
          <nav className="desktop-nav" aria-label="القائمة الرئيسية">
            {navLinks.map(([label, href]) => <a key={href} className={label === "الرئيسية" ? "active" : ""} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="بحث" onClick={() => setShowSearch(!showSearch)}><Search size={19} /></button>
            <button className="icon-btn favorite-head" aria-label="المفضلة"><Heart size={19} /><i>{favorites.length}</i></button>
            <button className="cart-button" aria-label="السلة"><ShoppingBag size={18} /><span>السلة</span><b>{cartCount}</b></button>
            <select className="language-select" aria-label="اختيار اللغة" value={language} onChange={e => setLanguage(e.target.value)}>
              <option>العربية</option><option>English</option><option>Türkçe</option>
            </select>
          </div>
        </div>
        {showSearch && <div className="search-panel container"><input autoFocus placeholder="ابحث عن مشروبك المفضل..." /><button onClick={() => setShowSearch(false)}>إغلاق</button></div>}
      </header>

      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)}>
        <aside className="mobile-drawer" onClick={e => e.stopPropagation()}>
          <div className="drawer-head"><strong>مقهى مروه</strong><button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"><X /></button></div>
          {navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowLeft size={16} /></a>)}
        </aside>
      </div>}

      <main>
        <section className="hero" id="home">
          <div className="hero-photo" />
          <div className="hero-shade" />
          <div className="container hero-content">
            <div className="hero-copy">
              <span className="eyebrow"><span /> تجربة قهوة استثنائية <span /></span>
              <p className="hero-kicker">أهلاً بك في عالم مروه</p>
              <h1>قهوتك... لحظات<br /><em>تستحق الفخامة</em></h1>
              <p className="hero-description">نختار أجود الحبوب ونعدّها بعناية، لتعيش في كل فنجان حكاية من الذوق والضيافة.</p>
              <div className="hero-actions">
                <a className="btn btn-gold" href="#products">اكتشف منتجاتنا <ArrowLeft size={17} /></a>
                <a className="btn btn-outline" href="#booking">احجز طاولتك</a>
              </div>
              <div className="hero-note"><span className="note-line" /><span>صُنعت بحب... وقدمت بشغف</span></div>
            </div>
            <div className="hero-seal"><span>MARWAH</span><Coffee size={27}/><small>EST. WITH PASSION</small></div>
          </div>
          <a className="scroll-cue" href="#categories">اكتشف المزيد <span /></a>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            <div><Coffee /><span><b>حبوب مختارة</b><small>جودة تبدأ من المصدر</small></span></div>
            <div><Star /><span><b>تحضير باحتراف</b><small>تفاصيل تصنع الفرق</small></span></div>
            <div><Truck /><span><b>توصيل مريح</b><small>قهوتك حتى بابك</small></span></div>
            <div><MapPin /><span><b>أجواء راقية</b><small>مكان يجمع الأحبة</small></span></div>
          </div>
        </section>

        <section className="section categories-section" id="categories">
          <div className="container">
            <SectionHeading eyebrow="اختر ما تحب" title="عالم من النكهات" subtitle="تشكيلة مختارة لتجد فنجانك المثالي في كل وقت." />
            <div className="category-grid">
              <a className="category-card category-large" href="#products" onClick={() => setActiveCategory("قهوة ساخنة")}>
                <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85" alt="قهوة ساخنة" />
                <span className="category-overlay"><small>دفء كل صباح</small><b>القهوة الساخنة</b><ArrowUpLeft /></span>
              </a>
              <a className="category-card" href="#products" onClick={() => setActiveCategory("قهوة باردة")}>
                <img src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85" alt="قهوة باردة" />
                <span className="category-overlay"><small>انتعاش مختلف</small><b>القهوة الباردة</b><ArrowUpLeft /></span>
              </a>
              <a className="category-card" href="#products" onClick={() => setActiveCategory("حلويات")}>
                <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85" alt="حلويات" />
                <span className="category-overlay"><small>حلا اللحظة</small><b>الحلويات</b><ArrowUpLeft /></span>
              </a>
            </div>
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="container">
            <SectionHeading eyebrow="اختيارات مروه" title="منتجات تستحق التجربة" subtitle="تعرّف على بعض اختياراتنا المميزة." />
            <div className="filter-row">
              <div className="category-filters">{categories.map(cat => <button key={cat} className={activeCategory === cat ? "filter active" : "filter"} onClick={() => setActiveCategory(cat)}>{cat}</button>)}</div>
              <a className="text-link" href="#products">عرض القائمة كاملة <ArrowLeft size={15}/></a>
            </div>
            <div className="product-grid">
              {visibleProducts.map(product => <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                  <button className={favorites.includes(product.id) ? "product-fav selected" : "product-fav"} onClick={() => toggleFavorite(product.id)} aria-label={`إضافة ${product.name} للمفضلة`}><Heart size={18} fill={favorites.includes(product.id) ? "currentColor" : "none"}/></button>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3><p>{product.description}</p>
                  <div className="product-bottom"><strong>{money(product.price)}</strong><button className="add-button" onClick={() => setCartCount(c => c + 1)} aria-label={`إضافة ${product.name} إلى السلة`}><Plus size={17}/></button></div>
                </div>
              </article>)}
              {visibleProducts.length === 0 && <p className="empty-state">لا توجد منتجات في هذا التصنيف حاليًا.</p>}
            </div>
            <p className="demo-note">المنتجات والأسعار المعروضة بيانات تجريبية للتصميم، وستُستبدل ببيانات لوحة الإدارة عند الربط.</p>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <img className="about-main" src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1100&q=85" alt="أجواء مقهى مروه" loading="lazy"/>
              <div className="about-stamp"><Coffee size={26}/><span>MARWAH</span><small>COFFEE & HOSPITALITY</small></div>
              <div className="about-caption">لحظات تجمعنا</div>
            </div>
            <div className="about-copy">
              <SectionHeading eyebrow="حكاية مروه" title="أكثر من مجرد قهوة" align="right" />
              <p>في مقهى مروه نؤمن أن القهوة ليست مجرد مشروب، بل لحظة هدوء وتواصل وذكرى جميلة. نهتم بالتفاصيل من اختيار الحبوب إلى طريقة التقديم، لنمنح ضيوفنا تجربة تليق بهم.</p>
              <a className="btn btn-dark" href="#contact">اكتشف قصتنا <ArrowLeft size={17}/></a>
              <div className="signature">Marwah Café</div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <SectionHeading eyebrow="خدماتنا" title="راحتك جزء من التجربة" subtitle="اختر الطريقة التي تناسب يومك." />
            <div className="services-grid">
              <Service icon={<ShoppingBag/>} title="الطلب الإلكتروني" text="اطلب اختياراتك بسهولة من الموقع."/>
              <Service icon={<Truck/>} title="التوصيل للمنزل" text="استمتع بمذاق مروه أينما كنت."/>
              <Service icon={<Coffee/>} title="الاستلام من المقهى" text="اطلب مسبقًا واستلم طلبك من المقهى."/>
              <Service icon={<CalendarDays/>} title="حجز الطاولات" text="رتّب لقاءك القادم في أجواء مروه."/>
            </div>
          </div>
        </section>

        <section className="booking-banner" id="booking">
          <div className="booking-bg"/>
          <div className="container booking-content">
            <span className="eyebrow">مساحتك الخاصة بانتظارك</span>
            <h2>للقاءات الجميلة...<br/><em>مكان في مروه</em></h2>
            <p>احجز طاولتك مسبقًا واستمتع بوقتك مع من تحب.</p>
            <a className="btn btn-gold" href="#contact">احجز طاولتك <ArrowLeft size={17}/></a>
          </div>
        </section>

        <section className="section gallery-section">
          <div className="container">
            <SectionHeading eyebrow="من أجواء مروه" title="تفاصيل تصنع الذكرى" subtitle="لمحات من عالم القهوة والضيافة."/>
            <div className="gallery-grid">
              <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85" alt="تحضير القهوة" loading="lazy"/>
              <img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85" alt="داخل المقهى" loading="lazy"/>
              <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85" alt="فنجان قهوة" loading="lazy"/>
              <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=85" alt="قهوة مختصة" loading="lazy"/>
            </div>
          </div>
        </section>

        <section className="section articles-section" id="articles">
          <div className="container article-callout">
            <div><span className="eyebrow">مدونة مروه</span><h2>حكايات تبدأ من فنجان</h2><p>مساحة للأفكار والنكهات وكل ما يجعل تجربة القهوة أجمل.</p></div>
            <a className="btn btn-outline-dark" href="#articles">اكتشف المقالات <ArrowLeft size={17}/></a>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="container contact-grid">
            <div><SectionHeading eyebrow="يسعدنا تواصلك" title="نحن بالقرب منك" align="right"/><p className="contact-desc">للاستفسارات والطلبات، يسعد فريق مروه بمساعدتك.</p></div>
            <div className="contact-card">
              <a href="tel:779700054"><Phone/><span><small>اتصل بنا</small><b dir="ltr">779700054</b></span></a>
              <a href="mailto:MohammedAL-Sabriey@gmail.com"><Mail/><span><small>البريد الإلكتروني</small><b>MohammedAL-Sabriey@gmail.com</b></span></a>
              <div><MapPin/><span><small>موقعنا</small><b>حدة – صنعاء، اليمن</b></span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><Coffee size={25}/></span><span className="brand-ar">مقهى مروه</span><span className="brand-en">MARWAH CAFÉ</span></a><p>قهوتك... لحظات تستحق الفخامة.</p></div>
          <div><h4>روابط سريعة</h4><a href="#about">من نحن</a><a href="#products">المنتجات</a><a href="#services">الخدمات</a><a href="#booking">الحجوزات</a></div>
          <div><h4>تواصل معنا</h4><a href="tel:779700054">779700054</a><a href="mailto:MohammedAL-Sabriey@gmail.com">البريد الإلكتروني</a><span>حدة – صنعاء، اليمن</span></div>
          <div><h4>تابعنا</h4><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Facebook"><Facebook/></a></div><p>تابع جديد مروه وعروضنا.</p></div>
        </div>
        <div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} Marwah Café. جميع الحقوق محفوظة.</span><span>صُنعت بعناية وشغف للقهوة</span></div></div>
      </footer>
      <button className="floating-cart" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})} aria-label="العودة للأعلى"><ArrowUpLeft/></button>
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, align = "center" }: { eyebrow: string; title: string; subtitle?: string; align?: "center" | "right" }) {
  return <div className={`section-heading ${align === "right" ? "align-right" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><span className="heading-ornament">✦ ━━━━━ ✦</span>{subtitle && <p>{subtitle}</p>}</div>;
}

function Service({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <article className="service-card"><div className="service-icon">{icon}</div><h3>{title}</h3><p>{text}</p><ArrowLeft className="service-arrow" size={17}/></article>;
}

export default App;
