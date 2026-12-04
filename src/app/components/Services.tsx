import { Card, CardContent, CardDescription, CardHeader } from "./ui/card"
import { ArrowUpRight, Heart, Shield, Baby, Brain } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Cosmotology",
    description: "the cosmetic treatment of the skin, hair, and nails",
    features: ["Facials",  "Mini Facials", "Chemical Peel (includes Post-Care Kit)", "Microneedling"]
  },
  {
    icon: Brain,
    title: "Dysport",
    description: "an injectable neurotoxin used to relax muscles that cause facial wrinkles and frown lines",
    features: ["Forehead", "Glabella", "Crow's feet"]
  },
  {
    icon: Baby,
    title: "Restylane",
    description: "Specialized medical care for infants, children, and adolescents up to 18 years old.",
    features: ["Full line of Products for the face Restylane", "Silk", "Lift", "Refine and Define"]
  },
  {
    icon: Shield,
    title: "Body Contouring",
    description: "Proactive healthcare to prevent illness and maintain optimal health through regular checkups.",
    features: ["Annual Physicals", "Health Screenings", "Wellness Programs"]
  },
]

const conditionResources = [
  { label: "Acne", href: "https://dermnetnz.org/topics/acne" },
  { label: "Alopecia", href: "https://dermnetnz.org/topics/hair-loss" },
  { label: "Angiomas", href: "https://dermnetnz.org/topics/benign-skin-lesions" },
  { label: "Contact Dermatitis", href: "https://dermnetnz.org/topics/contact-dermatitis" },
  { label: "Dysplastic Nevus", href: "https://dermnetnz.org/topics/atypical-melanocytic-naevus" },
  { label: "Eczema", href: "https://dermnetnz.org/topics/dermatitis" },
  { label: "Genital Warts", href: "https://dermnetnz.org/topics/anogenital-warts" },
  { label: "Keratosis Pilaris", href: "https://dermnetnz.org/topics/keratosis-pilaris" },
  { label: "Lentigos", href: "https://dermnetnz.org/topics/lentigo" },
  { label: "Lichen Planus", href: "https://dermnetnz.org/topics/lichen-planus" },
  { label: "Melasma", href: "https://dermnetnz.org/topics/melasma" },
  { label: "Molluscum Contagiosum", href: "https://dermnetnz.org/topics/molluscum-contagiosum" },
  { label: "Pityriasis Rosea", href: "https://dermnetnz.org/topics/pityriasis-rosea" },
  { label: "Psoriasis", href: "https://dermnetnz.org/topics/psoriasis" },
  { label: "Rosacea", href: "https://dermnetnz.org/topics/rosacea" },
  { label: "Seborrheic Dermatitis", href: "https://dermnetnz.org/topics/seborrhoeic-dermatitis" },
  { label: "Seborrheic Keratosis", href: "https://dermnetnz.org/topics/seborrhoeic-keratosis" },
  { label: "Shingles (Herpes Zoster)", href: "https://dermnetnz.org/topics/herpes-zoster" },
  { label: "Mohs Surgery", href: "https://www.aad.org/public/diseases/skin-cancer/types/common/melanoma/mohs-surgery" },
  { label: "Actinic Keratosis", href: "https://dermnetnz.org/topics/actinic-keratosis" },
  { label: "Skin Cancer - Basal Cell Carcinoma", href: "https://www.aad.org/public/diseases/skin-cancer/basal-cell-carcinoma/" },
  { label: "Skin Cancer - Melanoma", href: "https://dermnetnz.org/topics/melanoma" },
  { label: "Skin Cancer - Squamous Cell Carcinoma", href: "https://www.aad.org/public/diseases/skin-cancer/squamous-cell-carcinoma" },
  { label: "Skin Cancer - Treatment Specializations", href: "https://www.cancer.gov/types/skin/patient/skin-treatment-pdq" },
  { label: "Tinea Versicolor", href: "https://dermnetnz.org/topics/pityriasis-versicolor" },
  { label: "Urticaria (Hives)", href: "https://dermnetnz.org/topics/urticaria-an-overview" },
  { label: "Vitiligo", href: "https://dermnetnz.org/topics/vitiligo" },
  { label: "Warts", href: "https://dermnetnz.org/topics/viral-wart" },
  { label: "Xerosis", href: "https://dermnetnz.org/topics/dry-skin" },
]

const patientResources = [
  {
    label: "Skin conditions A–Z",
    publisher: "American Academy of Dermatology",
    href: "https://www.aad.org/public/diseases/a-z",
  },
  {
    label: "What is Mohs surgery?",
    publisher: "American Academy of Dermatology",
    href: "https://www.aad.org/public/diseases/skin-cancer/types/common/melanoma/mohs-surgery",
  },
  {
    label: "Skin conditions overview",
    publisher: "MedlinePlus · U.S. National Library of Medicine",
    href: "https://medlineplus.gov/skinconditions.html",
  },
]

export function Services() {
  return (
    <section id="services" tabIndex={-1} className="site-section bg-[#fffcf6]">
      <div className="site-container">
        <div className="section-intro section-intro-split">
          <h2 className="section-heading text-primary mb-4">
            Skin care services
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore cosmetic treatments and care for a wide range of skin conditions.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card key={index} className="service-card gap-4 border-primary/10">
                <CardHeader>
                  <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#e3eee8]">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-primary">{service.title}</h3>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-baseline gap-2">
                        <div className="size-1.5 shrink-0 rounded-full bg-primary/70"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>


      </div>

      {/* Dermatology Services Section */}
      <div className="site-container mt-10 sm:mt-14 lg:mt-16">
        <div id="conditions-and-procedures" className="condition-panel scroll-mt-24">
          <div className="section-intro">
            <h3 className="section-heading mb-3 text-primary">
              Conditions &amp; procedures
            </h3>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Select a condition or procedure to read about it on an external medical site.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
            {conditionResources.map(({ label, href }) => (
              <li key={label} className="min-w-0">
                <a
                  href={href}
                  className="flex h-full min-h-11 items-center justify-between gap-2 rounded-lg border border-primary/20 bg-white/85 px-3 py-2.5 text-sm leading-snug text-primary hover:bg-[#fffcf6] sm:px-4"
                >
                  <span className="min-w-0 wrap-anywhere underline underline-offset-2">{label}</span>
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <section aria-labelledby="patient-resources" className="mt-6 border-t border-primary/20 pt-5 sm:mt-8">
            <h4 id="patient-resources" className="mb-3 text-lg font-semibold text-primary">Patient education</h4>
            <ul className="grid gap-2 lg:grid-cols-3 lg:gap-3">
              {patientResources.map(({ label, publisher, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="flex h-full min-h-11 items-start justify-between gap-2 rounded-lg border border-primary/20 bg-white px-3 py-2.5 text-primary hover:bg-[#fffcf6] sm:px-4"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold underline underline-offset-2">{label}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{publisher}</span>
                    </span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
