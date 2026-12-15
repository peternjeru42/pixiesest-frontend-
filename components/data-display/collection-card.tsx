'use client';
import * as React from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Download, Eye, FolderInput, Heart, Image as ImageIcon, Mail, MoreHorizontal, Send, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { DeleteCollectionDialog } from '@/components/actions/delete-collection-dialog';
import { CollectionEmailShareDialog, CollectionShareDialog, publicCollectionPath, publicCollectionPreviewPath } from '@/components/actions/share-dialog';
import { listFolders } from '@/lib/api/folders';
import { moveCollectionToFolder } from '@/lib/api/collections';
import { cn } from '@/lib/utils';
import type { Collection, Folder } from '@/lib/types';

const MENU_WIDTH = 190;

export function CollectionCard({
  c,
  onCollectionChange,
  onCollectionDeleted,
  readOnly = false,
  href,
}: {
  c: Collection;
  onCollectionChange?: (collection: Collection) => void;
  onCollectionDeleted?: (collectionId: string) => void;
  readOnly?: boolean;
  href?: string;
}) {
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [shareOpen, setShareOpen] = React.useState(false);
  const [emailShareOpen, setEmailShareOpen] = React.useState(false);
  const [moveOpen, setMoveOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [menuStyle, setMenuStyle] = React.useState<React.CSSProperties>({});
  const cardHref = href ?? (readOnly ? publicCollectionPath(c.slug) : `/collections/${c.id}`);

  function openMenu() {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const width = Math.min(MENU_WIDTH, window.innerWidth - 24);
    const left = Math.min(Math.max(12, rect.right - width), window.innerWidth - width - 12);
    const top = Math.min(rect.bottom + 8, window.innerHeight - 24);

    setMenuStyle({ left, top, width });
    setMenuOpen(true);
  }

  return (
    <article className="group grid aspect-[6/5] grid-rows-[64fr_36fr] overflow-hidden rounded-md border border-line bg-white font-sans transition-[transform,box-shadow,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-line-2 hover:shadow-lift motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative min-h-0 overflow-hidden bg-panel">
        <Link href={cardHref} className="block h-full">
          {c.cover ? (
            <img src={c.cover} alt="" className="h-full w-full object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"/>
          ) : (
            <div className="grid h-full place-items-center bg-panel text-muted">
              <ImageIcon size={28} strokeWidth={1.5}/>
            </div>
          )}
          <span className="absolute bottom-2.5 left-2.5 rounded-md border border-white/20 bg-black/55 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-md">
            {c.date}
          </span>
        </Link>
        {!readOnly && (
          <button
            ref={triggerRef}
            type="button"
            aria-label={`Open actions for ${c.title}`}
            onClick={openMenu}
            className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-md border border-white/20 bg-black/55 text-white backdrop-blur-md transition-[background-color,transform] duration-300 hover:scale-105 hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white/50 motion-reduce:transform-none"
          >
            <MoreHorizontal size={13}/>
          </button>
        )}
      </div>
      <div className="min-h-0 px-3.5 py-3">
        <Link href={cardHref} className="block truncate text-[16px] font-normal leading-tight tracking-[-0.015em] text-ink hover:text-ink-2">{c.title}</Link>
        <div className="mt-2 flex min-w-0 items-center gap-2 text-[9.5px] font-medium uppercase leading-none tracking-[0.09em] text-muted">
          <span>{c.counts.photos} {c.counts.photos === 1 ? 'photo' : 'photos'}</span>
          <span className="text-line-2">•</span>
          <span>{c.counts.videos} {c.counts.videos === 1 ? 'video' : 'videos'}</span>
          <span className="text-line-2">•</span>
          <span className="truncate">{c.folderName ?? 'No folder'}</span>
        </div>
        <div className="mt-2.5 flex gap-4 text-[10.5px] leading-none text-muted">
          <span className="inline-flex items-center gap-1.5" title="Favorites"><Heart size={11}/>{c.counts.favorites}</span>
          <span className="inline-flex items-center gap-1.5" title="Downloads"><Download size={11}/>{c.counts.downloads}</span>
          <span className="inline-flex items-center gap-1.5" title="Views"><Eye size={11}/>{c.counts.views.toLocaleString()}</span>
        </div>
      </div>

      {!readOnly && (
        <>
          <CollectionActionDropdown
            collection={c}
            open={menuOpen}
            style={menuStyle}
            onClose={() => setMenuOpen(false)}
            onShare={() => {
              setMenuOpen(false);
              setShareOpen(true);
            }}
            onEmailShare={() => {
              setMenuOpen(false);
              setEmailShareOpen(true);
            }}
            onMove={() => {
              setMenuOpen(false);
              setMoveOpen(true);
            }}
            onDelete={() => {
              setMenuOpen(false);
              setDeleteOpen(true);
            }}
          />

          <CollectionShareDialog
            open={shareOpen}
            onOpenChange={setShareOpen}
            collection={c}
            onPublished={onCollectionChange}
          />
          <CollectionEmailShareDialog
            open={emailShareOpen}
            onOpenChange={setEmailShareOpen}
            collection={c}
            onPublished={onCollectionChange}
          />
          <MoveToFolderDialog collection={c} open={moveOpen} onOpenChange={setMoveOpen} onMoved={onCollectionChange}/>
          <DeleteCollectionDialog
            collection={c}
            open={deleteOpen}
            onOpenChange={setDeleteOpen}
            onDeleted={onCollectionDeleted}
          />
        </>
      )}
    </article>
  );
}

function CollectionActionDropdown({
  collection,
  open,
  style,
  onClose,
  onShare,
  onEmailShare,
  onMove,
  onDelete,
}: {
  collection: Collection;
  open: boolean;
  style: React.CSSProperties;
  onClose: () => void;
  onShare: () => void;
  onEmailShare: () => void;
  onMove: () => void;
  onDelete: () => void;
}) {
  const [mounted, setMounted] = React.useState(false);
  const [rendered, setRendered] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (open) {
      setRendered(true);
      return;
    }
    if (!rendered) return;
    const timeout = window.setTimeout(() => setRendered(false), 160);
    return () => window.clearTimeout(timeout);
  }, [open, rendered]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!rendered || !mounted) return null;

  const exiting = !open;

  return createPortal(
    <div
      className={cn(
        'fixed inset-0 z-[110]',
        exiting ? 'pointer-events-none animate-out fade-out-0 duration-150' : 'animate-in fade-in-0 duration-200',
      )}
      onMouseDown={onClose}
    >
      <div
        className={cn(
          'fixed max-h-[calc(100dvh-24px)] origin-top-right overflow-y-auto rounded-md border border-line bg-white py-1.5 shadow-lift',
          exiting
            ? 'animate-out fade-out-0 zoom-out-95 slide-out-to-top-1 duration-150'
            : 'animate-in fade-in-0 zoom-in-95 slide-in-from-top-1 duration-200 ease-out',
        )}
        style={style}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <MenuButton icon={<Send size={15} strokeWidth={1.7}/>} onClick={onShare}>Share</MenuButton>
        <MenuButton icon={<Mail size={15} strokeWidth={1.7}/>} onClick={onEmailShare}>Share by email</MenuButton>
        <MenuLink href={publicCollectionPreviewPath(collection.slug)} icon={<Eye size={15} strokeWidth={1.7}/>}>Preview</MenuLink>
        <MenuButton icon={<FolderInput size={15} strokeWidth={1.7}/>} onClick={onMove}>Move to</MenuButton>
        <MenuButton icon={<Trash2 size={15} strokeWidth={1.7}/>} danger onClick={onDelete}>Delete</MenuButton>
      </div>
    </div>,
    document.body,
  );
}

function MenuLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="flex min-h-9 w-full items-center gap-2.5 px-3 text-[13px] text-ink-2 transition-colors hover:bg-panel hover:text-ink">
      <span className="grid h-5 w-5 place-items-center text-ink-2">{icon}</span>
      <span>{children}</span>
    </Link>
  );
}

function MenuButton({
  icon,
  children,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex min-h-9 w-full items-center gap-2.5 px-3 text-left text-[13px] transition-colors hover:bg-panel',
        danger ? 'text-danger' : 'text-ink-2 hover:text-ink',
      )}
    >
      <span className="grid h-5 w-5 place-items-center">{icon}</span>
      <span>{children}</span>
    </button>
  );
}

function MoveToFolderDialog({
  collection,
  open,
  onOpenChange,
  onMoved,
}: {
  collection: Collection;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMoved?: (collection: Collection) => void;
}) {
  const [folderId, setFolderId] = React.useState<string | null>(collection.folderId);
  const [folders, setFolders] = React.useState<Folder[]>([]);
  const [moving, setMoving] = React.useState(false);

  React.useEffect(() => {
    if (open) setFolderId(collection.folderId);
  }, [collection.folderId, open]);

  React.useEffect(() => {
    if (!open) return;
    let mounted = true;
    listFolders().then(items => {
      if (mounted) setFolders(items);
    });
    return () => {
      mounted = false;
    };
  }, [open]);

  const selectedFolder = folders.find(folder => folder.id === folderId);

  async function moveCollection() {
    if (folderId === collection.folderId) {
      onOpenChange(false);
      return;
    }
    setMoving(true);
    try {
      const updated = await moveCollectionToFolder(collection.id, folderId);
      onMoved?.(updated);
      onOpenChange(false);
    } finally {
      setMoving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md" className="rounded-none sm:rounded-md" onClose={() => onOpenChange(false)}>
        <DialogHeader className="px-7 pt-8 pb-3 sm:px-9 sm:pt-9">
          <DialogTitle className="font-sans text-[22px] font-semibold uppercase tracking-[0.14em]">Move to folder</DialogTitle>
          <DialogDescription>Choose where to organize {collection.title}.</DialogDescription>
        </DialogHeader>
        <DialogBody className="gap-2 px-7 pb-3 sm:px-9">
          <button
            type="button"
            onClick={() => setFolderId(null)}
            className={cn(
              'flex min-h-14 items-center justify-between rounded-md border px-4 text-left transition-colors',
              folderId === null ? 'border-ink bg-panel' : 'border-line bg-surface hover:bg-panel',
            )}
          >
            <span>
              <span className="block text-[15px] font-medium">None</span>
              <span className="text-xs text-muted">Do not assign this collection to a folder</span>
            </span>
            <span className={cn('h-4 w-4 rounded-full border', folderId === null ? 'border-ink bg-ink' : 'border-line-2')}/>
          </button>
          {folders.map(folder => (
            <button
              key={folder.id}
              type="button"
              onClick={() => setFolderId(folder.id)}
              className={cn(
                'flex min-h-14 items-center justify-between rounded-md border px-4 text-left transition-colors',
                folderId === folder.id ? 'border-ink bg-panel' : 'border-line bg-surface hover:bg-panel',
              )}
            >
              <span>
                <span className="block text-[15px] font-medium">{folder.name}</span>
                <span className="text-xs text-muted">{folder.collectionsCount} collections</span>
              </span>
              <span className={cn('h-4 w-4 rounded-full border', folderId === folder.id ? 'border-ink bg-ink' : 'border-line-2')}/>
            </button>
          ))}
        </DialogBody>
        <DialogFooter className="items-center justify-between px-7 pb-7 sm:px-9">
          <div className="text-sm text-muted">
            {selectedFolder ? `Selected: ${selectedFolder.name}` : 'Selected: None'}
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="button" variant="default" disabled={moving} onClick={moveCollection}>{moving ? 'Moving...' : 'Move'}</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
