'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { ArticleEntity, CategoryGroup } from '@/types/domain';

interface Props {
  categories: CategoryGroup[];
  articles: ArticleEntity[];
}

type CatalogTab = 'all' | 'categories';

export function HomeCatalogClient({ categories, articles }: Props) {
  const [activeTab, setActiveTab] = useState<CatalogTab>('categories');
  const [query, setQuery] = useState<string>('');

  const totalArticlesCount = articles.length || categories.reduce((acc, c) => acc + c.articles.length, 0);
  const normalizedQuery = query.trim().toLowerCase();
  const isSearching = normalizedQuery !== '';

  const sortedAllArticles = useMemo(() => {
    return [...articles].sort((a, b) => {
      const temaDiff = (a.numTema || 0) - (b.numTema || 0);
      if (temaDiff !== 0) {
        return temaDiff;
      }
      return a.title.localeCompare(b.title, 'es');
    });
  }, [articles]);

  const filteredAllArticles = useMemo(() => {
    if (!isSearching) {
      return sortedAllArticles;
    }
    return sortedAllArticles.filter((art) => {
      return (
        art.title.toLowerCase().includes(normalizedQuery) ||
        art.excerpt.toLowerCase().includes(normalizedQuery) ||
        art.subtitle.toLowerCase().includes(normalizedQuery) ||
        art.categoryName.toLowerCase().includes(normalizedQuery) ||
        String(art.numTema).includes(normalizedQuery)
      );
    });
  }, [isSearching, normalizedQuery, sortedAllArticles]);

  return (
    <>
      {/* Pestañas de selección de vista antes de la sección portfolio */}
      <div className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div
            role="tablist"
            aria-label="Modo de visualización del catálogo de artículos"
            className="flex flex-wrap items-center gap-2 sm:gap-3 pt-6 pb-0"
          >
            <button
              type="button"
              role="tab"
              id="tab-todos-articulos"
              aria-selected={activeTab === 'all'}
              aria-controls="todos-articulos"
              onClick={() => setActiveTab('all')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-t-sm border border-b-0 font-label text-label-lg transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-light-surface text-light-primary border-light-outline-variant font-semibold relative -mb-px z-10'
                  : 'bg-transparent text-light-on-surface-variant border-transparent hover:text-light-primary hover:bg-light-surface/50'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                format_list_numbered
              </span>
              <span>Todos los Artículos</span>
              <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                ({totalArticlesCount})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-articulos-categorias"
              aria-selected={activeTab === 'categories'}
              aria-controls="portfolio"
              onClick={() => setActiveTab('categories')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-t-sm border border-b-0 font-label text-label-lg transition-colors cursor-pointer ${
                activeTab === 'categories'
                  ? 'bg-light-surface text-light-primary border-light-outline-variant font-semibold relative -mb-px z-10'
                  : 'bg-transparent text-light-on-surface-variant border-transparent hover:text-light-primary hover:bg-light-surface/50'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                category
              </span>
              <span>Artículos por categorías</span>
              <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                ({categories.length})
              </span>
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'categories' ? (
        <section
          id="portfolio"
          role="tabpanel"
          aria-labelledby="tab-articulos-categorias"
          className="py-16 md:py-24 border-t border-light-outline-variant bg-light-surface"
        >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {/* Cabecera del índice */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-light-on-surface">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-secondary font-bold">
                Índice general de contenidos
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Directorio temático por categorías
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end gap-4">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Selección de monografías destacadas organizadas en {categories.length} bloques temáticos
                directamente desde la base de datos técnica. Selecciona cualquier título para abrir su
                ficha o entra en la categoría para ver todos los artículos ({totalArticlesCount} disponibles).
              </p>
            </div>
          </div>

          {/* Buscador en vivo rápido */}
          <div className="py-6 border-b border-light-outline-variant flex items-center gap-3">
            <span className="material-symbols-outlined text-light-on-surface-variant">search</span>
            <input
              type="text"
              id="searchInput"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar rápidamente por técnica, término o concepto (ej. escápula, clicker, spine)..."
              className="w-full bg-transparent border-0 text-light-on-surface placeholder:text-light-on-surface-variant/70 font-body text-body-md focus:ring-0 focus:outline-none"
            />
            {query !== '' && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="font-mono text-xs text-light-secondary uppercase tracking-wider shrink-0 hover:underline cursor-pointer"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* Contenedor de categorías y artículos */}
          <div id="directoryContainer" className="divide-y divide-light-outline-variant">
            {categories.map((catData) => {
              const sourceArticles = isSearching
                ? catData.articles
                : catData.articles.filter((a) => a.isFeatured);

              const visibleArticles = sourceArticles.filter((art) => {
                return (
                  normalizedQuery === '' ||
                  art.title.toLowerCase().includes(normalizedQuery) ||
                  art.excerpt.toLowerCase().includes(normalizedQuery) ||
                  art.subtitle.toLowerCase().includes(normalizedQuery)
                );
              });

              if (isSearching && visibleArticles.length === 0) {
                return null;
              }

              return (
                <section
                  key={catData.key}
                  id={`cat-${catData.key}`}
                  className="category-block py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
                >
                  <div className="lg:col-span-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-mono-sm text-light-secondary font-bold tabular-nums">
                        {catData.roman}
                      </span>
                      <span className="h-px w-5 bg-gold-accent" />
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {catData.name}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty max-w-sm">
                      {catData.description}
                    </p>
                  </div>

                  <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline-variant border-t border-light-outline-variant lg:border-t-0">
                    {visibleArticles.length === 0 ? (
                      <p className="py-6 font-body text-body-sm text-light-on-surface-variant italic">
                        No hay artículos destacados en esta categoría actualmente.
                      </p>
                    ) : (
                      visibleArticles.map((art) => {
                        return (
                          <div
                            key={art.slug}
                            className="article-item group w-full text-left py-5 first:pt-0 lg:first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-light-surface-container-low/60 px-2 -mx-2 rounded-sm transition-colors"
                          >
                            <Link
                              href={`/articulo/${encodeURIComponent(art.slug)}`}
                              className="flex items-baseline gap-4 pr-2 flex-1"
                            >
                              <span className="font-mono text-mono-sm text-light-secondary tabular-nums shrink-0 font-bold">
                                {art.number}
                              </span>
                              <div className="flex flex-col gap-1">
                                <span className="font-body text-title-md text-light-on-surface group-hover:text-light-primary transition-colors font-semibold">
                                  {art.title}
                                </span>
                                <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                                  {art.excerpt}
                                </span>
                              </div>
                            </Link>
                            <div className="flex items-center gap-3 shrink-0 pl-8 sm:pl-0">
                              {art.isFeatured && (
                                <span
                                  className="inline-flex items-center gap-0.5 font-mono text-xs text-gold-accent font-bold"
                                  title="Artículo destacado"
                                >
                                  <span className="material-symbols-outlined text-body-md text-gold-accent">
                                    star
                                  </span>
                                </span>
                              )}
                              <Link
                                href={`/articulo/${encodeURIComponent(art.slug)}`}
                                className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant group-hover:text-light-primary transition-colors"
                              >
                                <span>Leer artículo</span>
                                <span className="material-symbols-outlined text-title-md text-light-on-surface-variant group-hover:text-light-primary group-hover:translate-x-1 transition-transform">
                                  arrow_forward
                                </span>
                              </Link>
                            </div>
                          </div>
                        );
                      })
                    )}

                    <div className="pt-5 flex items-center justify-between gap-4">
                      <Link
                        href={`/categoria/${encodeURIComponent(catData.key)}`}
                        className="group inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors"
                      >
                        <span>
                          Ver todos los artículos ({catData.articles.length}) de {catData.name}
                        </span>
                        <span
                          className="material-symbols-outlined text-title-md group-hover:translate-x-1 transition-transform"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
      ) : (
        <section
          id="todos-articulos"
          role="tabpanel"
          aria-labelledby="tab-todos-articulos"
          className="py-16 md:py-24 border-t border-light-outline-variant bg-light-surface"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-12">
            {/* Cabecera del listado completo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-light-on-surface">
              <div className="lg:col-span-7 flex flex-col gap-3">
                <span className="font-mono text-mono-sm uppercase tracking-widest text-light-secondary font-bold">
                  Índice completo por número de tema
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  Todos los Artículos
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-col justify-end gap-4">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Listado completo de los {totalArticlesCount} artículos técnicos ordenados
                  correlativamente por su número de tema.
                </p>
              </div>
            </div>

            {/* Buscador en vivo rápido */}
            <div className="py-6 border-b border-light-outline-variant flex items-center gap-3">
              <span className="material-symbols-outlined text-light-on-surface-variant">search</span>
              <input
                type="text"
                id="searchInputAll"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nº de tema, título, categoría o concepto (ej. escápula, clicker, spine)..."
                className="w-full bg-transparent border-0 text-light-on-surface placeholder:text-light-on-surface-variant/70 font-body text-body-md focus:ring-0 focus:outline-none"
              />
              {query !== '' && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="font-mono text-xs text-light-secondary uppercase tracking-wider shrink-0 hover:underline cursor-pointer"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Listado ordenado por nº de tema */}
            <div className="divide-y divide-light-outline-variant border-b border-light-outline-variant">
              {filteredAllArticles.length === 0 ? (
                <div className="py-12 text-center flex flex-col items-center gap-3">
                  <p className="font-body text-body-md text-light-on-surface-variant italic">
                    No se encontraron artículos que coincidan con tu búsqueda.
                  </p>
                  {isSearching && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="px-4 py-2 rounded-sm border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                    >
                      Limpiar búsqueda
                    </button>
                  )}
                </div>
              ) : (
                filteredAllArticles.map((art) => (
                  <div
                    key={art.slug}
                    className="article-item group w-full text-left py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-light-surface-container-low/60 px-2 -mx-2 rounded-sm transition-colors"
                  >
                    <Link
                      href={`/articulo/${encodeURIComponent(art.slug)}`}
                      className="flex items-baseline gap-4 pr-2 flex-1"
                    >
                      <span className="font-mono text-mono-sm text-light-secondary tabular-nums shrink-0 font-bold min-w-[4.5rem]">
                        Tema {String(art.numTema).padStart(2, '0')}
                      </span>
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-body text-title-md text-light-on-surface group-hover:text-light-primary transition-colors font-semibold">
                            {art.title}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-light-surface-container text-light-on-surface-variant">
                            {art.categoryRoman} · {art.categoryName}
                          </span>
                        </div>
                        <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                          {art.excerpt}
                        </span>
                      </div>
                    </Link>
                    <div className="flex items-center gap-3 shrink-0 pl-8 sm:pl-0">
                      {art.isFeatured && (
                        <span
                          className="inline-flex items-center gap-0.5 font-mono text-xs text-gold-accent font-bold"
                          title="Artículo destacado"
                        >
                          <span className="material-symbols-outlined text-body-md text-gold-accent">
                            star
                          </span>
                        </span>
                      )}
                      <Link
                        href={`/articulo/${encodeURIComponent(art.slug)}`}
                        className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant group-hover:text-light-primary transition-colors"
                      >
                        <span>Leer artículo</span>
                        <span className="material-symbols-outlined text-title-md text-light-on-surface-variant group-hover:text-light-primary group-hover:translate-x-1 transition-transform">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
