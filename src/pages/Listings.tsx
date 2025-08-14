import { Seo } from "@/components/Seo";
import { useNavigate } from "react-router-dom";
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
    desc: "Science and Math textbooks, excellent condition", 
    location: "Campus Library", 
    photos: [textbooks1, textbooks2, textbooks3] 
  },
  { 
    id: "2",
    title: "Scientific Calculator", 
    desc: "TI-84 Plus, perfect for engineering students", 
    location: "Engineering Building", 
    photos: [calculator1, calculator2, calculator3] 
  },
  { 
    id: "3",
    title: "Adjustable Study Desk Lamp", 
    desc: "LED with multiple brightness settings", 
    location: "Student Dorms", 
    photos: [deskLamp1, deskLamp2, deskLamp3] 
  },
  { 
    id: "4",
    title: "Study Notebooks Collection", 
    desc: "Various notebooks and study journals", 
    location: "Study Hall", 
    photos: [notebooks1, notebooks2, notebooks3] 
  },
  { 
    id: "5",
    title: "Ergonomic Study Chair", 
    desc: "Comfortable for long study sessions", 
    location: "Library District", 
    photos: [studyChair1, studyChair2, studyChair3] 
  },
  { 
    id: "6",
    title: "Student Laptop", 
    desc: "Great for research and assignments", 
    location: "Computer Lab", 
    photos: [laptop1, laptop2, laptop3] 
  },
];

const Listings = () => {
  const navigate = useNavigate();

  const handleItemClick = (itemId: string) => {
    navigate(`/listing/${itemId}`);
  };

  return (
    <>
      <Seo
        title="Item Listings – Give & Request Go"
        description="Browse community listings to give and request items for free."
        canonicalPath="/listings"
      />
      <main>
        <section className="container py-12">
          <h1 className="text-3xl font-bold">Item Listings</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">Explore recent items available near you.</p>

          <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {sample.map((item, i) => (
              <article 
                key={i} 
                onClick={() => handleItemClick(item.id)}
                className="rounded-lg border bg-card overflow-hidden shadow-elevate interactive-scale cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="grid grid-cols-3 gap-1 mb-4">
                  {item.photos.map((photo, photoIndex) => (
                    <img 
                      key={photoIndex}
                      src={photo} 
                      alt={`${item.title} photo ${photoIndex + 1}`}
                      className="w-full h-20 object-cover rounded"
                    />
                  ))}
                </div>
                <div className="p-5 pt-0">
                  <h2 className="font-medium">{item.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  <p className="text-xs text-muted-foreground mt-3">{item.location}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Listings;
