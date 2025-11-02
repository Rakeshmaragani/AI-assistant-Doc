import {
    Activity,
    AlertTriangle,
    ArrowUp,
    CheckCircle2,
    ChevronDown,
    ChevronRight,
    Circle,
    CircleUser,
    Code,
    CreditCard,
    DollarSign,
    Download,
    Eye,
    File,
    FileDigit,
    FilePlus,
    Github,
    Globe,
    HelpCircle,
    Image,
    Laptop,
    LifeBuoy,
    Loader2,
    LogIn,
    LogOut,
    Menu,
    MessageSquare,
    Mic,
    Moon,
    MoreVertical,
    Pizza,
    Plus,
    PlusCircle,
    Settings,
    Sun,
    Trash,
    User,
    User2,
    X,
    MessageCircle,
    Twitter,
    Linkedin,
    Youtube
  } from "lucide-react"

  interface FeatureProps {
    title: string;
    description: string;
    icon: JSX.Element;
  }

  const features: FeatureProps[] = [
    {
      title: "Adaptable",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
      icon: <MessageCircle />,
    },
    {
      title: "Reliable",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
      icon: <Twitter />,
    },
    {
      title: "Scalable",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
      icon: <Linkedin />,
    },
    {
      title: "Intuitive",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
      icon: <Youtube />,
    },
  ];

  const Feature = ({ title, description, icon }: FeatureProps) => {
    return (
      <div className="bg-muted/50 border rounded-lg p-4 flex flex-col items-center text-center">
        <div className="bg-primary text-white rounded-full w-12 h-12 flex justify-center items-center mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    );
  };

  export const Features = () => {
    return (
      <section
        id="features"
        className="container py-24 sm:py-32 space-y-8"
      >
        <h2 className="text-3xl lg:text-4xl font-bold md:text-center">
          Our{" "}
          <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
            Core
          </span>{" "}
          Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ title, description, icon }) => (
            <Feature
              key={title}
              title={title}
              description={description}
              icon={icon}
            />
          ))}
        </div>
      </section>
    );
  };
