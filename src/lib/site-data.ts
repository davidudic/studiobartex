import {
  Bath,
  BookOpen,
  DoorOpen,
  Fence,
  GalleryHorizontal,
  Hammer,
  Home,
  PanelsTopLeft,
  Ruler,
  ShieldCheck,
  Sofa,
  Sparkles,
  Trees,
  Utensils,
  Warehouse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const baseUrl = "https://www.studiobartex.cz";

export const contact = {
  phone: "+420 602 100 477",
  phoneHref: "tel:+420602100477",
  email: "info@studiobartex.cz",
  emailHref: "mailto:info@studiobartex.cz",
  area: "Liberec a realizace po celé ČR",
};

export const brand = {
  name: "Studio Bartex",
  claim: "Kuchyně, dřevo a zakázková výroba",
};

export const businessDescription =
  "Studio Bartex navrhuje, vyrábí a montuje kuchyně, koupelny, nábytek, pergoly, terasy, ploty a brány na míru.";

export const serviceArea = ["Liberec", "Česká republika"];

export type ImageAsset = {
  src: string;
  alt: string;
};

export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  category: "interior" | "exterior";
  icon: LucideIcon;
  image: ImageAsset;
  summary: string;
  description: string;
  bullets: string[];
  features: string[];
  offerings: ServiceOffering[];
  gallery: ImageAsset[];
  seoTitle: string;
  seoDescription: string;
};

export type ServiceOffering = {
  title: string;
  text: string;
  points: string[];
  image: ImageAsset;
  href?: string;
};

export type KitchenStylePage = {
  slug: string;
  title: string;
  navLabel: string;
  eyebrow: string;
  description: string;
  summary: string;
  bullets: string[];
  image: ImageAsset;
  gallery: ImageAsset[];
  seoTitle: string;
  seoDescription: string;
};

