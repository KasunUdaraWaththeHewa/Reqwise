import React from 'react';
import { useApiStore } from '../store/apiStore';

export function StatusBar() {
  const requestCount = useApiStore((state) => state.requests.length);
  const collectionCount = useApiStore((state) => state.collections.length);
  const scheduledCount = useApiStore((state) => state.requests.filter((req) => req.settings?.automation?.enabled).length);

  return (
    <div className="min-h-7 bg-card border-t border-border flex items-center justify-between px-3 py-1 text-[11px] gap-3 flex-wrap text-muted-foreground">
      <div className="flex items-center gap-x-3 gap-y-1 flex-wrap">
        <span>Saved locally</span>
        <span>
          {requestCount} {requestCount === 1 ? 'request' : 'requests'} in {collectionCount} {collectionCount === 1 ? 'collection' : 'collections'}
        </span>
        {scheduledCount > 0 && <span className="text-primary">{scheduledCount} scheduled</span>}
      </div>

      <div className="flex items-center gap-x-3 gap-y-1 flex-wrap">
        <span>⌘/Ctrl+K Search</span>
        <span>⌘/Ctrl+Enter Send</span>
        <span>⌘/Ctrl+S Save</span>
      </div>
    </div>
  );
}
