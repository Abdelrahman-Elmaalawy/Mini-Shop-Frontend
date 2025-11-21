import { useMemo } from "react";

function Footer() {
  const quickLinks = useMemo(
    () => [
      { label: "Home", href: "/" },
      { label: "Products", href: "/#product" },
      { label: "Blogs", href: "/blogs" },
      { label: "Shop", href: "/shop" },
    ],
    []
  );

  const helpLinks = useMemo(
    () => [
      { label: "Track Your Order", href: "#" },
      { label: "Returns & Refunds", href: "#" },
      { label: "Shipping & Delivery", href: "#" },
      { label: "Contact Us", href: "/contact" },
    ],
    []
  );

  return (
    <footer className="mt-20 text-gray-600 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <h3 className="text-2xl font-bold uppercase tracking-wide text-gray-800 mb-4">
            MiniStore
          </h3>
          <p className="text-sm leading-relaxed text-gray-700">
            Your trusted destination for the latest gadgets, premium watches,
            and smart tech innovations — quality meets design and affordability.
          </p>
        </div>

        {/* Quick Links + Help */}
        <div className="flex flex-col sm:flex-row justify-between gap-10">
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-black hover:underline transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Help & Info</h4>
            <ul className="space-y-2 text-sm">
              {helpLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-black hover:underline transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">Contact Us</h4>
          <p className="text-sm leading-relaxed text-gray-700">
            123 Main Street, New York, USA
            <br />
            Email: info@ministore.com
            <br />
            Phone: +1 (234) 567-8901
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} MiniStore. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
