import { useState, useEffect } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Package, Trash2, Calendar, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

interface Donation {
  id: number;
  title: string;
  description: string;
  category: string;
  condition: string;
  location: string;
  photos: string[];
  created_at: string;
  is_available: boolean;
}

const MyDonations = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDonations();
    }
  }, [user]);

  const fetchDonations = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/donations");
      if (res.ok) {
        const allDonations = await res.json();
        // Filter by current user's email since our mock backend doesn't have a user-specific items endpoint
        const userDonations = allDonations.filter((d: any) => d.userEmail === user.email);
        setDonations(userDonations);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch your donations",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteDonation = async (donationId: number) => {
    try {
      const res = await fetch(`http://localhost:8000/donations/${donationId}`, {
        method: "DELETE"
      });

      if (!res.ok) {
        throw new Error("Failed to delete donation on server");
      }

      setDonations(donations.filter(d => d.id !== donationId));
      toast({
        title: "Success",
        description: "Donation removed successfully."
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete donation",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <main className="container py-12">
        <div className="text-center">Loading your donations...</div>
      </main>
    );
  }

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
                {donation.photos && donation.photos.length > 0 ? (
                  <img 
                    src={donation.photos[0]} 
                    alt={donation.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-muted flex items-center justify-center">
                    <Package className="h-16 w-16 text-muted-foreground" />
                  </div>
                )}
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{donation.title}</h3>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Donation</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{donation.title}"? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={() => deleteDonation(donation.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{donation.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {donation.id ? new Date(donation.id).toLocaleDateString() : 'Recently Added'}
                    </div>
                    {donation.location && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {donation.location}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-2">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {donation.category}
                      </span>
                      <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                        {donation.condition}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      donation.is_available 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {donation.is_available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>

                  <Button 
                    onClick={() => navigate(`/listing/${donation.id}`)}
                    variant="outline" 
                    className="w-full"
                  >
                    View Details
                  </Button>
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