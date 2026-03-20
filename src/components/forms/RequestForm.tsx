import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const categories = [
  "Books",
  "Books & Stationery", 
  "Calculators",
  "Lab Equipment",
  "Lecture Notes",
  "Reference Materials",
  "Study Materials",
  "Writing Tools"
];

const RequestForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [urgency, setUrgency] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Error",
        description: "Please sign in to create a request",
        variant: "destructive"
      });
      return;
    }

    setSubmitting(true);

    try {
      const requestData = {
        title,
        description,
        category,
        urgency,
        userEmail: user.email,
        requester_name: user.fullName,
      };

      const res = await fetch("http://localhost:8000/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
      });

      if (!res.ok) {
        throw new Error("Failed to submit request");
      }

      toast({
        title: "Request Posted",
        description: "Your request has been shared with the community.",
      });

      // Clear form
      setTitle("");
      setDescription("");
      setCategory("");
      setUrgency("");
      
      // Redirect to the new request detail page if we have an ID
      const data = await res.json();
      if (data.request?.id) {
        navigate(`/request-detail/${data.request.id}`);
      } else {
        navigate('/request');
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create request",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="pt-6">
          <Alert>
            <AlertDescription>
              Please <a href="/auth" className="underline">sign in</a> to create a request.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Request an Item</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">What do you need? *</Label>
            <Input
              id="title"
              placeholder="e.g., Winter coat size M, Laptop for school"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Explain why you need this item and any specific requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={category} onValueChange={setCategory} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="urgency">Urgency</Label>
              <Select value={urgency} onValueChange={setUrgency}>
                <SelectTrigger>
                  <SelectValue placeholder="How urgent is this?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - I can wait</SelectItem>
                  <SelectItem value="medium">Medium - Within a few weeks</SelectItem>
                  <SelectItem value="high">High - Need it soon</SelectItem>
                  <SelectItem value="urgent">Urgent - Need it ASAP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Alert>
            <AlertDescription>
              Your request will be visible to all users. Please be respectful and provide enough detail 
              so others can help you effectively.
            </AlertDescription>
          </Alert>

          <Button type="submit" className="w-full" disabled={submitting || !title || !category}>
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {submitting ? "Posting..." : "Post Request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default RequestForm;