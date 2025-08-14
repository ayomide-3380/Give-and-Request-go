import hero from "@/assets/hero-give-request.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";

const Index = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Give & Request Go",
    url: typeof window !== "undefined" ? window.location.origin : "https://example.com",
    potentialAction: {
      "@type": "SearchAction",
      target: `${typeof window !== "undefined" ? window.location.origin : "https://example.com"}/listings?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <Seo
        title="Give & Request Go – Community Exchange"
        description="Donate items you no longer need or request what you do. Join the giving circle and help your community."
        canonicalPath="/"
        imageUrl={hero}
        structuredData={structuredData}
      />
      <main>
        <section className="bg-gradient-subtle">
          <div className="container grid md:grid-cols-2 gap-10 items-center py-16">
            <article>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Empower your community with simple giving and requesting
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Share what you can. Ask for what you need. It’s fast, local, and free.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero" className="interactive-scale">
                  <Link to="/donate" aria-label="Donate items">Donate items</Link>
                </Button>
                <Button asChild variant="outline" className="interactive-scale">
                  <Link to="/request" aria-label="Request items">Request items</Link>
                </Button>
                <Button asChild variant="secondary" className="interactive-scale">
                  <Link to="/listings" aria-label="Browse listings">Browse listings</Link>
                </Button>
              </div>
            </article>
            <aside>
              <figure className="rounded-lg overflow-hidden shadow-elevate">
                <img src={hero} alt="Community donating and requesting items – violet to cyan gradient" loading="lazy" className="w-full h-auto" />
              </figure>
            </aside>
          </div>
        </section>

        <section>
          <div className="container py-16">
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
              We believe every student deserves access to quality educational resources without financial barriers. 
              Our platform empowers students to share, request, and access academic materials cost-effectively, 
              building a supportive community where knowledge and resources flow freely to help everyone succeed.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[{title: "Share Resources", desc: "Help fellow students by donating books, supplies, and equipment you no longer need."}, {title:"Access Materials", desc:"Request textbooks, calculators, and study materials at zero cost."}, {title:"Build Community", desc:"Connect with peers and create a supportive academic environment together."}].map((card, i) => (
                <article key={i} className="rounded-lg border bg-card p-6 shadow-elevate interactive-scale">
                  <h3 className="font-medium">{card.title}</h3>
                  <p className="mt-2 text-muted-foreground text-sm">{card.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