const image = (name: string, alt: string): ImageAsset => ({
  src: `/images/projects/${name}`,
  alt,
});

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${baseUrl}${path}`;

export const imageUrl = (asset: ImageAsset) => absoluteUrl(asset.src);

export const services: Service[] = [
  {
    slug: "kuchyne",
    title: "Kuchyně na míru",
    navLabel: "Kuchyně",
    category: "interior",
    icon: Utensils,
    image: image("kitchen-modern-01.webp", "Moderní kuchyňská linka na míru po montáži"),
    summary:
      "Ergonomické kuchyně od návrhu po montáž, sladěné s prostorem, spotřebiči i každodenním provozem.",
    description:
      "Kuchyň navrhujeme tak, aby dobře vypadala a zároveň fungovala při každém vaření. Řešíme dispozici, pracovní zóny, úložné prostory, materiály, osvětlení i detaily montáže.",
    bullets: [
      "2-3 návrhy a úpravy podle vašich připomínek",
      "moderní, klasické i cenově úsporné řešení",
      "zaměření, výroba, doprava a odborná montáž",
    ],
    features: ["3D návrh", "výběr materiálů", "instalace spotřebičů", "rekonstrukce kuchyní"],
    offerings: [
      {
        title: "Moderní kuchyně",
        text: "Čisté linie, vestavné spotřebiče a chytré úložné prvky pro domy i byty, kde má kuchyň působit klidně a zároveň vydržet každodenní provoz.",
        points: ["bezúchytkové i klasické otevírání", "pracovní zóny podle vaření", "sladění světla, spotřebičů a úložných míst"],
        image: image("kitchen-modern-03.webp", "Moderní kuchyň na míru s vestavnými spotřebiči"),
        href: "/moderni-kuchyne",
      },
      {
        title: "Klasické kuchyně",
        text: "Teplejší materiály, rámová dvířka a tradičnější detail pro interiéry, kde má kuchyně působit útulně a nadčasově.",
        points: ["výběr dekorů a profilů", "pevné pracovní plochy", "návrh jídelní části i ostrůvku"],
        image: image("kitchen-classic-01.webp", "Klasická kuchyně na míru s ostrůvkem"),
        href: "/klasicke-kuchyne",
      },
      {
        title: "Rekonstrukce kuchyně",
        text: "Pomůžeme promyslet novou dispozici, úpravu rozvodů i montáž tak, aby výsledek dával smysl pro současný provoz domácnosti.",
        points: ["zaměření stávajícího prostoru", "2-3 návrhové varianty", "doprava, montáž a doladění detailů"],
        image: image("kitchen-modern-01.webp", "Dokončená kuchyňská realizace v rodinném domě"),
      },
    ],
    gallery: [
      image("kitchen-modern-01.webp", "Moderní kuchyňská realizace s čistými liniemi"),
      image("homepage-hero.webp", "Kuchyňská linka s ostrůvkem a vestavnými spotřebiči"),
      image("kitchen-modern-03.webp", "Světlá kuchyně na míru v rodinném domě"),
      image("kitchen-modern-04.webp", "Detail kuchyňské sestavy a pracovních ploch"),
      image("kitchen-modern-05.webp", "Moderní kuchyně s vysokými vestavnými skříněmi"),
      image("kitchen-modern-10.webp", "Moderní kuchyň po dokončení montáže"),
      image("kitchen-detail-1.webp", "Světlá kuchyně na míru s horními skříňkami"),
      image("kitchen-detail-2.webp", "Realizovaná kuchyňská linka v rodinném domě"),
      image("kitchen-classic-01.webp", "Klasická kuchyně na míru"),
      image("kitchen-classic-02.webp", "Kuchyňská realizace v tradičnějším stylu"),
      image("kitchen-classic-03.webp", "Klasická kuchyňská linka s dekorativními dvířky"),
      image("kitchen-classic-08.webp", "Tradiční kuchyně na míru s pracovní plochou"),
    ],
    seoTitle: "Kuchyně na míru Liberec a ČR",
    seoDescription:
      "Zakázková výroba kuchyní na míru od návrhu po montáž. Studio Bartex připraví praktické a přesné řešení pro váš domov.",
  },
  {
    slug: "koupelny",
    title: "Koupelny a koupelnový nábytek",
    navLabel: "Koupelny",
    category: "interior",
    icon: Bath,
    image: image("bathroom-hero.webp", "Koupelna na míru s nábytkem a obklady"),
    summary:
      "Koupelny, které spojují odolné materiály, úložný prostor a čistý detail kolem sanity.",
    description:
      "Pomůžeme s návrhem rozvržení, výběrem povrchů i výrobou koupelnového nábytku. Cílem je koupelna, která se dobře udržuje a působí klidně i po letech používání.",
    bullets: [
      "návrh prostoru, nábytku a praktických úložných míst",
      "odolné materiály vhodné do vlhkého prostředí",
      "rekonstrukce i kompletní realizace nové koupelny",
    ],
    features: ["koupelnové skříňky", "umyvadlové desky", "rekonstrukce", "montáž"],
    offerings: [
      {
        title: "Kompletní koupelny",
        text: "Návrh koupelny řešíme jako celek: dispozici, nábytek, obklady, úložný prostor i návaznost na sanity a technické prvky.",
        points: ["praktické rozvržení malé i větší koupelny", "snadná údržba povrchů", "čisté napojení detailů"],
        image: image("bathroom-detail-3.webp", "Kompletní koupelnová realizace s obkladem"),
      },
      {
        title: "Koupelnový nábytek",
        text: "Skříňky, desky a niky vyrábíme přesně podle prostoru, aby v koupelně nevznikaly zbytečné spáry ani nevyužitá místa.",
        points: ["odolné materiály do vlhka", "umyvadlové skříňky a vysoké sestavy", "přesná montáž k obkladům"],
        image: image("bathroom-furniture.webp", "Koupelnový nábytek vyrobený na míru"),
      },
      {
        title: "Rekonstrukce koupelny",
        text: "U rekonstrukcí pomůžeme sladit praktické požadavky s novým vzhledem, aby koupelna nepůsobila přeplněně a fungovala dlouhodobě.",
        points: ["návrh úložných míst", "výběr povrchů a vybavení", "návaznost na stávající rozměry"],
        image: image("bathroom-detail-5.webp", "Koupelna po kompletní rekonstrukci"),
      },
    ],
    gallery: [
      image("bathroom-hero.webp", "Koupelna na míru s obkladem a nábytkem"),
      image("bathroom-detail-1.webp", "Detail koupelny s obkladem a zařizovacími prvky"),
      image("bathroom-detail-2.webp", "Moderní koupelnový prostor po rekonstrukci"),
      image("bathroom-detail-3.webp", "Koupelnová realizace s přesným napojením detailů"),
      image("bathroom-detail-4.webp", "Koupelna s odolnými povrchy"),
      image("bathroom-detail-5.webp", "Koupelna po kompletní realizaci"),
      image("bathroom-detail-6.webp", "Detail vybavení koupelny"),
      image("bathroom-furniture.webp", "Koupelnový nábytek vyrobený na míru"),
    ],
    seoTitle: "Koupelny a koupelnový nábytek na míru",
    seoDescription:
      "Návrh a realizace koupelen, výroba koupelnového nábytku a rekonstrukce koupelen od Studio Bartex.",
  },
  {
    slug: "nabytek-na-miru",
    title: "Nábytek na míru",
    navLabel: "Nábytek na míru",
    category: "interior",
    icon: Sofa,
    image: image("wardrobe-detail-1.webp", "Zakázkový nábytek a úložný prostor na míru"),
    summary:
      "Nábytek, který přesně sedí do prostoru a sjednotí interiér materiálem, barvou i detailem.",
    description:
      "Vyrábíme jednotlivé kusy i celé sestavy. Každý projekt řešíme podle rozměrů, provozu domácnosti a požadovaného vzhledu, aby výsledek nepůsobil jako kompromis.",
    bullets: [
      "zaměření a návrh podle konkrétní místnosti",
      "volba materiálů, barev, kování a detailů",
      "výroba a montáž jednoho kusu i celé sestavy",
    ],
    features: ["skříně", "komody", "pracovny", "obývací sestavy"],
    offerings: [
      {
        title: "Vestavěné sestavy",
        text: "Nábytek navržený přesně do nik, šikmin, chodeb nebo ložnic, kde běžný rozměr nedokáže využít prostor naplno.",
        points: ["zaměření atypických míst", "vnitřní členění podle používání", "materiálové sladění s interiérem"],
        image: image("wardrobe-detail-3.webp", "Vestavěná nábytková sestava s policemi"),
      },
      {
        title: "Obývací a TV sestavy",
        text: "Nízké skříňky, TV stěny, police a úložné prvky, které skryjí kabeláž a nepůsobí v místnosti zbytečně těžce.",
        points: ["čisté vedení kabelů", "otevřené i uzavřené úložné části", "přesné rozměry podle techniky"],
        image: image("tv-furniture-hero.webp", "TV sestava a obývací nábytek na míru"),
      },
      {
        title: "Knihovny a pracovny",
        text: "Regály, police a pracovní sestavy pro knihy, dokumenty i dekorace, navržené podle šířky stěny a skutečné zátěže.",
        points: ["pevné police pro každodenní používání", "kombinace otevřených a uzavřených částí", "řešení přes celou stěnu"],
        image: image("bookshelf-hero.webp", "Knižní regál na míru v interiéru"),
      },
    ],
    gallery: [
      image("wardrobe-hero.webp", "Vestavěný nábytek na míru"),
      image("wardrobe-detail-1.webp", "Zakázkový nábytek s přesným osazením"),
      image("wardrobe-detail-2.webp", "Úložný prostor navržený podle interiéru"),
      image("wardrobe-detail-3.webp", "Vestavěná skříň s členěním"),
      image("wardrobe-detail-4.webp", "Šatní sestava na míru"),
      image("wardrobe-detail-5.webp", "Nábytková sestava na míru"),
      image("tv-furniture-hero.webp", "TV nábytek v moderním interiéru"),
      image("bookshelf-hero.webp", "Knižní regál a úložný nábytek"),
    ],
    seoTitle: "Nábytek na míru Liberec a ČR",
    seoDescription:
      "Zakázková výroba nábytku na míru pro interiéry, vestavěné prvky, obývací sestavy a úložné prostory.",
  },
  {
    slug: "vestavene-skrine",
    title: "Vestavěné skříně",
    navLabel: "Vestavěné skříně",
    category: "interior",
    icon: DoorOpen,
    image: image("wardrobe-hero.webp", "Vestavěná skříň na míru se zrcadlovými dveřmi"),
    summary:
      "Úložná řešení, která využijí každý centimetr ložnice, chodby, pracovny nebo technické místnosti.",
    description:
      "Vestavěnou skříň navrhujeme podle reálného obsahu, který má pojmout. Kombinujeme police, šatní tyče, zásuvky, výsuvy a dvířka tak, aby byl prostor přehledný.",
    bullets: [
      "posuvné i klasické dveře",
      "vnitřní členění podle používání",
      "přesné osazení do nik, šikmin a atypických prostorů",
    ],
    features: ["chodby", "ložnice", "šatny", "pracovny"],
    offerings: [
      {
        title: "Skříně do ložnice a chodby",
        text: "Skříň navrhneme podle věcí, které má pojmout, ne jen podle volné stěny. Díky tomu se lépe používá každý den.",
        points: ["police, tyče, zásuvky i výsuvy", "posuvné nebo klasické dveře", "přesné osazení od podlahy ke stropu"],
        image: image("wardrobe-detail-1.webp", "Vestavěná skříň na míru v interiéru"),
      },
      {
        title: "Šatny a technické úložné prostory",
        text: "Přehledné členění pro oblečení, úklidové vybavení, sezonní věci nebo technické místnosti bez hluchých koutů.",
        points: ["vnitřní členění podle obsahu", "řešení nik a šikmin", "odolné kování pro časté používání"],
        image: image("wardrobe-detail-4.webp", "Šatní sestava na míru"),
      },
    ],
    gallery: [
      image("wardrobe-detail-1.webp", "Detail vestavěné skříně na míru"),
      image("wardrobe-detail-2.webp", "Šatní skříň s praktickým vnitřním členěním"),
      image("wardrobe-detail-3.webp", "Vestavěná skříň s policemi a úložným prostorem"),
      image("wardrobe-detail-4.webp", "Skříňová sestava na míru"),
      image("wardrobe-detail-5.webp", "Detail dvířek a úložného řešení"),
      image("wardrobe-detail-6.webp", "Atypická vestavěná skříň"),
      image("wardrobe-hero.webp", "Realizace vestavěné skříně"),
    ],
    seoTitle: "Vestavěné skříně na míru",
    seoDescription:
      "Vestavěné skříně, šatny a úložné prostory na míru s přesným zaměřením a montáží.",
  },
  {
    slug: "koupelnovy-nabytek",
    title: "Koupelnový nábytek",
    navLabel: "Koupelnový nábytek",
    category: "interior",
    icon: PanelsTopLeft,
    image: image("bathroom-furniture.webp", "Koupelnová skříňka a deska vyrobená na míru"),
    summary:
      "Skříňky, desky a úložné prvky do koupelny, které odolají vlhkosti a sedí na milimetr.",
    description:
      "Koupelnový nábytek řešíme s ohledem na sanitární prvky, údržbu a vlhkost. Výsledkem je čisté napojení na obklady, umyvadla i technické prvky.",
    bullets: [
      "umyvadlové skříňky a desky",
      "odolné materiály a snadná údržba",
      "přesná montáž v hotové i rekonstruované koupelně",
    ],
    features: ["umyvadlové zóny", "vysoké skříňky", "niky", "police"],
    offerings: [
      {
        title: "Umyvadlové skříňky a desky",
        text: "Nejvíc používanou část koupelny vyrábíme přesně podle umyvadla, sifonu, obkladů a prostoru kolem uživatele.",
        points: ["přesné výřezy a napojení", "odolné desky do vlhka", "zásuvky a úložné místo bez kompromisů"],
        image: image("bathroom-furniture-02.webp", "Umyvadlová skříňka na míru"),
      },
      {
        title: "Vysoké skříňky a niky",
        text: "Úložný prostor pro ručníky, kosmetiku a drobnosti tak, aby koupelna zůstala čistá a dobře se udržovala.",
        points: ["využití úzkých míst", "kombinace polic a dvířek", "sladění s obkladem a sanitou"],
        image: image("bathroom-furniture-04.webp", "Koupelnový nábytek s deskou na míru"),
      },
    ],
    gallery: [
      image("bathroom-furniture.webp", "Koupelnový nábytek na míru"),
      image("bathroom-furniture-02.webp", "Koupelnová skříňka s úložným prostorem"),
      image("bathroom-furniture-03.webp", "Detail koupelnového nábytku"),
      image("bathroom-furniture-04.webp", "Koupelnový nábytek s deskou na míru"),
      image("bathroom-detail-1.webp", "Detail moderní koupelny"),
      image("bathroom-detail-2.webp", "Koupelnový prostor po realizaci"),
    ],
    seoTitle: "Koupelnový nábytek na míru",
    seoDescription:
      "Výroba koupelnového nábytku na míru, skříněk, desek a úložných prvků pro koupelny.",
  },
  {
    slug: "televizni-nabytek",
    title: "TV nábytek",
    navLabel: "TV nábytek",
    category: "interior",
    icon: Home,
    image: image("tv-furniture-hero.webp", "TV sestava a obývací nábytek na míru"),
    summary:
      "Obývací sestavy, TV stěny a nízké skříňky navržené podle techniky i vzhledu interiéru.",
    description:
      "TV nábytek navrhujeme tak, aby skryl kabeláž, unesl techniku a současně nepůsobil těžce. Rozměry, úložné prvky i povrch přizpůsobíme místnosti.",
    bullets: [
      "čisté vedení kabeláže",
      "kombinace otevřených a uzavřených úložných částí",
      "materiálově sladěné řešení s ostatním interiérem",
    ],
    features: ["TV stěny", "nízké skříňky", "police", "obývací sestavy"],
    offerings: [
      {
        title: "TV stěny",
        text: "Sestava navržená podle televize, kabeláže, reproduktorů i úložných potřeb, aby obývací pokoj působil čistě.",
        points: ["skrytá kabeláž", "otevřené i zavřené části", "materiálové sladění s interiérem"],
        image: image("tv-furniture-02.webp", "Obývací TV sestava na míru"),
      },
      {
        title: "Nízké skříňky a police",
        text: "Lehčí řešení pro techniku, knihy a dekorace, které nezatíží místnost a zároveň doplní ostatní nábytek.",
        points: ["rozměry podle techniky", "pevné police a korpusy", "čisté napojení na stěnu"],
        image: image("tv-furniture-03.webp", "Nízký TV nábytek s úložným prostorem"),
      },
    ],
    gallery: [
      image("tv-furniture-hero.webp", "TV nábytek na míru"),
      image("tv-furniture-02.webp", "Obývací TV sestava na míru"),
      image("tv-furniture-03.webp", "Nízký TV nábytek s úložným prostorem"),
      image("tv-furniture-04.webp", "Detail obývací nábytkové sestavy"),
      image("bookshelf-hero.webp", "Regálová sestava v obývacím prostoru"),
      image("wardrobe-detail-1.webp", "Zakázková nábytková sestava"),
    ],
    seoTitle: "TV nábytek na míru",
    seoDescription:
      "TV stěny, obývací sestavy a nábytek pod televizi vyrobený na míru podle prostoru.",
  },
  {
    slug: "knizni-regaly",
    title: "Knižní regály",
    navLabel: "Knižní regály",
    category: "interior",
    icon: BookOpen,
    image: image("bookshelf-hero.webp", "Knižní regál na míru v interiéru"),
    summary:
      "Regály, knihovny a police, které unesou každodenní používání a zapadnou do architektury místnosti.",
    description:
      "Knihovny navrhujeme podle rozměrů stěny, výšky knih, dekorací i potřeby uzavřených úložných částí. Umíme lehkou sestavu i plnohodnotnou knihovnu přes celou stěnu.",
    bullets: [
      "otevřené regály i kombinace se skříňkami",
      "řešení do obývacích pokojů, pracoven a chodeb",
      "přesné rozměry bez hluchých míst",
    ],
    features: ["knihovny", "police", "pracovny", "regálové sestavy"],
    offerings: [
      {
        title: "Knihovny přes celou stěnu",
        text: "Stabilní regálové sestavy pro knihy, dokumenty i dekorace, navržené podle výšky místnosti a zatížení polic.",
        points: ["pevné police bez prohýbání", "otevřené i uzavřené díly", "využití celé šířky stěny"],
        image: image("bookshelf-02.webp", "Knihovna a regálová sestava přes část stěny"),
      },
      {
        title: "Police a pracovní kouty",
        text: "Lehčí regály, police a sestavy do pracoven, obývacích pokojů i chodeb, kde musí nábytek přesně sedět.",
        points: ["rozměry podle knih a vybavení", "materiálové sladění s nábytkem", "montáž bez hluchých míst"],
        image: image("bookshelf-04.webp", "Knižní police na míru s členěným úložným prostorem"),
      },
    ],
    gallery: [
      image("bookshelf-hero.webp", "Knižní regál na míru v obývacím interiéru"),
      image("bookshelf-02.webp", "Knihovna a regálová sestava přes část stěny"),
      image("bookshelf-03.webp", "Zakázkový regál do interiéru s otevřenými policemi"),
      image("bookshelf-04.webp", "Knižní police na míru s členěným úložným prostorem"),
      image("tv-furniture-hero.webp", "Obývací sestava s úložným prostorem"),
      image("wardrobe-detail-2.webp", "Zakázkový úložný nábytek"),
    ],
    seoTitle: "Knižní regály a knihovny na míru",
    seoDescription:
      "Výroba knihoven, polic a regálových sestav na míru pro domácnosti i pracovny.",
  },
  {
    slug: "pergoly",
    title: "Pergoly a přístřešky",
    navLabel: "Pergoly",
    category: "exterior",
    icon: Trees,
    image: image("pergola-hero.webp", "Hliníková pergola a přístřešek u domu"),
    summary:
      "Hliníkové pergoly, přístřešky a venkovní konstrukce, které prodlouží sezonu na terase.",
    description:
      "Pergoly vyrábíme na míru podle domu a způsobu používání. Nabízíme konstrukce s polykarbonátem, sklem i bioklimatickými lamelami, včetně barev podle RAL.",
    bullets: [
      "pergoly s lexanem, sklem i otočnými lamelami",
      "integrované odvodnění a volitelné LED osvětlení",
      "odolná konstrukce s minimální údržbou",
    ],
    features: ["terasy", "stání pro auto", "bioklimatika", "RAL barvy"],
    offerings: [
      {
        title: "Pergoly k domu a na terasu",
        text: "Zastřešení navržené podle fasády, terasy a světových stran, aby venkovní posezení fungovalo v sezoně i při horším počasí.",
        points: ["sklo, lexan nebo pevné zastřešení", "integrované odvodnění", "barevné sladění podle RAL"],
        image: image("pergola-detail-3.webp", "Hliníková pergola s navazující terasou"),
      },
      {
        title: "Bioklimatické pergoly",
        text: "Řešení s otočnými lamelami pro lepší regulaci slunce, proudění vzduchu a komfortu na terase.",
        points: ["otočné lamely", "možnost LED osvětlení", "komfortnější regulace stínu"],
        image: image("pergola-detail-5.webp", "Detail zastřešení terasy"),
      },
      {
        title: "Přístřešky a stání",
        text: "Konstrukce pro auto, vstup nebo chráněné místo u domu, navržené s důrazem na pevnost a jednoduchou údržbu.",
        points: ["odolná hliníková konstrukce", "napojení na dům nebo samostatné stání", "minimum údržby"],
        image: image("pergola-carport.webp", "Hliníkový přístřešek a stání pro auto u domu"),
      },
    ],
    gallery: [
      image("pergola-detail-1.webp", "Realizovaná pergola u rodinného domu"),
      image("pergola-detail-2.webp", "Pergola a venkovní zastřešení"),
      image("pergola-detail-3.webp", "Hliníková pergola s navazující terasou"),
      image("pergola-detail-4.webp", "Pergola ve venkovním prostoru"),
      image("pergola-detail-5.webp", "Detail zastřešení terasy"),
      image("pergola-detail-6.webp", "Pergola a přístřešek po montáži"),
      image("pergola-carport.webp", "Stání pro auto a přístřešek u domu"),
      image("pergola-hero.webp", "Detail hliníkové pergoly"),
    ],
    seoTitle: "Pergoly a přístřešky na míru",
    seoDescription:
      "Moderní hliníkové pergoly a přístřešky na míru s možností skla, lexanu nebo bioklimatických lamel.",
  },
  {
    slug: "zimni-zahrady",
    title: "Zimní zahrady",
    navLabel: "Zimní zahrady",
    category: "exterior",
    icon: Warehouse,
    image: image("winter-garden-hero.webp", "Celoroční zimní zahrada u domu"),
    summary:
      "Celoroční i sezonní zimní zahrady pro pohodlné rozšíření obytného prostoru.",
    description:
      "Zimní zahradu navrhujeme podle toho, zda ji chcete používat celoročně nebo hlavně jako chráněné venkovní posezení. Řešíme izolaci, profily, zasklení i návaznost na dům.",
    bullets: [
      "celoroční varianty s tepelně oddělenými profily",
      "sezonní varianty jako dostupnější ochrana před větrem a deštěm",
      "moderní konstrukce s možností barevného sladění",
    ],
    features: ["trojsklo", "sezonní řešení", "rozšíření terasy", "bezúdržbová konstrukce"],
    offerings: [
      {
        title: "Celoroční zimní zahrady",
        text: "Plnohodnotné rozšíření obytného prostoru s důrazem na izolaci, tepelně oddělené profily a pohodlí i v chladných měsících.",
        points: ["izolační trojsklo", "možnost vytápění na pokojovou teplotu", "rozšíření obytné části domu"],
        image: image("winter-garden-hero.webp", "Celoroční zimní zahrada navazující na rodinný dům"),
      },
      {
        title: "Sezonní zimní zahrady",
        text: "Dostupnější chráněné posezení pro terasy, kde je hlavní ochrana před větrem, deštěm a prodloužení venkovní sezony.",
        points: ["ochrana před větrem a deštěm", "moderní hliníková konstrukce", "suché závětří pro posezení"],
        image: image("winter-garden-seasonal.webp", "Sezonní zimní zahrada se zasklením"),
      },
    ],
    gallery: [
      image("winter-garden-hero.webp", "Celoroční zimní zahrada navazující na rodinný dům"),
      image("winter-garden-seasonal.webp", "Sezonní zimní zahrada se zasklením"),
      image("winter-garden-detail.webp", "Zimní zahrada jako rozšíření obytného prostoru"),
      image("pergola-detail-1.webp", "Venkovní konstrukce u domu"),
    ],
    seoTitle: "Zimní zahrady na míru",
    seoDescription:
      "Celoroční a sezonní zimní zahrady na míru, zasklení, profily a konstrukce pro terasy.",
  },
  {
    slug: "terasy",
    title: "Terasy a WPC podlahy",
    navLabel: "Terasy",
    category: "exterior",
    icon: GalleryHorizontal,
    image: image("terrace-hero.webp", "WPC terasa a venkovní podlaha"),
    summary:
      "Odolné WPC terasy a podlahy pro venkovní prostor bez náročné údržby.",
    description:
      "Terasa je dlouhodobá investice, proto pracujeme s materiály odolnými proti vodě, mrazu, UV záření a běžnému provozu. Výsledek má držet tvar, barvu i pohodlné užívání.",
    bullets: [
      "odolnost proti vodě, hnilobě a UV záření",
      "bez olejování a náročné údržby",
      "čisté napojení na pergolu, zahradu nebo dům",
    ],
    features: ["WPC prkna", "venkovní podlahy", "terasy", "snadná údržba"],
    offerings: [
      {
        title: "WPC terasy",
        text: "Odolná venkovní podlaha pro každodenní používání bez olejování a složité údržby, vhodná k domu i pergole.",
        points: ["odolnost proti vodě a UV záření", "stálý vzhled bez nátěrů", "příjemný povrch pro posezení"],
        image: image("terrace-hero.webp", "WPC terasa u rodinného domu"),
      },
      {
        title: "Napojení na pergolu a zahradu",
        text: "Terasa musí navazovat na dům, zahradu i zastřešení. Řešíme výšku, směr prken, okraje a čisté zakončení.",
        points: ["přesné založení a spád", "čisté hrany a schody", "sladění se zastřešením"],
        image: image("pergola-detail-3.webp", "Terasa s navazující pergolou"),
      },
    ],
    gallery: [
      image("terrace-hero.webp", "WPC terasa u rodinného domu"),
      image("pergola-detail-2.webp", "Terasa se zastřešením a venkovním posezením"),
      image("pergola-detail-1.webp", "Venkovní posezení u domu pod pergolou"),
      image("pergola-detail-3.webp", "Terasa s navazující pergolou"),
      image("pergola-detail-4.webp", "Venkovní prostor po dokončení"),
    ],
    seoTitle: "Terasy a WPC podlahy",
    seoDescription:
      "WPC terasy, venkovní podlahy a odolná řešení pro zahrady a rodinné domy.",
  },
  {
    slug: "ploty",
    title: "Ploty",
    navLabel: "Ploty",
    category: "exterior",
    icon: Fence,
    image: image("fence-aluminium-01.webp", "Moderní hliníkový plot kolem domu"),
    summary:
      "Ploty, které řeší bezpečí, soukromí i vzhled domu jako jeden celek.",
    description:
      "Vyrábíme a montujeme ploty podle charakteru pozemku. Pomůžeme vybrat vhodný typ, materiál i navazující branku nebo vjezdovou bránu.",
    bullets: [
      "hliníkové, kované, panelové i gabionové varianty",
      "řešení hranice pozemku, vstupu a vjezdu",
      "praktická montáž a sladění s domem",
    ],
    features: ["hliník", "kov", "gabiony", "branky"],
    offerings: [
      {
        title: "Hliníkové ploty",
        text: "Moderní oplocení s čistým vzhledem, nízkou údržbou a možností sladit barvu s domem, brankou i vjezdovou bránou.",
        points: ["bezúdržbové provedení", "vodorovné i svislé členění", "barevné sladění podle domu"],
        image: image("fence-aluminium-01.webp", "Moderní hliníkový plot před rodinným domem"),
      },
      {
        title: "Panelové a gabionové ploty",
        text: "Praktické řešení hranice pozemku, soukromí a bezpečí s možností kombinovat pevné výplně, panely a kamenné gabiony.",
        points: ["rychlá montáž panelových částí", "gabiony pro soukromí a masivní vzhled", "řešení podle charakteru pozemku"],
        image: image("fence-gabion-01.webp", "Gabionový plot s kamennou výplní"),
      },
      {
        title: "Branky a navazující brány",
        text: "Plot má fungovat společně se vstupem a vjezdem. Proto řešíme branky, sloupky, výplně i návaznost na bránu jako jeden celek.",
        points: ["sladění výplní a konstrukce", "příprava pro pohon", "praktické řešení vstupu a vjezdu"],
        image: image("gate-detail-2.webp", "Křídlová brána u oplocení domu"),
      },
    ],
    gallery: [
      image("fence-aluminium-01.webp", "Moderní hliníkový plot před rodinným domem"),
      image("fence-aluminium-02.webp", "Hliníkové oplocení na míru u zahrady"),
      image("fence-aluminium-03.webp", "Modulový plot sladěný s fasádou domu"),
      image("fence-panel-01.webp", "Panelové oplocení pozemku"),
      image("fence-gabion-01.webp", "Gabionový plot s kamennou výplní"),
      image("fence-forged-01.webp", "Kovaný plot u vstupu na pozemek"),
      image("gate-hero.webp", "Posuvná vjezdová brána navazující na plot"),
      image("gate-detail-2.webp", "Křídlová brána u oplocení domu"),
    ],
    seoTitle: "Ploty na míru",
    seoDescription:
      "Výroba a montáž plotů na míru, hliníkové, kované, panelové a gabionové ploty.",
  },
  {
    slug: "brany",
    title: "Brány",
    navLabel: "Brány",
    category: "exterior",
    icon: ShieldCheck,
    image: image("gate-hero.webp", "Posuvná vjezdová brána na míru"),
    summary:
      "Posuvné a křídlové brány navržené k plotu, vjezdu i každodennímu pohodlí.",
    description:
      "Bránu navrhujeme podle šířky vjezdu, sklonu pozemku a způsobu používání. Konstrukce může být připravená i pro elektrický pohon a dálkové ovládání.",
    bullets: [
      "posuvné a křídlové varianty",
      "žárové zinkování a pevná konstrukce",
      "možnost elektronického pohonu",
    ],
    features: ["vjezdové brány", "branky", "pohony", "kovové konstrukce"],
    offerings: [
      {
        title: "Posuvné brány",
        text: "Vhodné pro časté vjezdy a moderní oplocení, kde je potřeba pohodlné otevírání bez zásahu do prostoru před bránou.",
        points: ["příprava pro elektrický pohon", "pevná kovová konstrukce", "návaznost na plot a branku"],
        image: image("gate-detail-3.webp", "Posuvná brána navazující na moderní plot"),
      },
      {
        title: "Křídlové brány",
        text: "Klasické a spolehlivé řešení pro vjezdy, kde dispozice pozemku umožní otevírání do prostoru.",
        points: ["jedno- i dvoukřídlé řešení", "žárové zinkování konstrukce", "možnost pohonu a dálkového ovládání"],
        image: image("gate-detail-2.webp", "Křídlová vjezdová brána u rodinného domu"),
      },
    ],
    gallery: [
      image("gate-detail-1.webp", "Detail posuvné vjezdové brány"),
      image("gate-detail-2.webp", "Křídlová vjezdová brána u rodinného domu"),
      image("gate-detail-3.webp", "Posuvná brána navazující na moderní plot"),
      image("gate-detail-4.webp", "Křídlová brána s pevnou kovovou konstrukcí"),
      image("gate-detail-5.webp", "Vjezdová brána po odborné montáži"),
      image("gate-hero.webp", "Realizovaná posuvná brána k domu"),
    ],
    seoTitle: "Vjezdové brány na míru",
    seoDescription:
      "Posuvné a křídlové brány na míru s pevnou konstrukcí a možností elektrického pohonu.",
  },
];

export const mainServices = services.filter((service) =>
  ["kuchyne", "koupelny", "nabytek-na-miru", "pergoly", "zimni-zahrady", "ploty"].includes(
    service.slug,
  ),
);

export const modernKitchenImages = [
  image("kitchen-modern-01.webp", "Moderní kuchyně na míru s velkými okny"),
  image("homepage-hero.webp", "Moderní kuchyňská realizace s ostrůvkem"),
  image("kitchen-modern-03.webp", "Světlá moderní kuchyně s vestavnými spotřebiči"),
  image("kitchen-modern-04.webp", "Detail moderní kuchyňské sestavy"),
  image("kitchen-modern-05.webp", "Moderní kuchyně s vysokými skříněmi"),
  image("kitchen-modern-06.webp", "Detail moderní kuchyně a pracovní plochy"),
  image("kitchen-modern-07.webp", "Moderní kuchyňská linka v rodinném domě"),
  image("kitchen-modern-08.webp", "Moderní kuchyně s čistým členěním"),
  image("kitchen-modern-09.webp", "Detail úložných prvků moderní kuchyně"),
  image("kitchen-modern-10.webp", "Moderní kuchyň po montáži"),
  image("kitchen-modern-11.webp", "Moderní kuchyňská realizace s dřezem"),
  image("kitchen-modern-12.webp", "Moderní kuchyně s pracovní deskou"),
  image("kitchen-modern-13.webp", "Světlá kuchyň na míru s ostrůvkem"),
  image("kitchen-modern-14.webp", "Kuchyňská linka s moderními materiály"),
  image("kitchen-modern-15.webp", "Dokončená moderní kuchyň na míru"),
];

export const classicKitchenImages = [
  image("kitchen-classic-01.webp", "Klasická kuchyně na míru s ostrůvkem"),
  image("kitchen-classic-02.webp", "Klasická kuchyňská realizace ve světlém stylu"),
  image("kitchen-classic-03.webp", "Klasická kuchyň s dekorativními dvířky"),
  image("kitchen-classic-04.webp", "Tradiční kuchyňská linka s pracovní deskou"),
  image("kitchen-classic-05.webp", "Klasická kuchyň v rodinném domě"),
  image("kitchen-classic-06.webp", "Klasická kuchyňská sestava s horními skříňkami"),
  image("kitchen-classic-07.webp", "Detail klasické kuchyňské realizace"),
  image("kitchen-classic-08.webp", "Klasická kuchyně s velkou pracovní plochou"),
  image("kitchen-classic-09.webp", "Tradiční kuchyně na míru s úložným prostorem"),
  image("kitchen-classic-10.webp", "Klasická kuchyňská linka s členěním"),
  image("kitchen-classic-11.webp", "Klasická kuchyně se světlými dvířky"),
  image("kitchen-classic-12.webp", "Detail klasické kuchyně na míru"),
  image("kitchen-classic-13.webp", "Klasická kuchyně s dekorativními prvky"),
  image("kitchen-classic-14.webp", "Klasická realizace kuchyně v interiéru"),
  image("kitchen-classic-15.webp", "Tradiční kuchyňská linka po montáži"),
  image("kitchen-classic-16.webp", "Kuchyně na míru v klasickém stylu"),
  image("kitchen-classic-17.webp", "Detail klasických kuchyňských dvířek"),
  image("kitchen-classic-18.webp", "Klasická kuchyňská sestava s úložným prostorem"),
  image("kitchen-classic-19.webp", "Klasická kuchyň v teplejším provedení"),
  image("kitchen-classic-20.webp", "Dokončená klasická kuchyně na míru"),
];

export const kitchenStylePages: KitchenStylePage[] = [
  {
    slug: "moderni-kuchyne",
    title: "Moderní kuchyně",
    navLabel: "Moderní kuchyně",
    eyebrow: "Kuchyně na míru",
    description:
      "Moderní kuchyně stavíme na čisté dispozici, přesných liniích, kvalitním kování a chytrém využití úložného prostoru. Výsledkem má být kuchyně, která působí klidně a dobře funguje při každodenním vaření.",
    summary:
      "Bezúchytkové plochy, vestavné spotřebiče, ostrůvky, vysoké sestavy a materiály sladěné s celým interiérem.",
    bullets: [
      "návrh pracovní zóny podle provozu domácnosti",
      "vestavné spotřebiče a skryté úložné prvky",
      "výběr dekorů, pracovních desek, dřezů a osvětlení",
    ],
    image: image("kitchen-modern-05.webp", "Moderní kuchyně s vysokými vestavnými skříněmi"),
    gallery: modernKitchenImages,
    seoTitle: "Moderní kuchyně na míru",
    seoDescription:
      "Moderní kuchyně na míru od návrhu po montáž. Čisté linie, vestavné spotřebiče, ostrůvky a přesné řešení prostoru.",
  },
  {
    slug: "klasicke-kuchyne",
    title: "Klasické kuchyně",
    navLabel: "Klasické kuchyně",
    eyebrow: "Kuchyně na míru",
    description:
      "Klasická kuchyně pracuje s útulnějším detailem, rámovými dvířky, profilací a teplejším výrazem. Navrhujeme ji tak, aby nepůsobila těžce a zároveň vydržela dlouhodobé používání.",
    summary:
      "Tradičnější vzhled, poctivý detail, praktické členění a materiály vhodné pro rodinné domy i rekonstrukce.",
    bullets: [
      "rámová dvířka, dekorativní detaily a profilace",
      "praktická pracovní plocha a dostatek úložného místa",
      "sladění kuchyně s jídelní částí a zbytkem interiéru",
    ],
    image: image("kitchen-classic-01.webp", "Klasická kuchyně na míru s ostrůvkem"),
    gallery: classicKitchenImages,
    seoTitle: "Klasické kuchyně na míru",
    seoDescription:
      "Klasické kuchyně na míru s tradičnějším detailem, praktickým členěním, návrhem a montáží.",
  },
];

export const galleryImages = [
  image("homepage-hero.webp", "Kuchyňská realizace Studio Bartex s ostrůvkem"),
  image("kitchen-modern-01.webp", "Moderní kuchyně na míru s velkými okny"),
  image("kitchen-modern-03.webp", "Světlá kuchyňská realizace s vestavnými spotřebiči"),
  image("bathroom-detail-1.webp", "Koupelna po realizaci s obkladem a nábytkem"),
  image("bathroom-detail-3.webp", "Detail koupelnové realizace s přesným napojením"),
  image("wardrobe-detail-1.webp", "Vestavěná skříň na míru v interiéru"),
  image("wardrobe-detail-3.webp", "Úložný prostor na míru s policemi"),
  image("tv-furniture-hero.webp", "TV nábytek na míru v obývacím pokoji"),
  image("bookshelf-hero.webp", "Knižní regál na míru v interiéru"),
  image("pergola-detail-1.webp", "Pergola u rodinného domu s posezením"),
  image("pergola-detail-3.webp", "Venkovní zastřešení terasy u domu"),
  image("winter-garden-hero.webp", "Zimní zahrada navazující na dům"),
  image("terrace-hero.webp", "WPC terasa u rodinného domu"),
  image("fence-aluminium-01.webp", "Hliníkový plot na míru u moderního domu"),
  image("fence-gabion-01.webp", "Gabionový plot s kamennou výplní"),
  image("gate-detail-1.webp", "Posuvná vjezdová brána u plotu"),
  image("gate-detail-2.webp", "Křídlová brána navazující na oplocení"),
];

export const processSteps = [
  {
    title: "Konzultace a zaměření",
    text: "Projdeme prostor, potřeby a rozpočet. Získáme přesné rozměry a domluvíme priority.",
    icon: Ruler,
  },
  {
    title: "Návrh řešení",
    text: "Připravíme varianty, sladíme materiály a upravíme návrh tak, aby odpovídal provozu i vzhledu.",
    icon: Sparkles,
  },
  {
    title: "Výroba a montáž",
    text: "Vyrobíme zakázku na míru a postaráme se o odbornou montáž s důrazem na detail.",
    icon: Hammer,
  },
];

export const navGroups = [
  {
    label: "Interiéry",
    items: services.filter((service) => service.category === "interior"),
  },
  {
    label: "Exteriéry",
    items: services.filter((service) => service.category === "exterior"),
  },
];

export const utilityNav = [
  { label: "Realizace", href: "/fotogalerie" },
  { label: "Proces", href: "/sluzby" },
  { label: "Kontakt", href: "/kontakt" },
];

export const standalonePages = [
  {
    slug: "sluzby",
    title: "Jak pracujeme",
    seoTitle: "Služby a proces spolupráce",
    seoDescription:
      "Od konzultace a návrhu přes zaměření až po výrobu a montáž. Studio Bartex řeší zakázky na míru prakticky a přesně.",
  },
  {
    slug: "fotogalerie",
    title: "Realizace",
    seoTitle: "Realizace: kuchyně, nábytek, pergoly a brány",
    seoDescription:
      "Ukázky realizací Studio Bartex: kuchyně, koupelny, vestavěné skříně, pergoly, terasy, ploty a brány.",
  },
  {
    slug: "kontakt",
    title: "Kontakt",
    seoTitle: "Kontakt",
    seoDescription:
      "Kontaktujte Studio Bartex pro zakázkovou výrobu kuchyní, nábytku, pergol, teras, plotů a bran.",
  },
];

export const allPublicSlugs = [
  ...services.map((service) => service.slug),
  ...kitchenStylePages.map((page) => page.slug),
  ...standalonePages.map((page) => page.slug),
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getStandalonePage(slug: string) {
  return standalonePages.find((page) => page.slug === slug);
}

export function getKitchenStylePage(slug: string) {
  return kitchenStylePages.find((page) => page.slug === slug);
}

export const legacyRedirects = [
  { source: "/ekonomicke-kuchyne", destination: "/kuchyne" },
  { source: "/hlinikove-ploty", destination: "/ploty" },
  { source: "/kovane-ploty", destination: "/ploty" },
  { source: "/panelove-ploty", destination: "/ploty" },
  { source: "/gabionove-ploty", destination: "/ploty" },
  { source: "/drevo", destination: "/nabytek-na-miru" },
  { source: "/nabytek-z-borovice", destination: "/nabytek-na-miru" },
  { source: "/tv-nabytek", destination: "/televizni-nabytek" },
  { source: "/televizni-natybek", destination: "/televizni-nabytek" },
  { source: "/knihy-regaly", destination: "/knizni-regaly" },
  { source: "/terasy-podlahy", destination: "/terasy" },
];
