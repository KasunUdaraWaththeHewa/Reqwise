import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

import { Sidebar } from '../components/Sidebar';
import { RequestTabs } from '../components/RequestTabs';
import { RequestEditor } from '../components/RequestEditor';
import { ResponseViewer } from '../components/ResponseViewer';
import { StatusBar } from '../components/StatusBar';
import { SearchModal } from '../components/SearchModal';
import { Button } from '../components/ui/button';
import { useApiStore } from '../store/apiStore';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '../components/ui/resizable';

const Index = () => {
  const activeRequest = useApiStore((state) => state.requests.find((req) => req.id === state.activeTab));
  const collectionName = useApiStore((state) =>
    state.collections.find((collection) => collection.requests.includes(state.activeTab ?? ''))?.name
  );
  const setSearchOpen = useApiStore((state) => state.setSearchOpen);
  const [isDesktop, setIsDesktop] = React.useState(() => window.innerWidth >= 1280);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1280px)');
    const updateLayout = (event: MediaQueryListEvent) => setIsDesktop(event.matches);

    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateLayout);
    return () => mediaQuery.removeEventListener('change', updateLayout);
  }, []);

  return (
    <div className="h-screen bg-background text-foreground flex flex-col overflow-hidden text-[13px]">
      <header className="h-11 shrink-0 flex items-center gap-3 border-b border-border bg-card px-3">
        <div className="flex items-center gap-2 shrink-0">
          <img src="/reqwise-logo.svg" alt="Reqwise" className="h-6 w-6 rounded-md" />
          <span className="text-sm font-semibold hidden sm:inline">Reqwise</span>
        </div>
        <nav aria-label="Current request" className="min-w-0 flex items-center gap-1 text-xs text-muted-foreground">
          {collectionName && <span className="truncate hidden sm:inline">{collectionName}</span>}
          {collectionName && activeRequest && <span className="hidden sm:inline">/</span>}
          {activeRequest && <span className="truncate font-medium text-foreground">{activeRequest.name}</span>}
        </nav>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="ml-auto flex h-8 w-full max-w-64 items-center gap-2 rounded-md border border-border bg-background px-2.5 text-xs text-muted-foreground hover:bg-accent"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="truncate">Search requests</span>
          <kbd className="ml-auto rounded border border-border px-1 font-mono text-[10px]">⌘K</kbd>
        </button>
        <Button asChild variant="ghost" size="icon" className="h-8 w-8 shrink-0" title="Back to home">
          <Link to="/" aria-label="Back to home">
            <Home className="h-4 w-4" />
          </Link>
        </Button>
      </header>

      <div className="flex-1 overflow-hidden">
        <div className="h-full bg-card overflow-hidden">
          <ResizablePanelGroup direction={isDesktop ? 'horizontal' : 'vertical'} className="h-full">
            <ResizablePanel defaultSize={isDesktop ? 22 : 28} minSize={isDesktop ? 16 : 20} maxSize={isDesktop ? 30 : 40}>
              <Sidebar />
            </ResizablePanel>

            <ResizableHandle withHandle />

            <ResizablePanel defaultSize={isDesktop ? 78 : 72} minSize={50}>
              <div className="h-full flex flex-col overflow-hidden bg-background">
                <RequestTabs />

                <ResizablePanelGroup direction={isDesktop ? 'horizontal' : 'vertical'} className="flex-1">
                  <ResizablePanel defaultSize={isDesktop ? 52 : 55} minSize={35}>
                    <div className="h-full flex flex-col overflow-hidden">
                      <RequestEditor />
                    </div>
                  </ResizablePanel>

                  <ResizableHandle withHandle />

                  <ResizablePanel defaultSize={isDesktop ? 48 : 45} minSize={30}>
                    <div className="h-full flex flex-col overflow-hidden">
                      <ResponseViewer />
                    </div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>

      <StatusBar />
      <SearchModal />
    </div>
  );
};

export default Index;
