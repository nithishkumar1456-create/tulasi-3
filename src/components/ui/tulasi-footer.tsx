import PushpinTearFooter, {
  type FooterColumn,
  type IconLink,
} from "./pushpin-tear-footer"

const WA_URL =
  "https://wa.me/917707070001?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."

const DIRECTIONS_URL = "https://share.google/et1erEvh3AgsipStV"

const TULASI_SOCIALS: IconLink[] = [
  { icon: "chat", label: "WhatsApp", href: WA_URL },
  { icon: "globe", label: "Get directions", href: DIRECTIONS_URL },
]

const TULASI_COLUMNS: FooterColumn[] = [
  {
    title: "care",
    links: [
      { label: "Concerns we treat", href: "#conditions" },
      { label: "When to consult", href: "#when-help" },
      { label: "Dr. Anu Yadav", href: "#doctor-heading" },
    ],
    cta: { label: "book.", href: "#book" },
  },
  {
    title: "jp nagar",
    links: [
      { label: "Your OPD visit", href: "#steps-heading" },
      { label: "Recognition", href: "#recognition" },
      { label: "FAQ", href: "#faq-heading" },
    ],
    cta: { label: "call.", href: "tel:+917707070001" },
  },
]

const TULASI_SIDES: IconLink[] = [
  {
    icon: "shield",
    label: "privacy",
    href: "https://www.tulasihealthcare.com/privacy-policy/",
  },
  {
    icon: "doc",
    label: "directions",
    href: DIRECTIONS_URL,
  },
]

export function TulasiFooter() {
  return (
    <PushpinTearFooter
      brand="tulasi."
      name="Tulasi Healthcare · JP Nagar"
      logoHref="#top"
      logo={
        <span
          style={{
            fontSize: "1.12em",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "inherit",
          }}
        >
          Tulasi
        </span>
      }
      socials={TULASI_SOCIALS}
      email="info@tulasihealthcare.com"
      newsletter={{
        label: "mental health notes & OPD updates",
        placeholder: "your@email",
      }}
      status={{
        label: "OPD open Mon–Sat · 10 am – 5 pm",
        href: "#book",
      }}
      mark="NABH · EST. 2002"
      timeZone="Asia/Kolkata"
      timeLabel="BLR · IST"
      columns={TULASI_COLUMNS}
      chat={{ label: "whatsapp", href: WA_URL }}
      sideLinks={TULASI_SIDES}
      copyright="© 2026 Tulasi Healthcare"
      credit="NABH Accredited · 100% Confidential · JP Nagar, Bengaluru"
      handle={{ label: "+91 77070 70001", href: "tel:+917707070001" }}
      sheet="#16337A"
      paper="#F6F8FC"
      sheetInk="#FFFFFF"
      paperInk="#142D6B"
      seed={7}
      height="min(92svh, 820px)"
      fontSans="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      className="tulasi-pushpin-footer"
    />
  )
}

export default TulasiFooter
