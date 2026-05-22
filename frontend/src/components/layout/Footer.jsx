import { Link } from 'react-router';


export function Footer() {
  const footerLinks = {
    product: [
    { label: 'Features', href: '#' },

    { label: 'FAQ', href: '#' }],

    company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' }],

    support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Platform', href: '#' }]

  };

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="rounded-xl bg-primary p-2">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-primary-foreground"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                  <path d="M7 2v20" />
                  <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                </svg>
              </div>
              <span className="text-lg font-semibold">RecipeNest</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your home for discovering, sharing, and monetizing amazing recipes.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) =>
              <li key={link.label}>
                  <Link
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) =>
              <li key={link.label}>
                  <Link
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) =>
              <li key={link.label}>
                  <Link
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 RecipeNest. All rights reserved.
          </p>
        </div>
      </div>
    </footer>);

}