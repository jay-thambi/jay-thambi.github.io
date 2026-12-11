import { HeadContent, Link, Outlet, createRootRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  return (
    <>
      <HeadContent />
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

function NotFound() {
  return (
    <div className="page-shell py-24 text-center">
      <h1 className="headline text-7xl">404</h1>
      <p className="mt-4 text-muted-foreground">This page doesn't exist.</p>
      <Link to="/" className="link-quiet mt-6 inline-block">Go home</Link>
    </div>
  );
}