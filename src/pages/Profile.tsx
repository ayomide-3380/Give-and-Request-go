import { Seo } from "@/components/Seo";

const Profile = () => {
  return (
    <>
      <Seo
        title="Your Profile – Give & Request Go"
        description="Manage your listings, requests, and profile information."
        canonicalPath="/profile"
      />
      <main>
        <section className="container py-12">
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Sign in coming soon. Here you’ll manage donations, requests, and settings.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["My donations", "My requests", "Saved items"].map((c) => (
              <div key={c} className="rounded-lg border p-5 bg-card shadow-elevate">
                <p className="font-medium">{c}</p>
                <p className="text-sm text-muted-foreground mt-1">Section preview</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Profile;
