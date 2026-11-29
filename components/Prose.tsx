import type { ReactNode } from "react";

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`prose max-w-none prose-headings:scroll-mt-20 prose-headings:font-serif prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[var(--text-primary)] prose-h2:mt-10 prose-h2:text-2xl prose-h3:font-sans prose-h3:text-base prose-p:leading-relaxed prose-p:text-[var(--text-body)] prose-li:text-[var(--text-body)] prose-strong:text-[var(--text-primary)] prose-a:font-medium prose-a:text-[var(--accent-gold)] prose-a:no-underline hover:prose-a:underline prose-code:rounded-[3px] prose-code:border prose-code:border-[var(--border-subtle)] prose-code:bg-[var(--bg-panel)] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[13px] prose-code:font-normal prose-code:text-[var(--text-primary)] prose-code:before:content-none prose-code:after:content-none prose-blockquote:border-[var(--accent-gold)] prose-blockquote:text-[var(--text-body)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="not-prose my-5 rounded-md border border-[var(--border-subtle)] border-l-2 border-l-[var(--accent-gold)] bg-[var(--bg-panel)] p-4">
      {title && (
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">
          {title}
        </div>
      )}
      <div className="text-sm leading-relaxed text-[var(--text-body)]">{children}</div>
    </div>
  );
}

export function TableWrap({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-5 overflow-x-auto rounded-md border border-[var(--border-subtle)]">{children}</div>
  );
}

export function DataTable({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <TableWrap>
      <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
        <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3.5 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="font-num divide-y divide-[var(--border-subtle)] bg-[var(--bg-canvas)]">
          {rows.map((r, i) => (
            <tr key={i} className="hover:bg-[var(--bg-panel)]">
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`px-3.5 py-2 ${j === 0 ? "font-medium text-[var(--text-primary)]" : "text-[var(--text-body)]"}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}
