'use client';

import React from 'react';

interface ManualSection {
  id: string;
  title: string;
  lines: string[];
}

function slugifySection(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Renderiza negrita (**texto**), cursiva (*texto*) y código en línea (`texto`)
 * usando nodos React seguros sin HTML crudo.
 */
function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-light-primary">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-light-surface-container text-light-primary font-mono text-[0.82em] border border-light-outline-variant/40"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic text-light-on-surface-variant">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function renderLines(lines: string[]): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed || trimmed === '---') {
      i++;
      continue;
    }

    // Cita / Aviso destacado (> ...)
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      nodes.push(
        <div
          key={`quote-${i}`}
          className="my-3 rounded-md bg-amber-50/80 border border-amber-200/80 border-l-4 border-l-gold-accent px-4 py-3 text-xs sm:text-sm text-light-on-surface flex items-start gap-2.5"
        >
          <span className="material-symbols-outlined text-gold-accent text-lg shrink-0 mt-0.5">
            info
          </span>
          <div className="space-y-1 leading-relaxed">
            {quoteLines.map((ql, qIdx) => (
              <p key={qIdx}>{renderInline(ql)}</p>
            ))}
          </div>
        </div>
      );
      continue;
    }

    // Subtítulo ###
    if (trimmed.startsWith('### ')) {
      nodes.push(
        <h4
          key={`h3-${i}`}
          className="font-display text-sm font-bold uppercase tracking-wide text-light-primary mt-4 mb-2"
        >
          {renderInline(trimmed.slice(4))}
        </h4>
      );
      i++;
      continue;
    }

    // Lista numerada o con viñetas (con soporte de sublistas)
    if (/^(\d+\.|\*|-)\s+/.test(trimmed)) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const items: { text: string; subitems: string[] }[] = [];

      while (i < lines.length) {
        const cur = lines[i];
        const curTrimmed = cur.trim();
        const isTopItem = isOrdered
          ? /^\d+\.\s+/.test(curTrimmed) && !cur.startsWith('  ')
          : /^(\*|-)\s+/.test(curTrimmed) && !cur.startsWith('  ');
        const isSubItem = /^\s{2,}(\*|-|\d+\.)\s+/.test(cur);

        if (isTopItem) {
          items.push({
            text: curTrimmed.replace(/^(\d+\.|\*|-)\s+/, ''),
            subitems: [],
          });
          i++;
        } else if (isSubItem && items.length > 0) {
          items[items.length - 1].subitems.push(
            curTrimmed.replace(/^(\d+\.|\*|-)\s+/, '')
          );
          i++;
        } else {
          break;
        }
      }

      const ListTag = isOrdered ? 'ol' : 'ul';
      nodes.push(
        <ListTag
          key={`list-${i}`}
          className={`my-2.5 space-y-2 text-sm text-light-on-surface ${
            isOrdered ? 'list-decimal pl-5 marker:font-semibold marker:text-gold-accent' : 'pl-1'
          }`}
        >
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              <div className={isOrdered ? '' : 'flex items-start gap-2'}>
                {!isOrdered && (
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold-accent shrink-0" />
                )}
                <div className="flex-1">
                  <span>{renderInline(item.text)}</span>
                  {item.subitems.length > 0 && (
                    <ul className="mt-1.5 space-y-1.5 pl-1">
                      {item.subitems.map((sub, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 text-[13px] text-light-on-surface-variant">
                          <span className="mt-2 w-1 h-1 rounded-full bg-light-outline shrink-0" />
                          <span>{renderInline(sub)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ListTag>
      );
      continue;
    }

    // Párrafo normal
    nodes.push(
      <p key={`p-${i}`} className="text-sm leading-relaxed text-light-on-surface my-2">
        {renderInline(trimmed)}
      </p>
    );
    i++;
  }

  return nodes;
}

export function parseManualMarkdown(markdown: string): {
  title: string;
  introLines: string[];
  sections: ManualSection[];
} {
  const rawLines = markdown.replace(/\r\n/g, '\n').split('\n');
  let title = '';
  const introLines: string[] = [];
  const sections: ManualSection[] = [];
  let current: ManualSection | null = null;

  for (const line of rawLines) {
    const trimmed = line.trim();
    if (!title && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim();
      continue;
    }
    if (trimmed.startsWith('## ')) {
      if (current) sections.push(current);
      const secTitle = trimmed.slice(3).trim();
      current = {
        id: slugifySection(secTitle) || `sec-${sections.length + 1}`,
        title: secTitle,
        lines: [],
      };
      continue;
    }
    if (current) {
      current.lines.push(line);
    } else if (trimmed !== '---') {
      introLines.push(line);
    }
  }

  if (current) sections.push(current);
  return { title, introLines, sections };
}

export function ManualRenderer({
  markdown,
  isMonitor = false,
  onJumpToSection,
}: {
  markdown: string;
  isMonitor?: boolean;
  onJumpToSection?: (id: string) => void;
}) {
  const { title, introLines, sections } = React.useMemo(
    () => parseManualMarkdown(markdown),
    [markdown]
  );

  const sectionIcons = [
    'login',
    'dashboard',
    'category',
    'article',
    'inbox',
    'settings',
    'help_center',
  ];

  return (
    <div className="space-y-5 text-left">
      {/* Portada / Introducción */}
      {(title || introLines.some((l) => l.trim())) && (
        <div className="rounded-lg bg-white border border-light-outline-variant/60 p-5 shadow-sm">
          {title && (
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-8 h-8 rounded-md bg-light-primary text-gold-accent flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">
                  {isMonitor ? 'admin_panel_settings' : 'menu_book'}
                </span>
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-light-primary uppercase tracking-tight">
                {title}
              </h3>
            </div>
          )}
          <div className="text-sm text-light-outline">{renderLines(introLines)}</div>

          {/* Índice rápido de píldoras */}
          {sections.length > 1 && onJumpToSection && (
            <div className="mt-4 pt-3.5 border-t border-light-outline-variant/40">
              <p className="text-[11px] font-mono uppercase tracking-wider text-light-outline mb-2">
                Ir directamente a:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {sections.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => onJumpToSection(sec.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-light-surface-container hover:bg-light-primary hover:text-white text-light-primary border border-light-outline-variant/50 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px] text-gold-accent">
                      {isMonitor ? sectionIcons[idx] || 'bookmark' : 'bookmark'}
                    </span>
                    <span>{sec.title.replace(/`/g, '')}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tarjetas por sección */}
      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <section
            key={sec.id}
            id={`manual-sec-${sec.id}`}
            className="rounded-lg bg-white border border-light-outline-variant/60 p-5 shadow-sm scroll-mt-4"
          >
            <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-light-outline-variant/40">
              <span className="w-7 h-7 rounded bg-gold-accent/15 text-gold-accent flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-base">
                  {isMonitor ? sectionIcons[idx] || 'article' : 'bookmark'}
                </span>
              </span>
              <h3 className="font-display text-base sm:text-lg font-bold text-light-primary uppercase tracking-tight">
                {renderInline(sec.title)}
              </h3>
            </div>
            <div>{renderLines(sec.lines)}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
