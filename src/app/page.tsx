import Link from 'next/link';
import { ArrowRight, Upload, Zap, Globe, Database, Mail, BarChart3, CheckCircle } from 'lucide-react';

const FEATURES = [
  {
    icon: Upload,
    title: 'List Products in Minutes',
    description: 'Sellers upload photos, set IDR prices, and publish furniture listings in under 5 minutes — no technical skills needed.',
  },
  {
    icon: Zap,
    title: 'Guest Checkout, Zero Friction',
    description: 'Buyers complete purchases with just their name, phone, and Indonesian address — no account registration required.',
  },
  {
    icon: Globe,
    title: 'Category-Focused Browsing',
    description: 'Shop by Wall Iron Shelves, Home Decor, or Minimalist Storage so buyers find exactly what fits their home.',
  },
  {
    icon: Database,
    title: 'Real-Time Stock Management',
    description: 'Sellers track inventory live — stock counts update automatically with every order so you never oversell.',
  },
  {
    icon: Mail,
    title: 'Order Notifications',
    description: 'Buyers get email confirmations instantly and sellers are alerted the moment a new order arrives.',
  },
  {
    icon: BarChart3,
    title: 'Seller Revenue Dashboard',
    description: 'See total sales in IDR, top-performing products, and order history all in one clean seller dashboard.',
  },
];

const PRICING_TIERS = [
  {
    "name": "Free",
    "price": "Rp 0",
    "features": [
      "Up to 5 active listings",
      "Guest checkout for buyers",
      "Basic order management",
      "Email order notifications"
    ],
    "description": "Perfect for new sellers listing their first products"
  },
  {
    "name": "Seller Pro",
    "price": "Rp 99.000/bulan",
    "features": [
      "Unlimited product listings",
      "Featured placement on homepage",
      "Advanced sales analytics",
      "Priority customer support",
      "Lower platform commission (5%)"
    ],
    "description": "For active craftsmen and small furniture businesses"
  },
  {
    "name": "Platform Commission",
    "price": "8% per order",
    "features": [
      "Automatic payout after delivery",
      "Stripe-powered secure checkout",
      "Buyer dispute protection",
      "No monthly fee on Free tier"
    ],
    "description": "Standard commission taken from each completed sale"
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-slate-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="font-bold text-xl text-slate-900">Bogorian Furniture</span>
        <div className="flex items-center gap-4">
          <Link href="/sign-up" className="text-sm font-semibold text-slate-600 hover:text-slate-900">Sign in</Link>
          <Link href="/sign-up" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-4 text-center bg-gradient-to-br from-indigo-50 via-white to-violet-50">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Rak & Furnitur Minimalis, Langsung ke Rumahmu
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Bogorian Furniture is Indonesia's go-to marketplace for wall iron shelves and minimalist home decor, connecting local craftsmen with buyers who love clean, modern living spaces. Browse curated rak dinding besi and furniture, add to cart, and checkout in minutes — no account required.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/sign-up"
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors text-base"
            >
              Get started free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">Everything you need</h2>
          <p className="text-slate-500 text-center mb-12 max-w-xl mx-auto">
            Bogorian Furniture gives you all the tools to get started quickly.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      {/* Pricing */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Simple, transparent pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier, i) => (
              <div key={tier.name} className={`bg-white border rounded-2xl p-6 ${i === 1 ? 'border-indigo-600 shadow-lg ring-1 ring-indigo-600' : 'border-slate-200'}`}>
                <h3 className="font-bold text-slate-900 text-lg mb-1">{tier.name}</h3>
                <p className="text-3xl font-extrabold text-slate-900 mb-2">{tier.price}</p>
                <p className="text-slate-500 text-sm mb-6">{tier.description}</p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/sign-up"
                  className={`block text-center font-semibold py-2.5 px-4 rounded-lg transition-colors ${i === 1 ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-indigo-200 mb-8">Join thousands of users already using Bogorian Furniture.</p>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 bg-white text-indigo-600 font-bold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors"
          >
            Start for free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Bogorian Furniture. All rights reserved.</p>
          <a
            href="https://skylia.dev/built-with/50a6c6c3-ccca-488f-b886-e814519a1306"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition-colors group"
          >
            Built with{' '}
            <span className="font-semibold text-indigo-500 group-hover:text-indigo-700 transition-colors">
              Skylia
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}
