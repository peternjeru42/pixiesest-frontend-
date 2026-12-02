export default function DashboardLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-bg px-6">
      <div role="status" aria-live="polite" className="flex flex-col items-center text-center">
        <span
          className="h-8 w-8 animate-spin rounded-full border-[3px] border-line border-t-ink"
          aria-hidden="true"
        />
        <p className="mt-4 text-sm font-semibold text-ink">Opening your account...</p>
        <p className="mt-1 text-xs text-muted">Loading your latest galleries and activity.</p>
      </div>
    </main>
  );
}
