import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_TILES } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export default function CategoryGrid() {
  const { selectDepartment, activeDepartment } = useStore();

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B] font-medium">
            Departments
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111111] mt-1">
            Curated Worlds
          </h2>
        </div>
        <button
          onClick={() => selectDepartment('all')}
          className="text-xs uppercase tracking-[0.14em] font-semibold underline underline-offset-4 hover:text-[#6B5A45] cursor-pointer"
        >
          View All Catalog
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORY_TILES.map((tile) => {
          const isSelected = activeDepartment === tile.department;
          return (
            <button
              key={tile.id}
              onClick={() => selectDepartment(tile.department)}
              className={`group text-left rounded-sm overflow-hidden border transition-all cursor-pointer bg-[#F3F2EE] ${
                isSelected
                  ? 'border-[#111111] ring-1 ring-[#111111]'
                  : 'border-[#E6E2DA] hover:border-[#B5AFA3]'
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden relative bg-[#EFECE5]">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#FAF9F6]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#111111]" />
                </span>
                <span className="absolute bottom-2.5 left-2.5 bg-[#111111]/75 text-[#FAF9F6] text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-xs">
                  {tile.count}
                </span>
              </div>
              <div className="p-3 bg-[#FAF9F6]">
                <h3 className="text-sm font-semibold text-[#111111] group-hover:underline">
                  {tile.title}
                </h3>
                <p className="text-[11px] text-[#6E6A63] mt-0.5">{tile.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
