import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { Filter, Grid, List, Search, SlidersHorizontal } from 'lucide-react';
import { mockProducts, categories } from '../../shared/data/mockData';
import ProductCard from '../../shared/ui/ProductCard/ProductCard';
import Button from '../../shared/ui/Button/Button';
import { cn } from '../../shared/utils/cn';
import type { SortOption, FilterOptions } from '../../shared/types';

const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'Все');
  const [sortBy, setSortBy] = useState<SortOption>((searchParams.get('sort') as SortOption) || 'popular');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;
  
  const filters: FilterOptions = {
    category: selectedCategory === 'Все' ? undefined : selectedCategory,
    priceRange: priceRange as [number, number],
    search: searchQuery || undefined,
    sortBy
  };
  
  const filteredProducts = useMemo(() => {
    return mockProducts;
  }, [filters]);
  
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchQuery) {
      params.set('search', searchQuery);
    } else {
      params.delete('search');
    }
    setSearchParams(params);
    setCurrentPage(1);
  };
  
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(searchParams);
    if (category !== 'Все') {
      params.set('category', category);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
    setCurrentPage(1);
  };
  
  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
    const params = new URLSearchParams(searchParams);
    params.set('sort', sort);
    setSearchParams(params);
    setCurrentPage(1);
  };
  
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Все');
    setSortBy('popular');
    setPriceRange([0, 2000]);
    setSearchParams({});
    setCurrentPage(1);
  };
  
  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-4">
            Каталог стикеров
          </h1>
          <p className="text-lg text-base-content/70">
            Найдено {filteredProducts.length} товаров
          </p>
        </div>
        
        {/* Search and Controls */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Поиск стикеров..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input input-bordered w-full pl-10 pr-4"
                />
              </div>
            </form>
            
            {/* Controls */}
            <div className="flex gap-2">
              <Button
                variant={showFilters ? 'primary' : 'outline'}
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="w-4 h-4 mr-2" />
                Фильтры
              </Button>
              
              <div className="flex border border-base-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-2 transition-colors',
                    viewMode === 'grid' ? 'bg-primary text-primary-content' : 'hover:bg-base-200'
                  )}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-2 transition-colors',
                    viewMode === 'list' ? 'bg-primary text-primary-content' : 'hover:bg-base-200'
                  )}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={cn(
            'w-80 space-y-6',
            'lg:block',
            showFilters ? 'block' : 'hidden'
          )}>
            <div className="bg-base-200 rounded-lg p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center">
                  <SlidersHorizontal className="w-5 h-5 mr-2" />
                  Фильтры
                </h3>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Сбросить
                </Button>
              </div>
              
              {/* Categories */}
              <div>
                <h4 className="font-medium mb-3">Категории</h4>
                <div className="space-y-2">
                  {['Все', ...categories].map((category) => (
                    <label key={category} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => handleCategoryChange(category)}
                        className="radio radio-primary radio-sm"
                      />
                      <span className="text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Price Range */}
              <div>
                <h4 className="font-medium mb-3">Цена</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      placeholder="От"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="input input-bordered input-sm flex-1"
                    />
                    <span>—</span>
                    <input
                      type="number"
                      placeholder="До"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="input input-bordered input-sm flex-1"
                    />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="range range-primary range-sm"
                  />
                </div>
              </div>
              
              {/* Sort */}
              <div>
                <h4 className="font-medium mb-3">Сортировка</h4>
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value as SortOption)}
                  className="select select-bordered w-full"
                >
                  <option value="popular">По популярности</option>
                  <option value="price-asc">Цена: по возрастанию</option>
                  <option value="price-desc">Цена: по убыванию</option>
                  <option value="rating">По рейтингу</option>
                  <option value="newest">Сначала новые</option>
                </select>
              </div>
            </div>
          </aside>
          
          {/* Products Grid */}
          <main className="flex-1">
            {currentProducts.length > 0 ? (
              <>
                <div className={cn(
                  viewMode === 'grid' 
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'space-y-4'
                )}>
                  {currentProducts.map((product, index) => (
                    <div 
                      key={product.id}
                      className="animate-bounce-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <ProductCard 
                        product={product} 
                        className={viewMode === 'list' ? 'flex-row' : ''}
                      />
                    </div>
                  ))}
                </div>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center">
                    <div className="join">
                      <Button
                        variant="outline"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                        className="join-item"
                      >
                        Назад
                      </Button>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(page => 
                          page === 1 || 
                          page === totalPages || 
                          Math.abs(page - currentPage) <= 2
                        )
                        .map((page, index, array) => (
                          <React.Fragment key={page}>
                            {index > 0 && array[index - 1] !== page - 1 && (
                              <Button variant="ghost" disabled className="join-item">
                                ...
                              </Button>
                            )}
                            <Button
                              variant={currentPage === page ? 'primary' : 'outline'}
                              onClick={() => setCurrentPage(page)}
                              className="join-item"
                            >
                              {page}
                            </Button>
                          </React.Fragment>
                        ))
                      }
                      
                      <Button
                        variant="outline"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                        className="join-item"
                      >
                        Вперед
                      </Button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">Товары не найдены</h3>
                <p className="text-base-content/70 mb-6">
                  Попробуйте изменить параметры поиска или фильтры
                </p>
                <Button variant="primary" onClick={clearFilters}>
                  Сбросить фильтры
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;