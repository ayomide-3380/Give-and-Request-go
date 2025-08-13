import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";

const Donate = () => {
  return (
    <>
      <Seo
        title="Donate Items – Give & Request Go"
        description="Quickly donate clothes, furniture, electronics and more to help your community."
        canonicalPath="/donate"
      />
      <main>
        <section className="container py-12">
          <h1 className="text-3xl font-bold">Donate Items</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            List what you’d like to give away. Add photos, pick a category, and publish your donation.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Clothing", "Furniture", "Electronics", "Books", "Toys", "Appliances"].map((c) => (
              <div key={c} className="rounded-lg border p-5 bg-card shadow-elevate interactive-scale">
                <p className="font-medium">{c}</p>
                <p className="text-sm text-muted-foreground mt-1">Popular items people donate</p>
              </div>
            ))}
          </div>

          <Button className="mt-8" variant="hero">Start a donation</Button>
        </section>
      </main>
    </>
  );
};

export default Donate;
