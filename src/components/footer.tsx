import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <Link href="/" className="flex items-center space-x-2 mb-4">
            <Image src="/logo-drak.png" alt="infinall.ai logo" width={40} height={40} />
            <span className="font-bold text-lg">infinall.ai</span>
          </Link>
          <p className="text-muted-foreground text-sm">
            You Imagine. It’s Done.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Community</h4>
          <ul className="space-y-2">
            <li><Link href="#" className="text-muted-foreground hover:text-primary">GitHub</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Discord</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Twitter</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Resources</h4>
          <ul className="space-y-2">
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Docs</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Blog</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Changelog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Legal</h4>
          <ul className="space-y-2">
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-8 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} OriMind Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};
