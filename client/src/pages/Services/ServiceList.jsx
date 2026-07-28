import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as serviceService from '../../services/serviceService';
import ServiceCard from '../../components/ServiceCard';
import SkeletonCard from '../../components/SkeletonCard';

const categories = ['All', 'Home Cleaning', 'Plumbing', 'Electrical', 'Salon & Spa', 'Appliance Repair'];

export default function ServiceList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [services, setServices] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');

  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || '-createdAt';
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    setLoading(true);
    const params = { page, sort };
    if (category !== 'All') params.category = category;
    if (searchParams.get('keyword')) params.keyword = searchParams.get('keyword');

    serviceService
      .getServices(params)
      .then((data) => {
        setServices(data.services);
        setTotal(data.total);
      })
      .finally(() => setLoading(false));
  }, [category, sort, page, searchParams]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'All') next.set(key, value);
    else next.delete(key);
    next.delete('page');
    setSearchParams(next);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParam('keyword', keyword);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <h1 className="font-display text-3xl mb-6">Browse services</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search services..."
            className="flex-1 border border-[var(--color-line)] rounded-lg px-4 py-2.5 focus-ring focus-visible:ring-2"
          />
          <button className="bg-[var(--color-primary)] text-white px-5 rounded-lg font-medium">Search</button>
        </form>

        <select
          value={category}
          onChange={(e) => updateParam('category', e.target.value)}
          className="border border-[var(--color-line)] rounded-lg px-3 py-2.5"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          className="border border-[var(--color-line)] rounded-lg px-3 py-2.5"
        >
          <option value="-createdAt">Newest</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="-rating">Top Rated</option>
        </select>
      </div>

      {!loading && <p className="text-sm text-slate-500 mb-4">{total} services found</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : services.map((s) => <ServiceCard key={s._id} service={s} />)}
      </div>

      {!loading && services.length === 0 && (
        <p className="text-center text-slate-500 py-20">No services match your search.</p>
      )}

      {total > 12 && (
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: Math.ceil(total / 12) }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.set('page', i + 1);
                setSearchParams(next);
              }}
              className={`h-9 w-9 rounded-full text-sm font-medium ${
                page === i + 1 ? 'bg-[var(--color-primary)] text-white' : 'border border-[var(--color-line)]'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
