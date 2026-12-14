import React from 'react';
import type { ScreenId } from '../types/fauna';

interface NavTabsProps {
  activeScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  maxWidthClass?: string;
}

export const NavTabs: React.FC<NavTabsProps> = ({
  activeScreen,
  onSelectScreen,
  maxWidthClass = '',
}) => {
  const tabs: Array<{ id: ScreenId; label: string; icon: string }> = [
    { id: 'sanctuary', label: 'Quests', icon: 'check_circle' },
    { id: 'squad', label: 'Squad & Wars', icon: 'groups' },
    { id: 'memories', label: 'Memories', icon: 'museum' },
  ];

  return (
    <nav
      aria-label="Sanctuary sections"
      className={`p-gutter-xs rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-3 gap-gutter-xs ${maxWidthClass}`}
    >
      {tabs.map((tab) => {
        const isActive = activeScreen === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectScreen(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-md font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
              isActive
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {tab.icon}
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
