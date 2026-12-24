import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { KEY_MOVES } from './data/tab-key-moves.data';
import type { TabItem } from './interfaces/tab-item.interface';

interface TabsProps {
  /** Accessible name of the tab list, such as "Seções do perfil". */
  label: string;
  tabs: TabItem[];
  defaultTabId?: string;
  surface?: Surface;
  className?: string;
}

/**
 * WAI-ARIA tabs: arrows, Home and End move between tabs; only the active tab is tabbable. The
 * content of a tab mounts when it is first opened and stays mounted, so forms keep their input.
 */
export const Tabs = ({ label, tabs, defaultTabId, surface = 'light', className }: TabsProps) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId ?? tabs[0]?.id);
  const [openedTabIds, setOpenedTabIds] = useState([activeTabId]);
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const baseId = useId();
  const isDark = surface === 'dark';

  const openTab = (tabId: string) => {
    setActiveTabId(tabId);
    setOpenedTabIds((current) => (current.includes(tabId) ? current : [...current, tabId]));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const move = KEY_MOVES[event.key];
    if (!move) return;

    event.preventDefault();
    const nextTab = tabs[move(index, tabs.length)];
    if (!nextTab) return;

    openTab(nextTab.id);
    tabRefs.current.get(nextTab.id)?.focus();
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className={cn(
          'flex gap-1 overflow-x-auto',
          isDark
            ? 'shadow-[inset_0_-1px_0_var(--color-stage-raised)]'
            : 'shadow-[inset_0_-1px_0_var(--color-line)]',
        )}
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTabId;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                if (element) tabRefs.current.set(tab.id, element);
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => openTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                'shrink-0 border-b-2 px-4 py-3 font-semibold whitespace-nowrap transition-colors',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ember',
                isActive && (isDark ? 'border-ember text-bone' : 'border-ember-deep text-ink'),
                !isActive &&
                  (isDark
                    ? 'border-transparent text-chrome hover:text-bone'
                    : 'border-transparent text-smoke hover:text-ink'),
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={tab.id !== activeTabId}
          tabIndex={0}
          className="pt-6 focus-visible:outline-2 focus-visible:outline-ember"
        >
          {openedTabIds.includes(tab.id) && tab.content}
        </div>
      ))}
    </div>
  );
};
