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

          <div className="mt-8 space-y-8">
            {/* My Profile Section */}
            <div className="rounded-lg border p-6 bg-card shadow-elevate">
              <h2 className="text-xl font-semibold mb-4">My Profile</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Full Name</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your email" />
                </div>
                <div>
                  <label className="text-sm font-medium">Matric Number</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your matric number" />
                </div>
                <div>
                  <label className="text-sm font-medium">Faculty</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your faculty" />
                </div>
                <div>
                  <label className="text-sm font-medium">Department</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your department" />
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your phone number" />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium">Bio</label>
                <textarea className="w-full mt-1 px-3 py-2 border rounded-md" rows={3} placeholder="Tell us about yourself"></textarea>
              </div>
              <button className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                Save Changes
              </button>
            </div>

            {/* Activity Sections */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div 
                onClick={() => window.location.href = '/my-donations'} 
                className="rounded-lg border p-5 bg-card shadow-elevate cursor-pointer hover:shadow-lg transition-shadow"
              >
                <p className="font-medium">My donations</p>
                <p className="text-sm text-muted-foreground mt-1">View your contributed items</p>
              </div>
              <div 
                onClick={() => window.location.href = '/my-requests'} 
                className="rounded-lg border p-5 bg-card shadow-elevate cursor-pointer hover:shadow-lg transition-shadow"
              >
                <p className="font-medium">My requests</p>
                <p className="text-sm text-muted-foreground mt-1">View your requested items</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Profile;
