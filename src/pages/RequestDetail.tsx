import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Calendar, MapPin, User, Tag, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface RequestItem {
  id: string | number;
  title?: string;
  item_title?: string;
  note?: string;
  description?: string;
  status: string;
  created_at: string;
  location?: string;
  category?: string;
  userEmail?: string;
  requester_name?: string;
}

const RequestDetail = () => {
  const { id } = useParams();
  const [request, setRequest] = useState<RequestItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequestDetails = async () => {
      try {
        const res = await fetch(`http://localhost:8000/requests/${id}`);
        if (res.ok) {
          const data = await res.json();
          setRequest(data);
        }
      } catch (error) {
        console.error("Failed to fetch request details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRequestDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-12 text-center">
        <p className="text-muted-foreground">Loading request details...</p>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Request Not Found</h1>
        <Link to="/request">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Requests
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <Seo
        title={`${request.title || request.item_title || 'Request'} Details – Give & Request Go`}
        description="View full details of this item request."
        canonicalPath={`/request-detail/${id}`}
      />
      <main className="container py-12">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Link to={window.history.state?.idx > 0 ? -1 : "/request"} onClick={(e) => {
              if (window.history.state?.idx > 0) {
                e.preventDefault();
                window.history.back();
              }
            }}>
              <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">Request Details</h1>
          </div>

          <Card className="overflow-hidden">
            <CardHeader className="bg-primary/5 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <Badge className="mb-2">
                    {request.status.toUpperCase()}
                  </Badge>
                  <CardTitle className="text-2xl">
                    {request.title || request.item_title || 'Item Request'}
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <section className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  Description & Note
                </h2>
                <div className="bg-muted/30 rounded-lg p-6 border italic text-muted-foreground">
                  "{request.note || request.description || 'No additional details provided.'}"
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section className="space-y-4">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Tag className="h-5 w-5 text-primary" />
                    General Info
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Calendar className="h-5 w-5" />
                      <span>Posted on {new Date(request.created_at).toLocaleDateString()}</span>
                    </div>
                    {request.category && (
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Tag className="h-5 w-5" />
                        <span>Category: {request.category}</span>
                      </div>
                    )}
                    {request.location && (
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <MapPin className="h-5 w-5" />
                        <span>Location: {request.location}</span>
                      </div>
                    )}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Requester
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <User className="h-5 w-5" />
                      <span>{request.requester_name || "Community Member"}</span>
                    </div>
                    {request.userEmail && (
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Info className="h-5 w-5" />
                        <span className="truncate">{request.userEmail}</span>
                      </div>
                    )}
                  </div>
                </section>
              </div>

              <Separator />

              <div className="flex justify-center pt-4">
                <p className="text-sm text-muted-foreground text-center max-w-md">
                  If you can help with this request, please contact the requester directly via their provided contact information.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
};

export default RequestDetail;
