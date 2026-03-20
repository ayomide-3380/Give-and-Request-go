import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Seo } from "@/components/Seo";
import RequestForm from "@/components/forms/RequestForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calendar, MapPin, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface RequestItem {
  id: string | number;
  title: string;
  description?: string;
  category?: string;
  urgency?: string;
  status: string;
  created_at: string;
  userEmail: string;
  requester_name: string;
}

const Request = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await fetch("http://localhost:8000/requests");
      if (res.ok) {
        const data = await res.json();
        setRequests(data);
      }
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
                            {request.title || 'Item Request'}
                          </h3>
                          <Badge 
                            variant={request.status === 'pending' ? 'default' : 'secondary'}
                          >
                            {request.status}
                          </Badge>
                        </div>
                        
                        {request.description && (
                          <p className="text-sm">
                            {request.description}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          {request.requester_name && (
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {request.requester_name}
                            </div>
                          )}
                          
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(request.created_at).toLocaleDateString()}
                          </div>
                        </div>

                        {request.id && (
                          <div className="text-xs text-muted-foreground italic">
                            Request ID: {request.id}
                          </div>
                        )}

                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => navigate(`/request-detail/${request.id}`)}
                        >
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