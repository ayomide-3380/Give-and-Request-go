import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";

const Request = () => {
  return (
    <>
      <Seo
        title="Request Items – Give & Request Go"
        description="Need something? Post a request and neighbors can help you get it."
        canonicalPath="/request"
      />
      <main>
        <section className="container py-12">
          <h1 className="text-3xl font-bold">Request Items</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Share what you’re looking for and why. Keep it simple and friendly.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Winter coat size M", "Laptop for school", "Baby crib", "Microwave", "Desk chair", "Cookware set"].map((ex) => (
              <div key={ex} className="rounded-lg border p-5 bg-card shadow-elevate interactive-scale">
                <p className="font-medium">{ex}</p>
                <p className="text-sm text-muted-foreground mt-1">Example request</p>
              </div>
            ))}
          </div>

          <Button className="mt-8" variant="hero">Post a request</Button>
        </section>
      </main>
    </>
  );
};

export default Request;
