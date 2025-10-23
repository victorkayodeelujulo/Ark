import React, { useState } from 'react';
import * as Icons from './IconComponents';
import { ARKAENIA_LOGO, PLAYLISTS } from '../constants';
import { Playlist } from '../types';

type Page = 'home' | 'search' | 'wishlist' | 'chat' | 'playlist' | 'category' | 'checkout' | 'profile';

interface SidebarProps {
  page: string;
  onNavigate: (page: Page) => void;
  onNavigateToPlaylist: (playlist: Playlist) => void;
}

const NavLink: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, isCollapsed, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-4 py-2 text-sm font-bold transition-colors w-full text-left rounded-md ${isCollapsed ? 'px-2 justify-center' : 'px-4'} ${
      isActive
        ? 'text-arkaenia-text bg-arkaenia-card'
        : 'text-arkaenia-subtext hover:text-arkaenia-text'
    }`}
    title={isCollapsed ? label : ''}
  >
    {icon}
    {!isCollapsed && <span>{label}</span>}
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ page, onNavigate, onNavigateToPlaylist }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`bg-arkaenia-bg p-2 flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'w-24' : 'w-72'}`}>
      {/* Logo and Main Nav */}
      <div className="bg-arkaenia-surface rounded-lg p-2 mb-2">
        <div className={`flex items-center mb-4 px-2 pt-2 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
            {!isCollapsed ? (
                <>
                    <div className="flex items-center gap-2">
                        <img src={ARKAENIA_LOGO} alt="Arkaenia Logo" className="w-8 h-8 rounded-full" />
                        <h1 className="text-xl font-bold text-arkaenia-accent">Arkaenia</h1>
                    </div>
                    <button
                        onClick={() => setIsCollapsed(true)}
                        className="p-1 rounded-md text-arkaenia-subtext hover:text-arkaenia-text hover:bg-arkaenia-card transition-colors"
                        title="Collapse"
                    >
                        <Icons.ChevronLeftIcon className="w-6 h-6" />
                    </button>
                </>
            ) : (
                <button
                    onClick={() => setIsCollapsed(false)}
                    className="p-1 rounded-md text-arkaenia-subtext hover:text-arkaenia-text hover:bg-arkaenia-card transition-colors"
                    title="Expand"
                >
                    <img src={ARKAENIA_LOGO} alt="Arkaenia Logo" className="w-8 h-8 rounded-full" />
                </button>
            )}
        </div>
        <NavLink
          icon={<Icons.HomeIcon className="w-6 h-6" />}
          label="Home"
          isActive={page === 'home'}
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('home')}
        />
        <NavLink
          icon={<Icons.SearchIcon className="w-6 h-6" />}
          label="Search"
          isActive={page === 'search'}
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('search')}
        />
        <NavLink
          icon={<Icons.ChatIcon className="w-6 h-6" />}
          label="Style Sessions"
          isActive={page === 'chat'}
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('chat')}
        />
      </div>

      {/* User Library */}
      <div className="bg-arkaenia-surface rounded-lg flex-1 flex flex-col overflow-hidden">
        <div className={`flex items-center p-2 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
            <button 
                onClick={() => onNavigate('wishlist')}
                className="flex items-center gap-4 text-arkaenia-subtext hover:text-arkaenia-text transition-colors p-2"
                title="Your Bookmarks"
            >
                <Icons.BookmarkIcon className="w-6 h-6" />
                {!isCollapsed && <span className="font-bold">Your Bookmarks</span>}
            </button>
            {!isCollapsed && (
                <button className="text-arkaenia-subtext hover:text-arkaenia-text transition-colors p-2" title="Create Playlist">
                    <Icons.PlusIcon className="w-6 h-6" />
                </button>
            )}
        </div>
        
        {!isCollapsed && (
            <>
            <div className="px-4 pb-2">
                <div className="flex gap-2">
                    <button className="px-3 py-1 text-sm bg-arkaenia-card rounded-full text-arkaenia-text">Styles</button>
                    <button className="px-3 py-1 text-sm bg-arkaenia-card rounded-full text-arkaenia-text">Brands</button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto px-2 pb-2">
              {PLAYLISTS.map(playlist => (
                <button 
                  key={playlist.id} 
                  onClick={() => onNavigateToPlaylist(playlist)}
                  className="flex items-center gap-3 p-2 rounded-md hover:bg-arkaenia-card w-full text-left"
                >
                  <img src={playlist.coverUrl} alt={playlist.title} className="w-12 h-12 rounded-md" />
                  <div>
                    <p className="font-semibold text-arkaenia-text text-sm">{playlist.title}</p>
                    <p className="text-xs text-arkaenia-subtext">Style Playlist</p>
                  </div>
                </button>
              ))}
            </div>
            </>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;