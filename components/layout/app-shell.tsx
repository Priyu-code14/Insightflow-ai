"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { BarChart3, Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function AppShell({ children, actions }: { children: ReactNode; actions?: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-dvh">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:bg-surface focus:p-3">Skip to content</a>
      <aside className={cn("hidden shrink-0 border-r border-border bg-surface transition-[width] duration-200 md:block", collapsed ? "w-18" : "w-64")}>
        <p className="flex h-16 items-center justify-center border-b border-border font-semibold"><span className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-control bg-linear-to-br from-primary to-primary-2 text-primary-foreground"><BarChart3 className="size-5" aria-hidden="true" /></span>{!collapsed && "InsightFlow AI"}</span></p>
        <NavLinks collapsed={collapsed} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center gap-2 border-b border-border bg-surface px-4">
          <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
            <Dialog.Trigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation"><Menu className="size-5" aria-hidden="true" /></Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/50" />
              <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 w-64 border-r border-border bg-surface">
                <div className="flex h-16 items-center justify-between border-b border-border px-4">
                  <Dialog.Title className="font-semibold">InsightFlow AI</Dialog.Title>
                  <Dialog.Close asChild>
                    <Button variant="ghost" size="icon" aria-label="Close navigation"><X className="size-5" aria-hidden="true" /></Button>
                  </Dialog.Close>
                </div>
                <NavLinks onNavigate={() => setDrawerOpen(false)} />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <Button variant="ghost" size="icon" className="hidden md:inline-flex" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <PanelLeftOpen className="size-5" aria-hidden="true" /> : <PanelLeftClose className="size-5" aria-hidden="true" />}
          </Button>
          <div className="ml-auto flex min-w-0 items-center gap-2">{actions}<ThemeToggle /></div>
        </header>
        <main id="content" className="mx-auto w-full max-w-6xl flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
