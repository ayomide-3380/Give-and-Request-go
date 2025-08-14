import { useState, useEffect } from "react";
import { Seo } from "@/components/Seo";
import RequestForm from "@/components/forms/RequestForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calendar, MapPin, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface RequestItem {
  id: string;
  note: string | null;
  status: string;
  created_at: string;
  listing_id: string;
  requester_id: string;
  listings: {
    title: string;
    description: string | null;
    category_id: string;
    location: string | null;
    images: string[] | null;
  } | null;
  profiles: {
    full_name: string | null;
  } | null;
}

const Request = () => {
  const { toast } = useToast();
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('requests')
        .select(`
          id,
          note,
          status,
          created_at,
          listing_id,
          requester_id
        `)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Transform the data to match our interface
      const transformedData: RequestItem[] = (data || []).map(item => ({
        ...item,
        listings: null,
        profiles: null
      }));
      
      setRequests(transformedData);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch requests",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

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
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Request Form */}
          <div>
            <RequestForm />
          </div>

          {/* Request List */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>Current Requests</span>
                  <Badge variant="secondary">{requests.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground">
                    Loading requests...
                  </div>
                ) : requests.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No pending requests at the moment
                  </div>
                ) : (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {requests.map((request) => (
                      <div key={request.id} className="border rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-lg">
                            {request.listings?.title || 'Item Request'}
                          </h3>
                          <Badge 
                            variant={request.status === 'pending' ? 'default' : 'secondary'}
                          >
                            {request.status}
                          </Badge>
                        </div>
                        
                        {request.note && (
                          <p className="text-muted-foreground text-sm">
                            "{request.note}"
                          </p>
                        )}

                        {request.listings?.description && (
                          <p className="text-sm">
                            {request.listings.description}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          {request.profiles?.full_name && (
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {request.profiles.full_name}
                            </div>
                          )}
                          
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(request.created_at).toLocaleDateString()}
                          </div>
                          
                          {request.listings?.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {request.listings.location}
                            </div>
                          )}
                        </div>

                        {request.listings?.images && request.listings.images.length > 0 && (
                          <img 
                            src={request.listings.images[0]} 
                            alt={request.listings.title}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                        )}

                        <Button variant="outline" size="sm" className="w-full">
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
};

export default Request;