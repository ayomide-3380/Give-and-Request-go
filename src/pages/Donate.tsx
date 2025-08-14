import { Seo } from "@/components/Seo";
import DonateForm from "@/components/forms/DonateForm";

const Donate = () => {
  return (
    <>
      <Seo
        title="Donate Items – Give & Request Go"
        description="Quickly donate clothes, furniture, electronics and more to help your community."
        canonicalPath="/donate"
      />
      <main className="container py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Donate Items</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            List what you'd like to give away. Add photos, pick a category, and publish your donation.
          </p>
        </div>
        
        <DonateForm />
      </main>
    </>
  );
};

export default Donate;