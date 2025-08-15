import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, MapPin, User, Phone, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import textbooks1 from "@/assets/textbooks-1.jpg";
import textbooks2 from "@/assets/textbooks-2.jpg";
import textbooks3 from "@/assets/textbooks-3.jpg";
import calculator1 from "@/assets/calculator-1.jpg";
import calculator2 from "@/assets/calculator-2.jpg";
import calculator3 from "@/assets/calculator-3.jpg";
import deskLamp1 from "@/assets/desk-lamp-1.jpg";
import deskLamp2 from "@/assets/desk-lamp-2.jpg";
import deskLamp3 from "@/assets/desk-lamp-3.jpg";
import notebooks1 from "@/assets/notebooks-1.jpg";
import notebooks2 from "@/assets/notebooks-2.jpg";
import notebooks3 from "@/assets/notebooks-3.jpg";
import studyChair1 from "@/assets/study-chair-1.jpg";
import studyChair2 from "@/assets/study-chair-2.jpg";
import studyChair3 from "@/assets/study-chair-3.jpg";
import laptop1 from "@/assets/laptop-1.jpg";
import laptop2 from "@/assets/laptop-2.jpg";
import laptop3 from "@/assets/laptop-3.jpg";

const sample = [
  { 
    id: "1",
    title: "University Textbooks Bundle", 
    desc: "Science and Math textbooks, excellent condition. Perfect for first and second year students. Includes Calculus, Physics, and Chemistry textbooks.", 
    location: "Campus Library", 
    photos: [textbooks1, textbooks2, textbooks3],
    poster: {
      name: "Sarah Chen",
      email: "sarah.chen@university.edu",
      phone: "+1 (555) 123-4567"
    }
  },
  { 
    id: "2",
    title: "Scientific Calculator", 
    desc: "TI-84 Plus, perfect for engineering students. Barely used, includes original manual and protective case.", 
    location: "Engineering Building", 
    photos: [calculator1, calculator2, calculator3],
    poster: {
      name: "Mike Rodriguez",
      email: "m.rodriguez@university.edu", 
      phone: "+1 (555) 234-5678"
    }
  },
  { 
    id: "3",
    title: "Adjustable Study Desk Lamp", 
    desc: "LED with multiple brightness settings. Great for late night study sessions. Energy efficient and eye-friendly.", 
    location: "Student Dorms", 
    photos: [deskLamp1, deskLamp2, deskLamp3],
    poster: {
      name: "Emma Johnson",
      email: "emma.j@university.edu",
      phone: "+1 (555) 345-6789"
    }
  },
  { 
    id: "4",
    title: "Study Notebooks Collection", 
    desc: "Various notebooks and study journals. Some barely used, perfect for note-taking and organizing study materials.", 
    location: "Study Hall", 
    photos: [notebooks1, notebooks2, notebooks3],
    poster: {
      name: "David Kim",
      email: "d.kim@university.edu",
      phone: "+1 (555) 456-7890"
    }
  },
  { 
    id: "5",
    title: "Ergonomic Study Chair", 
    desc: "Comfortable for long study sessions. Adjustable height and back support. Perfect for dorm room or study space.", 
    location: "Library District", 
    photos: [studyChair1, studyChair2, studyChair3],
    poster: {
      name: "Lisa Wang",
      email: "lisa.wang@university.edu",
      phone: "+1 (555) 567-8901"
    }
  },
  { 
    id: "6",
    title: "Student Laptop", 
    desc: "Great for research and assignments. Reliable performance for everyday academic tasks. Includes charger and laptop bag.", 
    location: "Computer Lab", 
    photos: [laptop1, laptop2, laptop3],
    poster: {
      name: "Alex Thompson",
      email: "alex.t@university.edu",
      phone: "+1 (555) 678-9012"
    }
  },
];

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItemDetails();
  }, [id]);

  const fetchItemDetails = async () => {
    try {
      console.log('🔍 Fetching details for ID:', id, 'Type:', typeof id);
      
      // First fetch from the secure public donations function
      const { data: publicData, error: publicError } = await supabase
        .rpc('get_public_donations');

      if (publicError) throw publicError;
      
      console.log('📦 Available donations:', publicData?.map(d => ({id: d.id, title: d.title, type: typeof d.id})));

      // Convert id to number for comparison since donation IDs are integers
      const numericId = parseInt(id || '0');
      console.log('🔢 Converting ID to number:', numericId);

      // Find the specific donation by ID
      const donation = publicData?.find(d => d.id === numericId);
      console.log('🎯 Looking for donation with numeric ID:', numericId, 'Found:', donation?.title || 'Not found');
      
      if (donation) {
        console.log('✅ Found database donation:', donation.title);
        // Process the database donation...
      } else {
        console.log('🔍 No database donation found, checking sample items...');
        // Only check sample items if no database donation found
        const sampleItem = sample.find(item => item.id === id);
        if (sampleItem) {
          console.log('✅ Found sample item:', sampleItem.title);
          setItem(sampleItem);
          setLoading(false);
          return;
        }
        
        console.log('❌ No donation found for ID:', id);
        setItem(null);
        setLoading(false);
        return;
      }

      // Try to get contact info if user owns this donation
      let contactInfo = { email: '', phone: '', contact: '' };
      let isOwner = false;
      
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user && donation.user_id === user.id) {
          isOwner = true;
          // User owns this donation, get contact info from secure table
          const { data: contactData, error: contactError } = await supabase
            .from('donations')
            .select('email, phone, contact')
            .eq('id', donation.id)
            .eq('user_id', user.id)
            .maybeSingle();
          
          if (!contactError && contactData) {
            contactInfo = contactData;
          }
        }
      } catch (contactError) {
        console.log('No contact access for this donation');
      }

      setItem({
        id: donation.id.toString(),
        title: donation.title,
        desc: donation.description || '',
        location: donation.location || '',
        photos: donation.photos || [],
        poster: {
          name: isOwner ? 'Your donation' : 'Posted by user',
          email: contactInfo.email || (isOwner ? 'No email provided' : 'Contact through platform'),
          phone: contactInfo.phone || (isOwner ? 'No phone provided' : 'Contact through platform')
        }
      });
    } catch (error) {
      console.error('Error fetching item:', error);
      setItem(null);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) {
    return (
      <main className="container py-12">
        <div className="text-center">
          <p className="text-muted-foreground">Loading item details...</p>
        </div>
      </main>
    );
  }

  if (!item) {
    return (
      <main className="container py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Item not found</h1>
          <Button onClick={() => navigate("/listings")} className="mt-4">
            Back to Listings
          </Button>
        </div>
      </main>
    );
  }

  return (
    <>
      <Seo
        title={`${item.title} – Give & Request Go`}
        description={item.desc}
        canonicalPath={`/listing/${id}`}
      />
      <main className="container py-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/listings")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Listings
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Photo Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg border">
              <img 
                src={item.photos[0]} 
                alt={`${item.title} main photo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {item.photos.slice(1).map((photo, index) => (
                <div key={index} className="aspect-square overflow-hidden rounded border">
                  <img 
                    src={photo} 
                    alt={`${item.title} photo ${index + 2}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Item Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">{item.title}</h1>
              <div className="flex items-center mt-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{item.location}</span>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>

            {/* Poster Information */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <User className="w-5 h-5 mr-2" />
                Posted by
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-medium">{item.poster.name}</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Mail className="w-4 h-4 mr-2" />
                  <a href={`mailto:${item.poster.email}`} className="hover:text-primary">
                    {item.poster.email}
                  </a>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Phone className="w-4 h-4 mr-2" />
                  <a href={`tel:${item.poster.phone}`} className="hover:text-primary">
                    {item.poster.phone}
                  </a>
                </div>
              </div>
            </Card>

            <div className="flex gap-3">
              <Button 
                size="lg" 
                className="flex-1"
                onClick={() => {
                  const subject = `Request for: ${item.title}`;
                  const body = `Hi ${item.poster.name},\n\nI'm interested in requesting "${item.title}" that you posted on Give & Request Go.\n\nCould we arrange a time for me to pick it up?\n\nThank you!`;
                  const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(item.poster.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                  window.open(gmailUrl, '_blank');
                }}
              >
                Request Item
              </Button>
              <Button variant="outline" size="lg">
                Message Poster
              </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ListingDetail;