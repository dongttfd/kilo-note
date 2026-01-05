import React, { useState } from 'react';

interface AppLayoutProps {
  sidebar: React.ReactNode;
 content: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ sidebar, content }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-background w-screen overflow-hidden">
      {/* Sidebar */}
      {!isSidebarCollapsed && (
        <div className="w-[350px] border-r border-border bg-muted/40 flex flex-col flex-shrink-0 h-full">
          <div className="p-4 border-b border-border flex-shrink-0">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
                  <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
                  <path d="M16 13H8"/>
                  <path d="M16 17H8"/>
                  <path d="M10 9H8"/>
                </svg>
                <h1 className="text-xl font-semibold">Kilo Note</h1>
              </div>
              <button
                onClick={toggleSidebar}
                className="p-1 rounded hover:bg-accent"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18M3 12h18M3 18h18"/>
                </svg>
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto min-w-0 h-full">
            {sidebar}
          </div>
        </div>
      )}
      
      {/* Toggle Sidebar Button - shown when sidebar is collapsed */}
      {isSidebarCollapsed && (
        <div className="flex items-center p-2 border-r border-border bg-muted/40 flex-shrink-0">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded hover:bg-accent"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M3 12h18M3 18h18"/>
            </svg>
          </button>
        </div>
      )}

      {/* Main Content */}
      <div className={`flex-1 overflow-y-auto bg-background transition-all duration-200 ${isSidebarCollapsed ? 'flex-grow w-full' : ''} h-full`}>
        {content}
      </div>
    </div>
  );
};

export default AppLayout;