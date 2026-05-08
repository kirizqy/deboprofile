import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  CreditCard,
  Gauge,
  Globe,
  Instagram,
  Layers3,
  Mail,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon
} from "lucide-react";

const whatsappUrl = "https://wa.me/6285133995783";

type NavItem = {
  label: string;
  href: string;
};

type CardItem = {
  title: string;
  description: string;
};

type ProductItem = CardItem & {
  category: string;
  icon: LucideIcon;
};

type PricingPackage = {
  name: string;
  label: string;
  timeline: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

type IconCard = CardItem & {
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Ekstension", href: "#ekstension" },
  { label: "Paket", href: "#paket" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Kontak", href: "#kontak" }
];

const coreValues = [
  {
    number: "01",
    title: "Design With Purpose",
    description:
      "Merancang pengalaman dan strategi yang mendalam. Setiap piksel dan struktur informasi dipikirkan secara presisi untuk tujuan spesifik."
  },
  {
    number: "02",
    title: "Build With Precision",
    description:
      "Menggunakan teknologi yang scalable, presisi, dan efisien dengan arsitektur modern untuk memastikan fondasi digital yang kuat dan andal."
  },
  {
    number: "03",
    title: "Optimize For Growth",
    description:
      "Meningkatkan performa, konversi, dan efektivitas sistem secara berkelanjutan melalui analisis dan penyempurnaan."
  }
];

const heroHighlights: IconCard[] = [
  {
    title: "System Architecture",
    description: "Struktur kerja digital yang rapi dan scalable.",
    icon: Layers3
  },
  {
    title: "Web Platform",
    description: "Situs dan sistem yang siap dipakai tim Anda.",
    icon: MonitorSmartphone
  },
  {
    title: "Optimization",
    description: "Peningkatan performa, alur, dan konversi.",
    icon: Gauge
  },
  {
    title: "Internal Management",
    description: "Kontrol operasional yang lebih terukur.",
    icon: Workflow
  }
];

const whyChooseUs: CardItem[] = [
  {
    title: "Pendekatan Strategis",
    description:
      "Kami meluangkan waktu untuk memahami model bisnis klien agar dapat merumuskan teknologi yang benar-benar relevan bagi operasional perusahaan."
  },
  {
    title: "Proses Terstandarisasi",
    description:
      "Kami bekerja dengan SOP yang jelas dan terstruktur untuk memastikan hasil yang konsisten."
  },
  {
    title: "Keahlian Teknis Premium",
    description:
      "Tim kami terdiri dari pengembang dan perancang sistem yang memahami kebutuhan produk digital modern."
  },
  {
    title: "Kualitas & Keamanan",
    description:
      "Kami mengutamakan keamanan data, performa sistem, dan kualitas produk di setiap proses pengembangan."
  }
];

const productItems: ProductItem[] = [
  {
    category: "Retail & Sales",
    title: "E-Commerce Platform",
    description:
      "Platform retail digital aman dan scalable untuk akselerasi penjualan online.",
    icon: CreditCard
  },
  {
    category: "Retail & Sales",
    title: "Point of Sale (POS)",
    description:
      "Sistem kasir modern berbasis cloud untuk transaksi fisik yang presisi.",
    icon: CreditCard
  },
  {
    category: "Operational & Resource",
    title: "Inventory Management",
    description: "Pusat kendali stok dan pergudangan real-time.",
    icon: Gauge
  },
  {
    category: "Operational & Resource",
    title: "Finance & Internal Management",
    description:
      "Sistem terintegrasi untuk monitoring keuangan dan operasional.",
    icon: Gauge
  },
  {
    category: "Service & Event",
    title: "Event Management",
    description:
      "Solusi pendaftaran, e-ticketing, QR code, dan operasional acara.",
    icon: CalendarCheck2
  },
  {
    category: "Service & Event",
    title: "Wedding Platform",
    description:
      "Platform undangan digital elegan dengan manajemen tamu terpadu.",
    icon: CalendarCheck2
  },
  {
    category: "Service & Event",
    title: "Appointment & Booking",
    description:
      "Sistem penjadwalan otomatis untuk mengurangi bentrok waktu.",
    icon: CalendarCheck2
  },
  {
    category: "Education & Engagement",
    title: "E-Learning System",
    description:
      "Infrastruktur pendidikan digital interaktif untuk distribusi materi.",
    icon: BookOpen
  },
  {
    category: "Education & Engagement",
    title: "Subscription & Membership",
    description:
      "Mesin penggerak pendapatan berulang berbasis membership.",
    icon: BookOpen
  }
];

const extensions: CardItem[] = [
  {
    title: "Payment Gateway",
    description: "Terima pembayaran otomatis 24/7."
  },
  {
    title: "AI Chatbot",
    description: "Asisten layanan pelanggan cerdas."
  },
  {
    title: "Email Automation System",
    description:
      "Rangkaian pemasaran dan update berbasis email untuk retensi pelanggan."
  },
  {
    title: "WhatsApp Automation",
    description:
      "Kirim notifikasi, konfirmasi, dan reminder otomatis ke pelanggan."
  },
  {
    title: "Performance Optimization",
    description:
      "Peningkatan kecepatan muat website dan visibilitas mesin pencari."
  },
  {
    title: "Security & Backup System",
    description:
      "Proteksi terhadap ancaman siber dan pencadangan data otomatis."
  },
  {
    title: "Custom API Integration",
    description: "Sinkronisasi data antar platform eksternal."
  },
  {
    title: "Analytics & Reporting Dashboard",
    description: "Visualisasi data untuk pengambilan keputusan bisnis."
  },
  {
    title: "Maintenance & Support Service",
    description: "Pemeliharaan rutin dan dukungan teknis."
  },
  {
    title: "UI/UX Customization & Branding System",
    description:
      "Penyesuaian antarmuka agar selaras dengan identitas brand."
  }
];

const workProcess = [
  {
    step: "01",
    title: "Konsultasi Kebutuhan",
    description:
      "Memahami tujuan bisnis, masalah, target pengguna, dan scope awal."
  },
  {
    step: "02",
    title: "Perancangan Blueprint",
    description:
      "Menyusun struktur halaman, fitur, alur sistem, dan strategi digital."
  },
  {
    step: "03",
    title: "Design & Development",
    description:
      "Membangun tampilan dan fungsi website/sistem secara responsif dan terstruktur."
  },
  {
    step: "04",
    title: "Review & Testing",
    description:
      "Melakukan revisi, pengecekan fungsi, responsivitas, dan performa."
  },
  {
    step: "05",
    title: "Launching",
    description: "Website atau sistem siap digunakan secara online."
  },
  {
    step: "06",
    title: "Maintenance & Optimization",
    description:
      "Pemeliharaan, evaluasi, dan pengembangan fitur lanjutan."
  }
];

const pricingPackages: PricingPackage[] = [
  {
    name: "BASIC",
    label: "Digital Presence",
    timeline: "3 - 14 Hari",
    description:
      "Cocok untuk landing page, company profile sederhana, atau website profil bisnis.",
    features: [
      "1 halaman landing page",
      "Desain responsif",
      "Section standar",
      "Integrasi WhatsApp",
      "Basic SEO",
      "Form kontak tampilan"
    ],
    cta: "Konsultasi Paket Basic"
  },
  {
    name: "MODERATE",
    label: "Operational Efficiency",
    timeline: "14 - 30 Hari",
    description:
      "Cocok untuk website multi-page, dashboard sederhana, atau sistem operasional internal.",
    features: [
      "Multi-page website",
      "Dashboard admin sederhana",
      "Manajemen konten dasar",
      "Integrasi WhatsApp/email",
      "Export data sederhana",
      "Basic analytics"
    ],
    cta: "Konsultasi Paket Moderate",
    featured: true
  },
  {
    name: "ADVANCE",
    label: "Enterprise Ecosystem",
    timeline: "14 Hari - 3 Bulan",
    description:
      "Cocok untuk sistem custom, platform bisnis, atau integrasi sistem perusahaan.",
    features: [
      "Sistem custom sesuai kebutuhan",
      "Role dan hak akses",
      "Dashboard reporting",
      "API integration",
      "Payment gateway optional",
      "Maintenance dan support"
    ],
    cta: "Konsultasi Paket Advance"
  }
];

const portfolioItems: CardItem[] = [
  {
    title: "Booking System",
    description: "Add-on dashboard admin dan payment gateway."
  },
  {
    title: "Internal Management",
    description: "Management internal control."
  },
  {
    title: "Event Management",
    description: "Pendaftaran, QR code, scanner, dan panel admin."
  },
  {
    title: "Company Profile + E-Commerce",
    description: "Integrasi API ke Shopee dan Tokopedia."
  },
  {
    title: "Trading Analysis",
    description: "Analytics web untuk analisis pasar."
  },
  {
    title: "Public Platform",
    description: "Platform Rukun Warga/RW."
  },
  {
    title: "Education Platform",
    description: "Perpustakaan digital."
  },
  {
    title: "Personal Branding Web",
    description: "Website personal branding profesional."
  }
];

const contactItems: IconCard[] = [
  { title: "Mobile", description: "+62 851 3399 5783", icon: Phone },
  { title: "Email", description: "dbnewgrup@gmail.com", icon: Mail },
  { title: "Website", description: "https://debostudio.com", icon: Globe },
  { title: "Instagram", description: "debo_studio", icon: Instagram },
  {
    title: "Address",
    description: "Jl. Walisongo 2 B.50 Pabuaran Bojonggede Kab. Bogor",
    icon: MapPin
  }
];

const testimonials = [
  {
    quote:
      "The custom CMS solution from DeBO increased our content management efficiency by 200%.",
    name: "Zenith Co"
  },
  {
    quote:
      "Partnering with DeBO was the best decision for our digital transformation journey.",
    name: "Business Partner"
  }
];

const quickLinks = [
  "Beranda",
  "Tentang",
  "Layanan",
  "Ekstension",
  "Paket",
  "Portofolio",
  "Kontak"
];

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`mb-10 max-w-3xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase text-gold-300">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-zinc-300 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "border-gold-300 bg-gold-300 text-black shadow-gold hover:bg-gold-200"
      : "border-white/[0.15] bg-white/5 text-white hover:border-gold-300/70 hover:bg-gold-300/10";

  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold transition duration-300 ${styles}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-carbon-950/[0.86] backdrop-blur-xl">
      <nav
        className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"
        aria-label="Navigasi utama"
      >
        <a href="#beranda" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold-300/60 bg-gold-300 text-black shadow-gold">
            <Layers3 className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-base font-bold text-white">
              DeBO STUDIO
            </span>
            <span className="block text-xs text-gold-200">
              Design - Build - Optimize
            </span>
          </span>
        </a>

        <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:overflow-visible lg:pb-0">
          <div className="flex min-w-max items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.08] hover:text-gold-200"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={whatsappUrl}
            className="min-w-max rounded-full border border-gold-300 bg-gold-300 px-4 py-2.5 text-sm font-semibold text-black shadow-gold transition hover:bg-gold-200"
          >
            Konsultasi Gratis
          </a>
        </div>
      </nav>
    </header>
  );
}

function HeroVisual() {
  return (
    <div
      className="pointer-events-none relative mx-auto mt-12 w-full max-w-xl lg:absolute lg:right-10 lg:top-28 lg:mt-0 lg:max-w-lg xl:right-20"
      aria-hidden="true"
    >
      <div className="absolute -inset-8 rounded-full bg-gold-300/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-gold-300/25 bg-black/50 p-4 shadow-soft backdrop-blur">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <div className="h-3 w-28 rounded-full bg-gold-300/80" />
            <div className="mt-2 h-2 w-40 rounded-full bg-white/[0.15]" />
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-gold-300/30 bg-gold-300/[0.15] text-gold-100">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {heroHighlights.map((node, index) => {
            const Icon = node.icon;
            return (
              <div
                key={node.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-300">
                    0{index + 1}
                  </span>
                  <Icon className="h-4 w-4 text-gold-200" />
                </div>
                <p className="text-sm font-semibold text-white">{node.title}</p>
                <p className="mt-2 text-xs leading-5 text-zinc-400">
                  {node.description}
                </p>
                <div className="mt-4 space-y-2">
                  <div className="h-2 rounded-full bg-white/10" />
                  <div className="h-2 w-3/4 rounded-full bg-gold-300/[0.35]" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl border border-gold-300/20 bg-gradient-to-r from-gold-300/20 via-white/5 to-transparent p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-gold-100">
              Growth Metric
            </span>
            <span className="rounded-full bg-gold-300 px-3 py-1 text-xs font-bold text-black">
              +128%
            </span>
          </div>
          <div className="flex h-24 items-end gap-2">
            {[34, 48, 42, 60, 72, 64, 88, 96].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-gold-600 to-gold-200"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden pb-20 pt-16 sm:pt-24 lg:pb-28"
    >
      <div className="noise-overlay absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full border border-gold-300/20"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-16 right-10 h-44 w-44 rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div className="section-shell relative min-h-[620px] lg:min-h-[640px]">
        <div className="relative z-10 max-w-3xl pt-8 lg:pt-20">
          <p className="mb-5 inline-flex rounded-full border border-gold-300/40 bg-gold-300/10 px-4 py-2 text-sm font-semibold text-gold-100">
            Design - Build - Optimize
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            Arsitek Digital untuk{" "}
            <span className="gold-text">Pertumbuhan Bisnis Berkelanjutan</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Kami merancang website, sistem informasi, dan platform digital
            custom yang membantu bisnis bekerja lebih efisien, terukur, dan
            siap berkembang.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappUrl}>Konsultasi via WhatsApp</ButtonLink>
            <ButtonLink href="#produk" variant="secondary">
              Lihat Katalog Produk
            </ButtonLink>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="tentang" className="py-20 sm:py-28">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Company Profile"
            title="Tentang DeBO STUDIO"
            description="DeBO STUDIO adalah studio digital yang berfokus pada pengembangan website, sistem informasi, dan produk digital custom. Kami membantu bisnis, institusi, dan organisasi mengubah alur kerja kompleks menjadi solusi teknologi yang efisien, terukur, dan siap pakai."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Strategy", icon: Sparkles },
              { label: "Architecture", icon: Workflow },
              { label: "Growth", icon: Rocket }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl border border-gold-300/40 bg-gold-300/10 text-gold-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-semibold text-white">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <blockquote className="rounded-[2rem] border border-gold-300/25 bg-gradient-to-br from-gold-300/[0.12] via-white/[0.04] to-transparent p-8 shadow-soft">
          <p className="text-2xl font-semibold leading-snug text-white">
            &quot;Kami tidak hanya membangun situs web; kami merancang sistem,
            membangun produk, dan mengoptimalkan hasil nyata.&quot;
          </p>
          <footer className="mt-6 text-sm font-semibold text-gold-200">
            DeBO STUDIO
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

function CoreValueSection() {
  return (
    <section id="layanan" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Design. Build. Optimize."
          description="Tiga prinsip kerja yang menjaga setiap produk digital tetap strategis, presisi, dan relevan terhadap pertumbuhan bisnis."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {coreValues.map((value, index) => (
            <article
              key={value.title}
              className="group rounded-[2rem] border border-white/10 bg-carbon-850 p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-300/60 hover:bg-white/[0.05]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-100">
                  {value.number}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-gold-300/30 bg-gold-300/10 text-gold-100">
                  {index === 0 ? (
                    <Sparkles className="h-5 w-5" />
                  ) : index === 1 ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <Rocket className="h-5 w-5" />
                  )}
                </span>
              </div>
              <div className="mt-5 h-px w-full bg-white/10" />
              <h3 className="mt-5 text-2xl font-semibold text-white">
                {value.title}
              </h3>
              <p className="mt-4 leading-7 text-zinc-300">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Why Choose Us?"
          description="Keunggulan struktural yang membedakan pendekatan kami dalam setiap inisiatif digital."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {whyChooseUs.map((item, index) => (
            <article
              key={item.title}
              className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold-300/50 hover:bg-gold-300/[0.06]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-100">
                  0{index + 1}
                </span>
                {index === 0 ? (
                  <Sparkles className="h-11 w-11 rounded-2xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
                ) : index === 1 ? (
                  <Workflow className="h-11 w-11 rounded-2xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
                ) : index === 2 ? (
                  <Gauge className="h-11 w-11 rounded-2xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
                ) : (
                  <ShieldCheck className="h-11 w-11 rounded-2xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
                )}
              </div>
              <div className="mt-5 h-px w-full bg-white/10" />
              <h3 className="mt-5 text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-4 leading-7 text-zinc-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ item }: { item: ProductItem }) {
  const Icon = item.icon;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-black/[0.28] p-5 transition duration-300 hover:-translate-y-1 hover:border-gold-300/[0.55] hover:bg-gold-300/[0.06]">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-100">
          {item.category}
        </span>
        <Icon className="h-10 w-10 rounded-xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
      </div>
      <div className="mt-5 h-px w-full bg-white/10" />
      <h4 className="mt-5 text-lg font-semibold text-white">{item.title}</h4>
      <p className="mt-3 flex-1 text-sm leading-6 text-zinc-300">
        {item.description}
      </p>
    </article>
  );
}

function ProductCatalogSection() {
  return (
    <section id="produk" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Katalog Produk"
          description="Semua produk ditampilkan dalam satu katalog terpadu agar lebih mudah dipindai, dibandingkan, dan dipilih sesuai kebutuhan bisnis."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {productItems.map((item) => (
            <ProductCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExtensionCard({ item }: { item: CardItem }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-carbon-850 p-5 transition duration-300 hover:-translate-y-1 hover:border-gold-300/50 hover:shadow-gold">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-100">
          Extension
        </span>
        <ShieldCheck className="h-10 w-10 rounded-xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
      </div>
      <div className="mt-5 h-px w-full bg-white/10" />
      <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-300">{item.description}</p>
    </article>
  );
}

function ExtensionCatalogSection() {
  return (
    <section id="ekstension" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Katalog Ekstension"
          description="Komponen tambahan untuk memperkuat automasi, keamanan, integrasi, performa, dan kemampuan analitik sistem."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {extensions.map((item) => (
            <ExtensionCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkProcessSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Cara Kerja Kami"
          description="Alur kerja yang menjaga setiap keputusan produk tetap transparan, terukur, dan dapat dieksekusi."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {workProcess.map((item, index) => (
            <article
              key={item.step}
              className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold-300/50 hover:bg-gold-300/[0.06]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-100">
                  {item.step}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-gold-300/30 bg-gold-300/10 text-gold-100">
                  {index === 0 ? (
                    <Sparkles className="h-5 w-5" />
                  ) : index === 1 ? (
                    <Workflow className="h-5 w-5" />
                  ) : index === 2 ? (
                    <MonitorSmartphone className="h-5 w-5" />
                  ) : index === 3 ? (
                    <Gauge className="h-5 w-5" />
                  ) : index === 4 ? (
                    <Rocket className="h-5 w-5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" />
                  )}
                </span>
              </div>
              <div className="mt-5 h-px w-full bg-white/10" />
              <h3 className="mt-5 text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-3 leading-7 text-zinc-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({ item }: { item: PricingPackage }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-[2rem] border p-6 shadow-soft transition duration-300 hover:-translate-y-1 ${
        item.featured
          ? "border-gold-300/70 bg-gold-300/[0.08]"
          : "border-white/10 bg-carbon-850"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-100">
          {item.name}
        </span>
        {item.featured ? (
          <span className="inline-flex rounded-full bg-gold-300 px-3 py-1 text-xs font-bold text-black">
            Recommended
          </span>
        ) : (
          <ShieldCheck className="h-10 w-10 rounded-xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
        )}
      </div>
      <div className="mt-5 h-px w-full bg-white/10" />
      <h3 className="mt-5 text-2xl font-semibold text-white">
        {item.label}
      </h3>
      <p className="mt-4 inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-200">
        Estimasi: {item.timeline}
      </p>
      <p className="mt-5 leading-7 text-zinc-300">{item.description}</p>
      <ul className="mt-6 space-y-3">
        {item.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm text-zinc-200">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-300" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <ButtonLink href={whatsappUrl} variant={item.featured ? "primary" : "secondary"}>
          {item.cta}
        </ButtonLink>
      </div>
    </article>
  );
}

function PricingSection() {
  return (
    <section id="paket" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Pilihan Paket"
          description="Pilih cakupan kerja sesuai tahap pertumbuhan digital Anda. Detail final dapat disesuaikan setelah sesi konsultasi."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {pricingPackages.map((item) => (
            <PricingCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({ item, index }: { item: CardItem; index: number }) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon-850 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-300/50">
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-gold-300/[0.35] via-white/10 to-black">
        <div className="absolute inset-4 rounded-2xl border border-white/[0.15] bg-black/[0.32] p-4 backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <span className="h-3 w-24 rounded-full bg-gold-200/80" />
            <span className="text-xs font-bold text-white/[0.55]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <span className="col-span-2 h-20 rounded-xl bg-white/10" />
            <span className="h-20 rounded-xl bg-gold-300/[0.35]" />
            <span className="h-8 rounded-xl bg-white/10" />
            <span className="col-span-2 h-8 rounded-xl bg-white/10" />
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
        <p className="mt-3 leading-7 text-zinc-300">{item.description}</p>
      </div>
    </article>
  );
}

function PortfolioSection() {
  return (
    <section id="portofolio" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Portofolio"
          description="Contoh cakupan produk digital yang dapat dikembangkan untuk kebutuhan bisnis, institusi, dan komunitas."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioItems.map((item, index) => (
            <PortfolioCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          title="Apa Kata Klien"
          description="Potongan pengalaman kerja yang menggambarkan dampak pendekatan digital yang kami bangun."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-gold-300/50 hover:bg-gold-300/[0.06]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-100">
                  Testimonial
                </span>
                <MessageCircle className="h-11 w-11 rounded-2xl border border-gold-300/30 bg-gold-300/10 p-2 text-gold-100" />
              </div>
              <div className="mt-5 h-px w-full bg-white/10" />
              <blockquote className="mt-5 text-xl font-semibold leading-8 text-white">
                &quot;{item.quote}&quot;
              </blockquote>
              <figcaption className="mt-6 text-sm font-bold text-gold-200">
                {item.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell overflow-hidden rounded-[2rem] border border-gold-300/30 bg-gradient-to-br from-gold-300/[0.18] via-white/[0.04] to-black p-8 shadow-gold sm:p-12">
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl font-semibold text-white sm:text-5xl">
            Mari Rancang Blueprint Kesuksesan Digital Anda
          </h2>
          <p className="mt-5 text-lg leading-8 text-zinc-200">
            Diskusikan kebutuhan website, sistem informasi, atau platform
            digital Anda bersama DeBO STUDIO.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappUrl}>Konsultasi Gratis</ButtonLink>
            <ButtonLink href={whatsappUrl} variant="secondary">
              Hubungi WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="kontak" className="py-20 sm:py-28">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            title="Let's Build with DeBO STUDIO"
            description="Hubungi kami untuk memetakan kebutuhan website, sistem informasi, dan platform digital custom yang sesuai dengan tujuan bisnis Anda."
          />
          <div className="space-y-3">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-gold-300/30 bg-gold-300/10 text-gold-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gold-200">
                      {item.title}
                    </p>
                    <p className="mt-1 leading-7 text-white">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form className="rounded-[2rem] border border-white/10 bg-carbon-850 p-5 shadow-soft sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-zinc-200">Nama</span>
              <input
                type="text"
                className="min-h-12 w-full rounded-2xl border border-white/10 bg-black/[0.35] px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-gold-300"
                placeholder="Nama Anda"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-zinc-200">Email</span>
              <input
                type="email"
                className="min-h-12 w-full rounded-2xl border border-white/10 bg-black/[0.35] px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-gold-300"
                placeholder="email@domain.com"
              />
            </label>
          </div>
          <label className="mt-4 block space-y-2">
            <span className="text-sm font-semibold text-zinc-200">
              Kebutuhan
            </span>
            <input
              type="text"
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-black/[0.35] px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-gold-300"
              placeholder="Website, sistem informasi, atau platform custom"
            />
          </label>
          <label className="mt-4 block space-y-2">
            <span className="text-sm font-semibold text-zinc-200">Pesan</span>
            <textarea
              rows={6}
              className="w-full resize-none rounded-2xl border border-white/10 bg-black/[0.35] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-gold-300"
              placeholder="Ceritakan kebutuhan digital Anda"
            />
          </label>
          <button
            type="button"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-gold-300 bg-gold-300 px-5 py-3 text-sm font-bold text-black shadow-gold transition hover:bg-gold-200"
          >
            Kirim Pesan
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black py-12">
      <div className="section-shell grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold text-white">DeBO STUDIO</h2>
          <p className="mt-2 text-sm font-semibold text-gold-200">
            Design - Build - Optimize
          </p>
          <p className="mt-4 max-w-sm leading-7 text-zinc-400">
            Mitra strategis untuk pengembangan website, sistem informasi, dan
            platform digital custom yang siap berkembang.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <div className="mt-4 space-y-2">
            {quickLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="block text-sm text-zinc-400 transition hover:text-gold-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Layanan</h3>
          <div className="mt-4 space-y-2 text-sm text-zinc-400">
            <p>Website Development</p>
            <p>Sistem Informasi</p>
            <p>Platform Digital Custom</p>
            <p>Maintenance & Optimization</p>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Kontak</h3>
          <div className="mt-4 space-y-2 text-sm text-zinc-400">
            <p>+62 851 3399 5783</p>
            <p>dbnewgrup@gmail.com</p>
            <p>debostudio.com</p>
            <p>debo_studio</p>
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-white/10 pt-6 text-sm text-zinc-500">
        Copyright {year} DeBO STUDIO. All rights reserved.
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-carbon-950 text-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CoreValueSection />
      <WhyChooseUsSection />
      <ProductCatalogSection />
      <ExtensionCatalogSection />
      <WorkProcessSection />
      <PricingSection />
      <PortfolioSection />
      <TestimonialSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </main>
  );
}
