import { Seo } from "@/components/Seo";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Loader2, Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Profile = () => {
  const { user, updateUser } = useAuth();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    matricNumber: "",
    faculty: "",
    department: "",
    phone: "",
    bio: "",
    profilePicture: ""
  });
  
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || "",
        email: user.email || "",
        matricNumber: user.matricNumber || "",
        faculty: user.faculty || "",
        department: user.department || "",
        phone: user.phone || "",
        bio: user.bio || "",
        profilePicture: user.profilePicture || ""
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePicture: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("http://localhost:8000/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to update profile");
      } else {
        updateUser(data.user);
        toast.success("Profile updated successfully");
      }
    } catch (error) {
      toast.error("Cannot connect to server");
    } finally {
      setSaving(false);
    }
  };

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
            Manage donations, requests, and your account settings.
          </p>

          <div className="mt-8 space-y-8">
            <div className="rounded-lg border p-6 bg-card shadow-elevate">
              <div className="flex flex-col items-center mb-6">
                <div className="relative group">
                  <Avatar className="h-24 w-24 border-2 border-primary/20">
                    <AvatarImage src={formData.profilePicture} className="object-cover" />
                    <AvatarFallback className="text-2xl font-bold bg-primary/5 text-primary">
                      {formData.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <label 
                    htmlFor="picture-upload"
                    className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                  >
                    <Camera className="h-6 w-6" />
                  </label>
                  <input 
                    id="picture-upload" 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFileChange}
                  />
                </div>
                <h2 className="text-xl font-semibold mt-4">My Profile</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Full Name</label>
                  <input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input name="email" value={formData.email} onChange={handleChange} disabled className="w-full mt-1 px-3 py-2 border rounded-md bg-muted/50" placeholder="Enter your email" />
                </div>
                <div>
                  <label className="text-sm font-medium">Matric Number</label>
                  <input name="matricNumber" value={formData.matricNumber} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your matric number" />
                </div>
                <div>
                  <label className="text-sm font-medium">Faculty</label>
                  <input name="faculty" value={formData.faculty} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your faculty" />
                </div>
                <div>
                  <label className="text-sm font-medium">Department</label>
                  <input name="department" value={formData.department} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your department" />
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <input name="phone" value={formData.phone} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-md" placeholder="Enter your phone number" />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium">Bio</label>
                <textarea name="bio" value={formData.bio} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-md" rows={3} placeholder="Tell us about yourself"></textarea>
              </div>
              <button onClick={handleSave} disabled={saving} className="mt-4 flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50">
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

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
