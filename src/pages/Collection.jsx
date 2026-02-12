import React, { useState, useEffect } from 'react';
import { db } from '../firebase/firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import ProductCard from '../components/ProductCard';
import { Loader, Filter } from 'lucide-react';

const Collection = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState([]); // New Filter State
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState("All");
  const [activeFilter, setActiveFilter] = useState("All"); // New Active Filter State

  useEffect(() => {
    // 1. Fetch Categories
    const unsubCat = onSnapshot(collection(db, "categories"), (snap) => {
      setCategories(snap.docs.map(d => d.data().name));
    });

    // 2. Fetch Filters
    const unsubFilters = onSnapshot(collection(db, "filters"), (snap) => {
      setFilters(snap.docs.map(d => d.data().name));
    });

    // 3. Fetch Products
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubProd = onSnapshot(q, (snap) => {
      setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });

    return () => { unsubCat(); unsubFilters(); unsubProd(); };
  }, []);

  // Filter Logic
  const filteredProducts = products.filter(p => {
    const categoryMatch = filterCategory === "All" || p.category === filterCategory;
    const filterMatch = activeFilter === "All" || p.filter === activeFilter;
    return categoryMatch && filterMatch;
  });

  if (loading) return <div className="min-h-screen flex justify-center items-center"><Loader className="animate-spin text-jade-500" /></div>;

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">

      {/* Header & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-jade-900">The Collection</h1>
          <p className="text-jade-600 font-bold uppercase tracking-widest text-xs mt-2">Browse our exclusive drops</p>
        </div>

        {/* Filter Section */}
        <div className="flex flex-col gap-4">

          {/* Secondary Filters (Gender/Type) */}
          <div className="flex flex-wrap gap-2 justify-end">
            <button onClick={() => setActiveFilter("All")} className={`px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeFilter === "All" ? 'bg-jade-900 text-white' : 'text-jade-600 hover:text-jade-900'}`}>All Types</button>
            {filters.map(f => (
              <button key={f} onClick={() => setActiveFilter(f)} className={`px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeFilter === f ? 'bg-jade-900 text-white' : 'text-jade-600 hover:text-jade-900'}`}>{f}</button>
            ))}
          </div>

          {/* Categories Bar */}
          <div className="flex flex-wrap gap-2 justify-end">
            <button
              onClick={() => setFilterCategory("All")}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filterCategory === "All" ? 'bg-jade-500 text-white shadow-lg' : 'bg-white/40 border border-jade-600/10 text-jade-700 hover:border-jade-600/30 hover:text-jade-900'}`}
            >
              All Categories
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filterCategory === cat ? 'bg-jade-500 text-white shadow-lg' : 'bg-white/40 border border-jade-600/10 text-jade-700 hover:border-jade-600/30 hover:text-jade-900'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-40 text-center uppercase font-black text-jade-400 tracking-widest">No products found in this category</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Collection;