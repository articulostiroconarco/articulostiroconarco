'use client';

import { useEffect, useRef, useState } from 'react';
import { ManualRenderer } from '@/components/public/ManualRenderer';

export function ManualModalButton({
  variant = 'header',
  manualType = 'usuario',
}: {
  variant?: 'header' | 'footer' | 'admin-nav';
  manualType?: 'usuario' | 'monitor';
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [markdown, setMarkdown] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const isMonitor = manualType === 'monitor';
  const labelText = isMonitor ? 'Manual del Monitor' : 'Manual de Usuario';
  const modalTitle = isMonitor
    ? 'Manual del Monitor · Panel de Gestión'
    : 'Manual de Usuario · Guía del Portal';

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    // Modal estricto: impedir cierre con tecla Escape
    const onCancel = (e: Event) => e.preventDefault();
    dlg.addEventListener('cancel', onCancel);
    return () => dlg.removeEventListener('cancel', onCancel);
  }, []);

  const openModal = async () => {
    dialogRef.current?.showModal();
    if (!markdown) {
      setLoading(true);
      try {
        const endpoint = isMonitor ? '/api/manual?tipo=monitor' : '/api/manual';
        const res = await fetch(endpoint);
        const json = await res.json();
        setMarkdown(json?.data?.markdown || `${labelText} no disponible.`);
      } catch {
        setMarkdown(`Error al cargar el ${labelText.toLowerCase()}.`);
      } finally {
        setLoading(false);
      }
    }
  };

  const closeModal = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  };

  const jumpToSection = (id: string) => {
    const container = bodyRef.current;
    const target = container?.querySelector<HTMLElement>(`#manual-sec-${CSS.escape(id)}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={openModal}
          className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors inline-flex items-center gap-1 cursor-pointer"
          title="Abrir Manual de Usuario en pantalla"
        >
          <span className="material-symbols-outlined text-sm text-gold-accent">help</span>
          <span>Manual</span>
        </button>
      ) : variant === 'admin-nav' ? (
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center gap-2 px-3 py-2 rounded text-sm font-semibold bg-gold-accent hover:bg-gold-accent/90 text-white transition-colors whitespace-nowrap shadow-sm cursor-pointer"
          title="Abrir Manual del Monitor en pantalla"
        >
          <span className="material-symbols-outlined text-base">menu_book</span>
          <span>{labelText}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={openModal}
          className={
            isMonitor
              ? 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-gold-accent hover:bg-gold-accent/90 text-white font-semibold text-xs shadow-sm transition-colors cursor-pointer'
              : 'hover:text-gold-accent transition-colors inline-flex items-center gap-1 cursor-pointer'
          }
        >
          <span className={`material-symbols-outlined ${isMonitor ? 'text-sm' : 'text-xs'}`}>
            {isMonitor ? 'menu_book' : 'help'}
          </span>
          <span>{labelText}</span>
        </button>
      )}

      <dialog
        ref={dialogRef}
        className={`w-[calc(100%-2rem)] ${
          isMonitor ? 'max-w-4xl' : 'max-w-3xl'
        } rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-0 text-left text-light-on-surface m-auto shadow-2xl backdrop:bg-black/60`}
      >
        <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-light-primary text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-gold-accent text-xl">
                {isMonitor ? 'admin_panel_settings' : 'menu_book'}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-headline text-headline-sm uppercase tracking-tight">
                  {modalTitle}
                </h2>
                {isMonitor && (
                  <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-accent text-white font-semibold">
                    Uso interno
                  </span>
                )}
              </div>
              {isMonitor && (
                <p className="text-xs text-white/75 mt-0.5">
                  Guía rápida para gestionar categorías, artículos, buzón de consultas y WhatsApp
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label={`Cerrar ${labelText.toLowerCase()}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div
          ref={bodyRef}
          className="px-4 sm:px-6 py-5 max-h-[70vh] overflow-y-auto bg-light-surface-container-low text-light-on-surface"
        >
          {loading ? (
            <div className="py-12 text-center space-y-2">
              <span className="material-symbols-outlined text-3xl text-gold-accent animate-pulse">
                menu_book
              </span>
              <p className="font-mono text-xs text-light-outline">
                Cargando {labelText.toLowerCase()}...
              </p>
            </div>
          ) : (
            <ManualRenderer
              markdown={markdown}
              isMonitor={isMonitor}
              onJumpToSection={jumpToSection}
            />
          )}
        </div>

        <footer className="px-6 py-3.5 border-t border-light-outline-variant bg-white flex items-center justify-between gap-4">
          <span className="text-xs text-light-outline hidden sm:inline">
            Usa el índice superior para saltar directamente a cualquier apartado.
          </span>
          <button
            type="button"
            onClick={closeModal}
            className="ml-auto inline-flex items-center justify-center gap-2 px-5 py-2 rounded-sm bg-light-primary text-white hover:bg-light-primary-container font-label text-label-md transition-colors cursor-pointer"
          >
            <span>Cerrar manual</span>
          </button>
        </footer>
      </dialog>
    </>
  );
}
