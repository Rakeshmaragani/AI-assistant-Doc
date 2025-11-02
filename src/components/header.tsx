import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logo+tagline-Drak.png" alt="infinall.ai logo" width={150} height={40} />
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="#features" className="text-text-secondary transition-colors hover:text-text-primary">
            Features
          </Link>
          <Link href="#pricing" className="text-text-secondary transition-colors hover:text-text-primary">
            Pricing
          </Link>
          <Link href="/docs" className="text-text-secondary transition-colors hover:text-text-primary">
            Docs
          </Link>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/login" className="text-text-secondary transition-colors hover:text-text-primary">
            Log In
          </Link>
          <Link
            href="/signup"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2"
          >
            Sign Up
          </Link>
        </div>
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          {/* Add mobile menu functionality here later */}
          <button className="text-text-primary">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
