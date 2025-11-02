import { CheckCircle2 } from "lucide-react";

interface PricingTier {
  name: string;
  price: string;
  features: string[];
  cta: string;
  isFeatured?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    price: "$0/month",
    features: [
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$49/month",
    features: [
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
    ],
    cta: "Upgrade to Pro",
    isFeatured: true,
  },
  {
    name: "Enterprise",
    price: "Contact Us",
    features: [
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
    ],
    cta: "Contact Sales",
  },
];

const PricingCard = ({ name, price, features, cta, isFeatured }: PricingTier) => (
  <div
    className={`border rounded-lg p-6 ${
      isFeatured ? "border-primary" : "border-border"
    }`}
  >
    <h3 className="text-2xl font-bold mb-4">{name}</h3>
    <p className="text-4xl font-bold mb-6">{price}</p>
    <ul className="space-y-4 mb-8">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center">
          <CheckCircle2 className="text-primary w-5 h-5 mr-2" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <button
      className={`w-full ${
        isFeatured
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-secondary-foreground"
      } hover:opacity-90 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2`}
    >
      {cta}
    </button>
  </div>
);

export const Pricing = () => {
  return (
    <section id="pricing" className="container py-24 sm:py-32">
      <h2 className="text-3xl lg:text-4xl font-bold md:text-center mb-12">
        Transparent{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Pricing
        </span>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingTiers.map((tier) => (
          <PricingCard key={tier.name} {...tier} />
        ))}
      </div>
    </section>
  );
};
