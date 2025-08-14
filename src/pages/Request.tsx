import { Seo } from "@/components/Seo";
import RequestForm from "@/components/forms/RequestForm";

const Request = () => {
  return (
    <>
      <Seo
        title="Request Items – Give & Request Go"
        description="Need something? Post a request and neighbors can help you get it."
        canonicalPath="/request"
      />
      <main className="container py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Request Items</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Share what you're looking for and why. Keep it simple and friendly.
          </p>
        </div>
        
        <RequestForm />
      </main>
    </>
  );
};

export default Request;