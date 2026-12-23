import seo from "./seo.json";
import { HeroFilm } from "./HeroFilm";
import { Videos } from "./Videos";
import logo from "./logo.jpg";
import form from "./school_application.pdf?inline";
import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter, Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  Menu,
  X,
  MapPin,
  BookOpen,
  GraduationCap,
  Library,
  Languages,
  Newspaper,
  Images,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import { pages, school, stages, posts, photos, categories, info } from "./data";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/noto-sans-tamil";
import "./style.css";
const Router = location.protocol === "file:" ? HashRouter : BrowserRouter;
const map =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(school.name + ", " + school.address);
function App() {
  const path = useLocation().pathname.replace(/^\/|\/$/g, "");
  const [route, slug] = path.split("/");
  const [ta, set] = useState(localStorage.getItem("language") === "ta");
  const [menu, open] = useState(false);
  const t = (a: string, b: string) => (ta ? b : a);
  const page = pages.find((p) => p[0] === route);
  const stories = posts
    .filter((p) => p.published)
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date),
    );
  const article = stories.find((p) => p.slug === slug);
  const valid =
    page &&
    (route === "campus-chronicle"
      ? (!slug || article) && path.split("/").length <= 2
      : path === route);
  const title = valid ? article?.title[+ta] || page[1 + Number(ta)] : "404";
  useEffect(() => {
    document.documentElement.lang = t("en", "ta");
    localStorage.setItem("language", t("en", "ta"));
    const entry = Object.hasOwn(seo,path) ? seo[path as keyof typeof seo] : undefined;
    document.title = !ta && entry ? entry[0] : title+" | "+school.name+" • Gudalur, Theni";
    document.querySelector('meta[name="description"]')?.setAttribute("content",ta ? title+" | மழலையர் மெட்ரிக் மேல்நிலைப் பள்ளி, கூடலூர், தேனி. எல்.கே.ஜி. முதல் பன்னிரண்டாம் வகுப்பு வரை." : entry?.[1] || title);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if(canonical)canonical.href=new URL('/'+path,canonical.href).href;
    document.querySelector('meta[name="robots"]')?.setAttribute("content",valid?"index,follow":"noindex");
  }, [title,ta,path,valid]);
  useEffect(() => {
    open(false);
    window.scrollTo(0, 0);
  }, [path]);
  const contacts = (
    <div className="contacts">
      <a href="tel:+914554230300">{t("Landline", "தொலைபேசி")} 04554-230300</a>
      <a href="tel:+919364231074">
        {t("Alternate", "மாற்று எண்")} +91 93642 31074
      </a>
      <a href="mailto:mmsmatricgdr@gmail.com">mmsmatricgdr@gmail.com</a>
    </div>
  );
  const brand = (
    <Link to="/" className="brand">
      <img src={logo} alt="Mazhalaiyar" />
      <div>
        Mazhalaiyar<small>Matriculation Higher Secondary School</small>
      </div>
    </Link>
  );
  const activities = (
    <section className="life">
      <div>
        <small>{t("Student life", "மாணவர் வாழ்க்கை")}</small>
        <h2>{t("Beyond the classroom", "வகுப்பறைக்கு அப்பால்")}</h2>
      </div>
      <div>
        {[
          [
            t("Classes", "பயிற்சிகள்"),
            t("Yoga", "யோகா"),
            t("Karate", "கராத்தே"),
            t("Judo", "ஜூடோ"),
          ],
          [
            t("Student groups", "மாணவர் அமைப்புகள்"),
            t("National Cadet Corps (NCC)", "தேசிய மாணவர் படை (NCC)"),
            t("Red Cross", "செஞ்சிலுவைச் சங்கம்"),
          ],
        ].map(([name, ...items]) => (
          <div className="activity" key={name}>
            <strong>{name}</strong>
            <span>{items.join("  ·  ")}</span>
          </div>
        ))}
      </div>
    </section>
  );
  const stageList = (
    <div className="stages">
      {stages.map(([level, en, tm, body, bt], i) => {
        const Icon = [
          BookOpen,
          BookOpen,
          Library,
          GraduationCap,
          GraduationCap,
        ][i];
        return (
          <div key={level}>
            <Icon />
            <small>
              {t("Classes", "வகுப்புகள்")} {level}
            </small>
            <h3>{t(en, tm)}</h3>
            <p>{t(body, bt)}</p>
          </div>
        );
      })}
    </div>
  );
  const call = (
    <a className="btn gold" href={"tel:" + school.phone}>
      <Phone size={16} />
      +91 73737 04429
    </a>
  );
  const nav = pages.slice(0, 8).map(([id, en, tm]) => (
    <Link
      key={id}
      to={"/" + id}
      onClick={() => open(false)}
      aria-current={id === route ? "page" : undefined}
    >
      {t(en, tm)}
    </Link>
  ));
  return (
    <>
      <a
        className="sr-only focus:not-sr-only"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          {brand}
          <nav className={menu ? "shown" : ""}>{nav}</nav>
          <button className="lang" onClick={() => set(!ta)}>
            <Languages size={17} />
            {t("தமிழ்", "EN")}
          </button>
          <button
            className="toggle"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => open(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main key={path} id="main" tabIndex={-1}>
        {!path ? (
          <>
            <section className="hero">
              <HeroFilm ta={ta} />
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="wrap"
              >
                <small>
                  <i /> {t("Gudalur • Theni District", "கூடலூர் • தேனி மாவட்டம்")}
                </small>
                <h1>
                  {t("Nurturing Minds.", "அறிவை வளர்த்து,")}
                  <br />
                  <em>{t("Shaping Futures.", "எதிர்காலம் படைப்போம்.")}</em>
                </h1>
                <p>
                  {t(
                    "A journey of learning and personal growth, from the first years of school through Class XII.",
                    "எல்.கே.ஜி. முதல் பன்னிரண்டாம் வகுப்பு வரை கல்வியும் தனித்திறனும் வளரும் பயணம்.",
                  )}
                </p>
                <div className="actions">
                  <Link to="/about" className="btn gold">
                    {t("Explore Our School", "பள்ளி அறிமுகம்")}
                    <ArrowRight size={18} />
                  </Link>
                  <Link className="btn line" to="/admissions">
                    {t("Admission Enquiry", "சேர்க்கை விவரம்")}
                    <ChevronRight size={17} />
                  </Link>
                </div>
              </motion.div>
            </section>
            <div className="strip">
              <div className="wrap facts">
                {[
                  [
                    GraduationCap,
                    t("LKG – Class XII", "எல்.கே.ஜி. – XII"),
                    t(
                      "Kindergarten to Higher Secondary",
                      "மழலையர் வகுப்பு முதல் மேல்நிலை வரை",
                    ),
                  ],
                  [
                    BookOpen,
                    t("Recognised School", "அங்கீகாரம் பெற்ற பள்ளி"),
                    t("Private Unaided", "தனியார் சுயநிதி"),
                  ],
                  [
                    MapPin,
                    t("Gudalur, Theni", "கூடலூர், தேனி"),
                    t("Tamil Nadu, India", "தமிழ்நாடு, இந்தியா"),
                  ],
                ].map(([Icon, label, sub]) => (
                  <div key={String(label)}>
                    <Icon size={34} strokeWidth={1.4} />
                    <div>
                      <h3>{String(label)}</h3>
                      {String(sub)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <section className="wrap section">
              <small>{t("Our school", "எங்கள் பள்ளி")}</small>
              <h2>
                {t("Welcome to Mazhalaiyar", "மழலையர் பள்ளிக்கு வரவேற்கிறோம்")}
              </h2>
              <p>{info.about[0][2 + Number(ta)]}</p>
              <Link className="more" to="/facilities">
                {t("Explore facilities", "வசதிகள்")} →
              </Link>
              {stageList}
              <Link className="more" to="/academics">
                {t("Explore academics", "கல்வி விவரம்")} →
              </Link>
              {activities}
              <h2 className="mt-16">
                {t("Campus Chronicle", "பள்ளிச் செய்திகள்")}
              </h2>
              <Feed home ta={ta} stories={stories} />
              <Link className="more" to="/campus-chronicle">
                {t("All updates", "அனைத்துச் செய்திகள்")} →
              </Link>
              <Videos ta={ta} />
              {photos.length > 0 && (
                <Link to="/gallery">
                  <img
                    className="w-full max-h-96 object-cover"
                    src={photos[0].src}
                    alt={photos[0].caption[+ta]}
                  />
                  {t("Gallery", "படங்கள்")}
                </Link>
              )}
              <h2 className="mt-16">
                {t(
                  "Begin your child’s learning journey",
                  "உங்கள் குழந்தையின் கல்விப் பயணத்தைத் தொடங்குங்கள்",
                )}
              </h2>
              <div className="actions">
                {call}
                <Link to="/admissions">
                  {t("Admission information", "சேர்க்கை விவரம்")} →
                </Link>
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="mast">
              <div className="wrap">
                <small>Mazhalaiyar • Gudalur</small>
                <h1>{title}</h1>
              </div>
            </section>
            <section className="wrap section">
              {valid && route === "admissions" && (
                <div className="p-6 bg-[#faf6ec]">
                  <h3>{t("Application for admission", "சேர்க்கை விண்ணப்பம்")}</h3>
                  <p>
                    {t(
                      "Download and print both pages. Contact the school office for submission instructions.",
                      "இரு பக்கங்களையும் பதிவிறக்கி அச்சிடவும். சமர்ப்பிக்கும் முறையைப் பள்ளியில் கேட்டறியவும்.",
                    )}
                  </p>
                  <a
                    className="btn gold w-fit mt-4"
                    href={form}
                    download="school_application.pdf"
                  >
                    {t("Download application", "விண்ணப்பத்தைப் பதிவிறக்கவும்")} ↓ PDF
                    · 467 KB
                  </a>
                </div>
              )}
              {!valid ? (
                <Link to="/">← {t("Return home", "முகப்பு")}</Link>
              ) : article ? (
                <>
                  {article.image && <img src={article.image} alt="" />}
                  <small>
                    {article.date} {article.author}
                  </small>
                  <p>{article.body[+ta]}</p>
                  <Link to="/campus-chronicle">
                    ← {t("All stories", "செய்திகள்")}
                  </Link>
                </>
              ) : route === "campus-chronicle" ? (
                <Feed ta={ta} stories={stories} />
              ) : route === "gallery" ? (
                <>
                  <Videos ta={ta} />
                  <h2>{ta ? "புகைப்படங்கள்" : "Photo albums"}</h2>
                  <Gallery ta={ta} />
                </>
              ) : route === "academics" ? (
                <>
                  {stageList}
                  {activities}
                </>
              ) : route === "contact" ? (
                <div className="split location">
                  <div>
                    <h2>{school.name}</h2>
                    <p>{school.address}</p>
                    {contacts}
                    <a className="more" href={map}>
                      {t("Find school on Google Maps", "வரைபடத்தில் காண்க")} ↗
                    </a>
                  </div>
                  <div>
                    <iframe
                      title={t("School location", "பள்ளி அமைவிடம்")}
                      src={
                        "https://www.google.com/maps?output=embed&z=16&q=" +
                        encodeURIComponent(
                          school.name +
                            ", Middle Street, Gudalur, Theni, Tamil Nadu 625518",
                        )
                      }
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <p className="text-sm">
                      {t(
                        "Internet access is required for the map.",
                        "வரைபடத்தைக் காண இணைய இணைப்பு தேவை.",
                      )}
                    </p>
                  </div>
                </div>
              ) : (
                info[route]?.map((row) => (
                  <div className="row" key={row[0]}>
                    <h3>{row[+ta]}</h3>
                    <p>{row[2 + Number(ta)]}</p>
                  </div>
                ))
              )}
              {valid && route === "about" && (
                <>
                  <h2 className="mt-12">
                    {t("Leadership & faculty", "தலைமை மற்றும் ஆசிரியர்கள்")}
                  </h2>
                  <div className="split">
                    <figure>
                      <img
                        className="groupPhoto"
                        src={photos[1].src}
                        alt={photos[1].caption[+ta]}
                      />
                      <figcaption>{photos[1].caption[+ta]}</figcaption>
                    </figure>
                    <div className="people">
                      {[
                        "Mrs. K. Shahila",
                        "Mrs. J. Nazeema",
                        "Mrs. P. Kalavathi",
                        "Mrs. N. Sudha",
                        "Mrs. R. Kavitha",
                        "Mr. P. Vijay",
                        "Mrs. R. Mahalakshmi",
                      ].map((name, i) => (
                        <article key={name}>
                          <h3>{name}</h3>
                          {i === 0
                            ? t("Principal", "முதல்வர்")
                            : i === 1
                              ? t("Vice Principal", "துணை முதல்வர்")
                              : t("Faculty member", "ஆசிரியர்")}
                        </article>
                      ))}
                    </div>
                  </div>
                </>
              )}
              {valid && (
                <div className="actions">
                  {call}
                  <Link to="/">{t("Home", "முகப்பு")} →</Link>
                </div>
              )}
            </section>
          </>
        )}
      </main>
      <footer>
        <div className="wrap">
          {brand}
          <p>{school.address}</p>
          {contacts}
          <a href={map}>{t("Directions", "வழிகாட்டி")} ↗</a> ·{" "}
          <a href={"tel:" + school.phone}>+91 73737 04429</a>
          <div className="links">
            {nav}
            {pages.slice(8).map((p) => (
              <Link key={p[0]} to={"/" + p[0]}>
                {p[1 + Number(ta)]}
              </Link>
            ))}
          </div>
          © {new Date().getFullYear()} {school.name}
          <div className="mt-5 border-t border-white/15 pt-4 text-center text-sm tracking-wide text-slate-300">
            This website was developed by{" "}
            <a
              href="https://mastermindinnovatesphere.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C6A052] hover:text-white transition-colors duration-300"
            >
              Mastermind Innovate Sphere
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
function Feed({
  ta,
  stories,
  home = false,
}: {
  ta: boolean;
  stories: typeof posts;
  home?: boolean;
}) {
  const [cat, set] = useState(0),
    [q, search] = useState(""),
    [n, more] = useState(6);
  const list = stories.filter(
    (p) =>
      (!cat || p.category === cat) &&
      p.title.join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      {!home && stories.length > 0 && (
        <>
          <input
            className="border p-3"
            aria-label="Search"
            placeholder={ta ? "தேடுக" : "Search stories"}
            value={q}
            onChange={(e) => search(e.target.value)}
          />
          <div className="actions">
            {categories.map((a, i) => (
              <button
                key={i}
                className={"btn " + (cat === i ? "gold" : "")}
                onClick={() => set(i)}
              >
                {a[+ta]}
              </button>
            ))}
          </div>
        </>
      )}
      {!list.length ? (
        <p className="empty">
          <Newspaper />
          {stories.length
            ? ta
              ? "முடிவுகள் இல்லை"
              : "No matches"
            : ta
              ? "பள்ளிச் செய்திகள், நிகழ்வுகள் மற்றும் சாதனைகள் இங்கே வெளியிடப்படும்."
              : "School news, events and achievements will appear here when published."}
        </p>
      ) : (
        list.slice(0, home ? 3 : n).map((p) => (
          <Link key={p.slug} className="row" to={"/campus-chronicle/" + p.slug}>
            {p.image && <img width="220" src={p.image} alt="" />}
            <div>
              <small>
                {p.date} · {categories[p.category][+ta]}
              </small>
              <h3>{p.title[+ta]}</h3>
            </div>
          </Link>
        ))
      )}
      {!home && list.length > n && (
        <button onClick={() => more(n + 6)}>
          {ta ? "மேலும்" : "Load more"}
        </button>
      )}
    </>
  );
}
function Gallery({ ta }: { ta: boolean }) {
  const [album, set] = useState(""),
    [i, show] = useState(-1);
  const list = photos.filter((p) => !album || album === p.album);
  const move = (v: number) => show((i + v + list.length) % list.length);
  if (!photos.length)
    return (
      <p className="empty">
        <Images />
        {ta
          ? "பள்ளி அங்கீகரித்த புகைப்படங்கள் இங்கு வெளியாகும்."
          : "The school’s photo albums will appear here once approved."}
      </p>
    );
  return (
    <>
      <select aria-label="Albums" onChange={(e) => set(e.target.value)}>
        <option value="">{ta ? "அனைத்தும்" : "All albums"}</option>
        {Array.from(new Set(photos.map((p) => p.album))).map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>
      <div className="grid sm:grid-cols-3 gap-4">
        {list.map((p, j) => (
          <button key={p.src} onClick={() => show(j)}>
            <img loading="lazy" src={p.src} alt={p.caption[+ta]} />
          </button>
        ))}
      </div>
      <Dialog.Root open={i >= 0} onOpenChange={() => show(-1)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/90 z-40" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-8 z-50 text-white flex flex-col items-center justify-center"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") move(-1);
              if (e.key === "ArrowRight") move(1);
            }}
          >
            <Dialog.Title>{list[i]?.caption[+ta]}</Dialog.Title>
            <img
              className="max-h-[70vh]"
              src={list[i]?.src}
              alt={list[i]?.caption[+ta]}
            />
            <div className="actions">
              <button aria-label="Previous" onClick={() => move(-1)}>
                <ChevronLeft />
              </button>
              <Dialog.Close aria-label="Close">
                <X />
              </Dialog.Close>
              <button aria-label="Next" onClick={() => move(1)}>
                <ChevronRight />
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <Router>
      <App />
    </Router>
  </MotionConfig>,
);
