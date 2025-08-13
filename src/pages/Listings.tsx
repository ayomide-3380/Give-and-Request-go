import { Seo } from "@/components/Seo";

const sample = [
  { title: "Gently used microwave", desc: "Works perfectly, minor scratches", location: "Downtown" },
  { title: "Kids bicycle 20\"", desc: "Great for ages 6-8", location: "East Side" },
  { title: "Office chair", desc: "Ergonomic, black", location: "West End" },
  { title: "Books bundle", desc: "Mixed fiction", location: "North" },
  { title: "Winter jackets", desc: "Sizes S-L", location: "South" },
  { title: "LED desk lamp", desc: "Adjustable brightness", location: "Central" },
];

const Listings = () => {
  return (
    <>
      <Seo
        title="Item Listings – Give & Request Go"
        description="Browse community listings to give and request items for free."
        canonicalPath="/listings"
      />
      <main>
        <section className="container py-12">
          <h1 className="text-3xl font-bold">Item Listings</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">Explore recent items available near you.</p>

          <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {sample.map((item, i) => (
              <article key={i} className="rounded-lg border bg-card p-5 shadow-elevate interactive-scale">
                <h2 className="font-medium">{item.title}</h2>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                <p className="text-xs text-muted-foreground mt-3">{item.location}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Listings;
