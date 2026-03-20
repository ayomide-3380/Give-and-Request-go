import { Seo } from "@/components/Seo";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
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

const categories = [
  "All",
  "Books",
  "Books & Stationery", 
  "Calculators",
  "Lab Equipment",
  "Lecture Notes",
  "Reference Materials",
  "Study Materials",
  "Writing Tools"
];

const sample = [
  { 
    id: "1",
    title: "University Textbooks Bundle", 
    desc: "Science and Math textbooks, excellent condition", 
    location: "Campus Library", 
    category: "Books",
    photos: [textbooks1, textbooks2, textbooks3] 
  },
  { 
    id: "2",
    title: "Scientific Calculator", 
    desc: "TI-84 Plus, perfect for engineering students", 
    location: "Engineering Building", 
    category: "Calculators",
    photos: [calculator1, calculator2, calculator3] 
  },
  { 
    id: "3",
    title: "Adjustable Study Desk Lamp", 
    desc: "LED with multiple brightness settings", 
    location: "Student Dorms", 
    category: "Study Materials",
    photos: [deskLamp1, deskLamp2, deskLamp3] 
  },
  { 
    id: "4",
    title: "Study Notebooks Collection", 
    desc: "Various notebooks and study journals", 
    location: "Study Hall", 
    category: "Books & Stationery",
    photos: [notebooks1, notebooks2, notebooks3] 
  },
  { 
    id: "5",
    title: "Ergonomic Study Chair", 
    desc: "Comfortable for long study sessions", 
    location: "Library District", 
    category: "Study Materials",
    photos: [studyChair1, studyChair2, studyChair3] 
  },
  { 
    id: "6",
    title: "Student Laptop", 
    desc: "Great for research and assignments", 
    location: "Computer Lab", 
    category: "Lab Equipment",
    photos: [laptop1, laptop2, laptop3] 
  },
];

const Listings = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDonations = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:8000/donations");
        if (res.ok) {
          const data = await res.json();
          setDonations(data);
        } else {
          const textError = await res.text();
          console.error("Failed to fetch donations. Server returned:", textError);
        }
      } catch (error) {
        console.error("Failed to fetch donations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  const handleItemClick = (itemId: string) => {
    navigate(`/listing/${itemId}`);
  };

  // Combine sample data with real donations
  const allItems = [
    ...sample,
    ...donations.map(donation => ({
      id: donation.id.toString(),
      title: donation.title,
      desc: donation.description || '',
      location: donation.location || '',
      category: donation.category,
      photos: donation.photos || []
    }))
  ];

  const filteredItems = allItems.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Seo
        title="Item Listings – Give & Request Go"
        description="Browse community listings to give and request items for free."
        canonicalPath="/listings"
      />
      <main>
        <section className="container py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Categories Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <h2 className="text-xl font-semibold mb-4">Categories</h2>
              <nav className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              <div className="mb-6">
                <h1 className="text-3xl font-bold">Item Listings</h1>
                <p className="mt-2 text-muted-foreground max-w-2xl">Explore recent items available near you.</p>
                
                {/* Search Bar */}
                <div className="mt-6 relative max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Loading items...</p>
                </div>
              ) : (
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredItems.map((item, i) => (
                    <article 
                      key={i} 
                      onClick={() => handleItemClick(item.id)}
                      className="rounded-lg border bg-card overflow-hidden shadow-elevate interactive-scale cursor-pointer hover:shadow-lg transition-shadow"
                    >
                      {item.photos && item.photos.length > 0 ? (
                        <div className="grid grid-cols-3 gap-1 mb-4">
                          {item.photos.slice(0, 3).map((photo, photoIndex) => (
                            <img 
                              key={photoIndex}
                              src={photo} 
                              alt={`${item.title} photo ${photoIndex + 1}`}
                              className="w-full h-20 object-cover rounded"
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="h-20 bg-muted rounded mb-4 flex items-center justify-center">
                          <p className="text-muted-foreground text-sm">No image</p>
                        </div>
                      )}
                      <div className="p-5 pt-0">
                        <h2 className="font-medium">{item.title}</h2>
                        <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                        <p className="text-xs text-muted-foreground mt-3">{item.location}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {filteredItems.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No items found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Listings;
