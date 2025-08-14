import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Package } from "lucide-react";
import { Link } from "react-router-dom";

const MyDonations = () => {
  // Mock data - replace with actual data from Supabase
  const donations = [];

  return (
    <>
      <Seo
        title="My Donations – Give & Request Go"
        description="View and manage your donated items."
        canonicalPath="/my-donations"
      />
      <main className="container py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/profile">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">My Donations</h1>
        </div>

        {donations.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="pt-6">
              <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">No donations yet</h2>
              <p className="text-muted-foreground mb-6">
                Please contribute to the society by donating items that can help fellow students.
              </p>
              <Link to="/donate">
                <Button size="lg">
                  Start Donating
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {donations.map((donation) => (
              <Card key={donation.id} className="overflow-hidden">
                <img 
                  src={donation.images[0]} 
                  alt={donation.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{donation.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{donation.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
                      {donation.status}
                    </span>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </>
  );
};

export default MyDonations;