import Link from "next/link";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex h-full">
      <aside className="flex w-64 shrink-0 flex-col gap-4 overflow-y-auto border-r border-border bg-sidebar p-3">
        <Link href="/" className="px-2 py-1.5 text-sm font-semibold tracking-tight">
          MoneyOS
        </Link>
        <nav className="flex flex-col gap-0.5">
          <Link
            href="/"
            aria-current="page"
            className="rounded-md bg-active px-2 py-1.5 text-sm font-medium"
          >
            Overview
          </Link>
        </nav>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">{children}</main>
    </div>
  );
}
