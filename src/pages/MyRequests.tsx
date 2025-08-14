import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";

const MyRequests = () => {
  // Mock data - replace with actual data from Supabase
  const requests = [];

  return (
    <>
      <Seo
        title="My Requests – Give & Request Go"
        description="View and manage your requested items."
        canonicalPath="/my-requests"
      />
      <main className="container py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/profile">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">My Requests</h1>
        </div>

        {requests.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="pt-6">
              <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">No requests yet</h2>
              <p className="text-muted-foreground mb-6">
                Browse available items and make your first request to get started.
              </p>
              <Link to="/listings">
                <Button size="lg">
                  Browse Items
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {requests.map((request) => (
              <Card key={request.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{request.item_title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{request.note}</p>
                  <div className="flex justify-between items-center">
                    <span className={`text-sm px-2 py-1 rounded ${
                      request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      request.status === 'approved' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {request.status}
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

export default MyRequests;