import { useState, useEffect } from "react";
import { Seo } from "@/components/Seo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { User, Package, MessageSquare, Trash2, Shield, Users } from "lucide-react";

const AdminPanel = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      // For this mock backend, signup/login returns all users in its message but we'll simulate fetching them
      // We'll need to add a GET /admin/data endpoint or just fetch everything we have routes for
      const [donationsRes, requestsRes] = await Promise.all([
        fetch("http://localhost:8000/donations"),
        fetch("http://localhost:8000/requests")
      ]);

      if (donationsRes.ok) setDonations(await donationsRes.ok ? await donationsRes.json() : []);
      if (requestsRes.ok) setRequests(await requestsRes.ok ? await requestsRes.json() : []);
      
      // Since we don't have a GET /users endpoint, we'll assume the admin is managing content for now
      // or we can add GET /admin/users to the backend. Let's add it.
      const usersRes = await fetch("http://localhost:8000/admin/users");
      if (usersRes.ok) setUsers(await usersRes.json());
      
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteUser = async (email: string) => {
    if (confirm(`Are you sure you want to delete user ${email} and ALL their content?`)) {
      try {
        const res = await fetch(`http://localhost:8000/admin/users/${email}`, { method: "DELETE" });
        if (res.ok) {
          toast({ title: "Success", description: "User deleted successfully." });
          fetchData();
        }
      } catch (error) {
        toast({ title: "Error", description: "Failed to delete user", variant: "destructive" });
      }
    }
  };

  const deleteDonation = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/admin/donations/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast({ title: "Success", description: "Donation removed." });
        fetchData();
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete donation", variant: "destructive" });
    }
  };

  const deleteRequest = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/admin/requests/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast({ title: "Success", description: "Request removed." });
        fetchData();
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete request", variant: "destructive" });
    }
  };

  return (
    <>
      <Seo title="Admin System Control – Give & Request Go" description="Global administrative control panel." canonicalPath="/admin" />
      <main className="container py-12">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">System Control Panel</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg"><Users className="h-6 w-6 text-blue-600" /></div>
              <div><p className="text-sm text-muted-foreground font-medium">Total Users</p><p className="text-2xl font-bold">{users.length}</p></div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg"><Package className="h-6 w-6 text-green-600" /></div>
              <div><p className="text-sm text-muted-foreground font-medium">Donations</p><p className="text-2xl font-bold">{donations.length}</p></div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg"><MessageSquare className="h-6 w-6 text-purple-600" /></div>
              <div><p className="text-sm text-muted-foreground font-medium">Requests</p><p className="text-2xl font-bold">{requests.length}</p></div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="donations" className="space-y-6">
          <TabsList>
            <TabsTrigger value="donations">Donations</TabsTrigger>
            <TabsTrigger value="requests">Requests</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="donations">
            <Card>
              <CardHeader><CardTitle>Manage Donations</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {donations.map((d) => (
                    <div key={d.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div><h4 className="font-semibold">{d.title}</h4><p className="text-sm text-muted-foreground">by {d.userEmail}</p></div>
                      <Button variant="destructive" size="sm" onClick={() => deleteDonation(d.id)}><Trash2 className="h-4 w-4 mr-2" /> Veto</Button>
                    </div>
                  ))}
                  {donations.length === 0 && <p className="text-center py-8 text-muted-foreground">No donations to display.</p>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requests">
            <Card>
              <CardHeader><CardTitle>Manage Requests</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {requests.map((r) => (
                    <div key={r.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div><h4 className="font-semibold">{r.title}</h4><p className="text-sm text-muted-foreground">by {r.userEmail}</p></div>
                      <Button variant="destructive" size="sm" onClick={() => deleteRequest(r.id)}><Trash2 className="h-4 w-4 mr-2" /> Veto</Button>
                    </div>
                  ))}
                  {requests.length === 0 && <p className="text-center py-8 text-muted-foreground">No requests to display.</p>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader><CardTitle>Manage Users</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((u) => (
                    <div key={u.email} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          {u.fullName} {u.role === 'admin' && <Badge variant="secondary">Admin</Badge>}
                        </h4>
                        <p className="text-sm text-muted-foreground">{u.email}</p>
                      </div>
                      {u.role !== 'admin' && (
                        <Button variant="destructive" size="sm" onClick={() => deleteUser(u.email)}>
                          <Trash2 className="h-4 w-4 mr-2" /> Deactivate
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
};

export default AdminPanel;
