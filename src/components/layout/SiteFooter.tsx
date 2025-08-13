const SiteFooter = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t bg-background">
      <div className="container py-10 grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-semibold">Give & Request Go</p>
          <p className="text-sm text-muted-foreground mt-2">
            A community exchange for donating and requesting items.
          </p>
        </div>
        <nav className="grid gap-2" aria-label="Footer">
          <a href="/" className="hover:underline">Home</a>
          <a href="/donate" className="hover:underline">Donate</a>
          <a href="/request" className="hover:underline">Request</a>
          <a href="/listings" className="hover:underline">Listings</a>
          <a href="/profile" className="hover:underline">Profile</a>
        </nav>
        <div className="text-sm text-muted-foreground md:text-right">
          © {year} Give & Request Go. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
