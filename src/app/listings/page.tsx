import { redirect } from 'next/navigation';


// Searchable, filterable grid of all furniture products with category, price range, and sort filters


export default async function BrowseProductsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Browse Products</h1>
        <p className="text-slate-500">Searchable, filterable grid of all furniture products with category, price range, and sort filters</p>
      </main>
    </div>
  );
}
