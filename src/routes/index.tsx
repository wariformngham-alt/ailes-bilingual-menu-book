import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Crown, Flame, MapPin, MessageCircle, Search, Sparkles, Utensils, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { assetUrl, bookPages, categories, filterDishes, whatsappUrl, type Dish } from "@/lib/menu";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { lang?: string; category?: string; q?: string } => ({ ...(typeof s["lang"] === "string" ? { lang: s["lang"] } : {}), ...(typeof s["category"] === "string" ? { category: s["category"] } : {}), ...(typeof s["q"] === "string" ? { q: s["q"] } : {}) }),
  head: () => ({ meta: [
    { title: "إمبراطور الجناح | المنيو — Empereur des Ailes" },
    { name: "description", content: "اكتشف منيو إمبراطور الجناح بوهران: أجنحة دجاج، أطباق جزائرية وسندويتشات. صور الأطباق والأسعار والتواصل عبر واتساب." },
    { property: "og:title", content: "إمبراطور الجناح — خلّي الجوع يطير" },
    { property: "og:description", content: "تصفّح قائمة أطباقنا بالعربية والفرنسية، واستمتع بنكهة جزائرية أصيلة." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MenuPage,
});

function MenuPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const french = search.lang === "fr";
  const t = (ar: string, fr: string) => french ? fr : ar;
  const category = categories.some(c => c.id === search.category) ? search.category ?? "all" : "all";
  const results = filterDishes(category, search.q ?? "");
  const [bookOpen, setBookOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [dish, setDish] = useState<Dish | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { document.documentElement.lang = french ? "fr" : "ar"; document.documentElement.dir = french ? "ltr" : "rtl"; }, [french]);
  const currentCategory = categories.find(c => c.id === category);
  const wa = whatsappUrl(t("مرحبًا إمبراطور الجناح، أود الاستفسار عن المنيو.", "Bonjour Empereur des Ailes, je souhaite me renseigner sur le menu."));
  const update = (values: { lang?: string; category?: string; q?: string }) => { void navigate({ to: ".", search: prev => ({ ...prev, ...values }), replace: true, resetScroll: false }); };
  const openBook = () => { setPage(0); setBookOpen(true); };
  return (
    <div className="restaurant" dir={french ? "ltr" : "rtl"}>
      <div className="top-strip"><Sparkles size={13} /> {t("نكهة جزائرية أصيلة… ومتعة في كل لقمة", "Une cuisine algérienne authentique, du plaisir à chaque bouchée")}</div>
      <header className="site-header wrap">
        <a className="brand" href="#top" aria-label={t("إمبراطور الجناح — الرئيسية", "Empereur des Ailes — accueil")}><span className="brand-icon"><Crown size={30} strokeWidth={1.4} /></span><span><strong>إمبراطور الجناح</strong><small>EMPEREUR DES AILES</small></span></a>
        <nav className="header-nav" aria-label={t("التنقل", "Navigation")}><a className="active" href="#menu">{t("قائمة الطعام", "Notre menu")}</a><button onClick={openBook}>{t("المنيو ككتاب", "Le menu en livre")}</button><a href="#contact">{t("تواصل معنا", "Nous contacter")}</a></nav>
        <div className="header-actions"><button className="language" onClick={() => update({ lang: french ? "ar" : "fr" })} aria-label={french ? "العربية" : "Français"}><span>{french ? "العربية" : "FR"}</span><span className="language-line" />{french ? "AR" : "ع"}</button><a className="button header-whatsapp" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} />{t("واتساب", "WhatsApp")}</a></div>
      </header>
      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy"><div className="eyebrow"><span />{t("إمبراطور النكهة في وهران", "LE ROYAUME DES SAVEURS À ORAN")}</div><h1>{t("خلّي الجوع", "Laissez la faim")}<br /><span>{t("يطير…", "s’envoler…")}</span><span className="title-star">✧</span></h1><p>{t("من أجنحتنا المقرمشة إلى أطباقنا الجزائرية الأصيلة، كل لقمة حكاية نكهة تستحق أن تعيشها.", "De nos ailes croustillantes à nos plats algériens authentiques, chaque bouchée raconte une histoire de saveurs.")}</p><div className="hero-buttons"><a href="#menu" className="button">{t("اكتشف المنيو", "Découvrir le menu")}<ArrowDown size={17} /></a><button className="button button-outline" onClick={openBook}><BookOpen size={18} />{t("تصفّح كتاب المنيو", "Feuilleter le menu")}</button></div><div className="hero-note"><Utensils size={16} />{t("أطباق تقليدية", "Cuisine traditionnelle")}<span>✦</span>{t("نكهة لا تُنسى", "Saveurs inoubliables")}<span>✦</span><MapPin size={15} />{t("وهران، الجزائر", "Oran, Algérie")}</div></div>
          <div className="hero-art"><div className="arch"><span className="arch-heading">EMPEREUR DES AILES</span><img src={assetUrl("box-ailes.webp")} alt={t("أجنحة دجاج مع البطاطا المقلية", "Ailes de poulet et frites")} fetchPriority="high" className="hero-food" /><div className="arch-bottom"><Crown size={21} /><span>{t("نكهة تليق بالإمبراطور", "Un goût digne d’un empereur")}</span></div></div><div className="floating-label"><Flame size={19} /><span>{t("أجنحة على أصولها", "Des ailes, des vraies !")}<small>{t("مقرمشة. متبّلة. لا تُقاوم.", "Croustillantes. Marinées. Irrésistibles.")}</small></span></div><div className="round-stamp"><Crown size={23} /><span>{t("صُنع بشغف", "FAIT AVEC")}</span><b>{t("وقُدّم بحب", "AMOUR")}</b></div><span className="art-spark spark-one">✧</span><span className="art-spark spark-two">✦</span></div>
        </section>
        <div className="promise-bar"><div className="wrap"><span><Flame size={19}/>{t("أجنحة بنكهة مميزة", "Des ailes pleines de saveurs")}</span><i>✧</i><span><Utensils size={19}/>{t("روح المطبخ الجزائري", "L’âme de la cuisine algérienne")}</span><i>✧</i><span><Crown size={19}/>{t("اختيارات ترضي كل الأذواق", "Pour toutes les envies")}</span></div></div>
        <section id="menu" className="menu-section wrap"><div className="section-heading"><div><div className="eyebrow">{t("اختَر ما يشتهيه قلبك", "À CHAQUE ENVIE, SA SAVEUR")}</div><h2>{t("قائمة طعامنا", "Notre menu")} <span>✧</span></h2><p>{t("أطباق محضّرة بشغف، وأسعار واضحة. بالهنا والشفا!", "Des plats préparés avec passion, des prix clairs. Bon appétit !")}</p></div><button onClick={openBook} className="book-link"><BookOpen size={19}/>{t("شاهد المنيو الأصلي", "Voir le menu original")}<ArrowUpRight size={17}/></button></div>
          <div className="menu-controls"><div className="category-list" role="group" aria-label={t("أقسام المنيو", "Catégories du menu")}>{categories.map(c => <button key={c.id} aria-pressed={category === c.id} className={category === c.id ? "selected" : ""} onClick={() => update({category: c.id})}>{c.id === "all" && <Utensils size={15}/>} {t(c.ar,c.fr)}</button>)}</div><label className="search-box"><Search size={18}/><input aria-label={t("ابحث عن طبق", "Rechercher un plat")} placeholder={t("ما الذي تشتهيه اليوم؟", "Qu’est-ce qui vous fait envie ?")} value={search.q ?? ""} onChange={e => update({q:e.target.value})}/>{search.q && <button onClick={() => update({q:""})} aria-label={t("مسح البحث", "Effacer la recherche")}><X size={15}/></button>}</label></div>
          <div className="results-heading"><h3>{t(currentCategory?.ar ?? "كل المنيو", currentCategory?.fr ?? "Tout le menu")}</h3><span>{results.length} {t("اختيارًا لذيذًا", "choix savoureux")}</span></div>
          <div className="dish-grid">{results.map(d => <button className={`dish-card ${d.image ? "" : "compact-card"}`} key={d.id} onClick={() => setDish(d)} aria-label={t(`عرض ${d.ar}`, `Voir ${d.fr}`)}>{d.image ? <div className="dish-image"><img src={d.image} alt={t(d.ar,d.fr)} loading="lazy"/>{d.id === "box-ailes" && <span className="dish-badge"><Flame size={12}/>{t("توقيعنا", "Signature")}</span>}</div> : <div className="extra-icon"><Utensils size={22}/></div>}<div className="dish-info"><h4>{t(d.ar,d.fr)}</h4><span className="dish-subtitle" dir={french ? "rtl" : "ltr"}>{t(d.fr,d.ar)}</span>{d.description && <p>{t(d.description,d.descriptionFr)}</p>}<div className="dish-price"><strong>{d.price} <small>{t("دج", "DA")}</small></strong><span className="dish-arrow"><ArrowUpRight size={16}/></span></div></div></button>)}</div>
          {results.length === 0 && <div className="empty-state"><Search size={30}/><h3>{t("لم نجد هذا الطبق", "Aucun plat trouvé")}</h3><p>{t("جرّب اسمًا آخر أو تصفّح كل المنيو.", "Essayez un autre nom ou explorez tout le menu.")}</p><button className="button" onClick={() => update({q:"",category:"all"})}>{t("عرض كل المنيو", "Voir tout le menu")}</button></div>}
          <div className="menu-footnote">✧ {t("جميع الأسعار بالدينار الجزائري. للاستفسار عن التوفّر، تواصل معنا على واتساب.", "Tous les prix sont en dinars algériens. Contactez-nous sur WhatsApp pour les disponibilités.")}</div>
        </section>
        <section id="contact" className="contact-section wrap"><div className="contact-card"><Crown size={38} strokeWidth={1.3}/><div><div className="eyebrow">{t("يسعدنا تواصلك", "PARLONS SAVEURS")}</div><h2>{t("النكهة تبدأ… برسالة", "Tout commence par un message")}</h2><p>{t("عندك سؤال عن أطباقنا؟ نحن هنا لمساعدتك.", "Une question sur nos plats ? Nous sommes là pour vous.")}</p></div><a className="button contact-button" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={19}/>{t("تواصل عبر واتساب", "Écrivez-nous sur WhatsApp")}<ArrowUpRight size={18}/></a></div></section>
      </main>
      <footer className="wrap"><div className="footer-top"><div className="brand"><Crown size={31}/><span><strong>إمبراطور الجناح</strong><small>EMPEREUR DES AILES</small></span></div><p>{t("خلّي الجوع يطير…", "Laissez la faim s’envoler…")}</p><div className="social-links"><a href="https://www.snapchat.com/add/empereur_ailles" target="_blank" rel="noreferrer">Snapchat <ArrowUpRight size={13}/></a><a href="https://www.tiktok.com/@empereur_ailes" target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={13}/></a><a href={wa} target="_blank" rel="noreferrer">WhatsApp <MessageCircle size={14}/></a></div></div><div className="footer-bottom"><span>© 2026 {t("إمبراطور الجناح. جميع الحقوق محفوظة.", "Empereur des Ailes. Tous droits réservés.")}</span><span><MapPin size={13}/>{t("وهران، الجزائر", "Oran, Algérie")}</span></div></footer>
      <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label={t("تواصل عبر واتساب", "Contacter sur WhatsApp")}><MessageCircle size={26}/></a>
      {ready && <span className="sr-only" data-testid="menu-ready">{t("المنيو جاهز", "Menu prêt")}</span>}
      <Dialog open={bookOpen} onOpenChange={setBookOpen}><DialogContent className="book-dialog" dir={french ? "ltr" : "rtl"}><DialogTitle>{t("كتاب المنيو", "Le livre du menu")}</DialogTitle><DialogDescription>{t("صفحات المنيو الأصلية — تصفّح على راحتك", "Les pages de notre menu original")}</DialogDescription><div className="book-page"><img src={bookPages[page]} alt={t(`صفحة المنيو ${page+1}`, `Page du menu ${page+1}`)}/></div><div className="book-pagination"><button className="button button-outline" onClick={() => setPage(p => p-1)} disabled={page === 0} aria-label={t("الصفحة السابقة", "Page précédente")}><ChevronRight size={18}/>{t("السابق", "Précédent")}</button><span dir="ltr">{page+1} / {bookPages.length}</span><button className="button" onClick={() => setPage(p => p+1)} disabled={page === bookPages.length-1} aria-label={t("الصفحة التالية", "Page suivante")}>{t("التالي", "Suivant")}<ChevronLeft size={18}/></button></div></DialogContent></Dialog>
      <Dialog open={dish !== null} onOpenChange={open => { if (!open) setDish(null); }}><DialogContent className="detail-dialog" dir={french ? "ltr" : "rtl"}>{dish && <>{dish.image && <img className="detail-image" src={dish.image} alt={t(dish.ar,dish.fr)}/>}<DialogTitle>{t(dish.ar,dish.fr)}</DialogTitle><DialogDescription>{t(dish.description || dish.ar,dish.descriptionFr || dish.fr)}</DialogDescription><strong className="detail-price">{dish.price} {t("دج", "DA")}</strong><a className="button" href={whatsappUrl(t(`مرحبًا، أود الاستفسار عن ${dish.ar} (${dish.price} دج).`, `Bonjour, je souhaite me renseigner sur ${dish.fr} (${dish.price} DA).`))} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{t("استفسر عن هذا الطبق", "Se renseigner sur ce plat")}</a></>}</DialogContent></Dialog>
    </div>
  );
}
