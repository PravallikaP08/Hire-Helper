export const TASK_CATEGORIES = [
  "Plumbing",
  "Cleaning",
  "Moving",
  "Gardening",
  "Repairs",
];

const DUMMY_TASKS = [
  {
    id: "t1",
    title: "Fix Leaky Faucet",
    category: "Plumbing",
    location: "Downtown, New York",
    time: "Today · 12:30 PM",
    rating: 4.8,
    price: 65,
    description:
      "Kitchen faucet is dripping nonstop. Need help replacing washer and checking pipes.",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "Sarah Johnson",
      photo: "https://i.pravatar.cc/160?img=47",
      experience: "6 years",
      rating: 4.9,
      availability: "Available today",
      whyChoose:
        "Licensed plumber specialising in quick diagnostics and clean, no-mess repairs.",
    },
  },
  {
    id: "t2",
    title: "Help Moving Furniture",
    category: "Moving",
    location: "Brooklyn, New York",
    time: "Dec 16, 2024 · 2:00 PM",
    rating: 4.6,
    price: 120,
    description:
      "Need assistance moving heavy furniture to a second-floor walkup. Two large items.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "James Carter",
      photo: "https://i.pravatar.cc/160?img=12",
      experience: "4 years",
      rating: 4.7,
      availability: "Available this week",
      whyChoose:
        "Reliable mover with a focus on careful handling of fragile furniture and appliances.",
    },
  },
  {
    id: "t3",
    title: "Garden Cleanup",
    category: "Gardening",
    location: "Queens, New York",
    time: "Dec 17, 2024 · 10:00 AM",
    rating: 4.7,
    price: 85,
    description:
      "Looking for help cleaning up the backyard before winter. Leaves, trimming, and debris.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "Mila Davis",
      photo: "https://i.pravatar.cc/160?img=33",
      experience: "5 years",
      rating: 4.8,
      availability: "Available weekends",
      whyChoose:
        "Garden specialist who creates low‑maintenance outdoor spaces and tidy seasonal cleanups.",
    },
  },
  {
    id: "t4",
    title: "Deep Clean Apartment",
    category: "Cleaning",
    location: "Manhattan, New York",
    time: "Tomorrow · 9:00 AM",
    rating: 4.9,
    price: 150,
    description:
      "2BHK deep cleaning: floors, kitchen, bathroom, dusting, and windows. Supplies available.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "Aisha Khan",
      photo: "https://i.pravatar.cc/160?img=5",
      experience: "7 years",
      rating: 4.9,
      availability: "Available tomorrow",
      whyChoose:
        "Hotel‑grade cleaning professional with a detailed checklist for every room.",
    },
  },
  {
    id: "t5",
    title: "Wall Shelf Installation",
    category: "Repairs",
    location: "Jersey City, NJ",
    time: "Sat · 4:00 PM",
    rating: 4.5,
    price: 55,
    description:
      "Install two wall shelves into drywall. Need proper anchors and leveling.",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "Daniel Lee",
      photo: "https://i.pravatar.cc/160?img=20",
      experience: "3 years",
      rating: 4.6,
      availability: "Available Saturday",
      whyChoose:
        "Experienced handyman with laser level and anchors suitable for different wall types.",
    },
  },
  {
    id: "t6",
    title: "Unclog Bathroom Drain",
    category: "Plumbing",
    location: "Hoboken, NJ",
    time: "Today · 6:30 PM",
    rating: 4.4,
    price: 50,
    description:
      "Drain is slow and backing up. Need a quick inspection and unclogging service.",
    image: "https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "Priya Nair",
      photo: "https://i.pravatar.cc/160?img=52",
      experience: "4 years",
      rating: 4.5,
      availability: "Available evenings",
      whyChoose:
        "Specialises in stubborn bathroom and kitchen clogs with eco‑friendly solutions.",
    },
  },
  {
    id: "t7",
    title: "Paint Living Room Walls",
    category: "Repairs",
    location: "Staten Island, NY",
    time: "Sun · 8:00 AM",
    rating: 4.9,
    price: 80,
    description:
      "Need a professional painter for a 12x15 living room. Paint is provided, just bring masking and rollers.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "Carlos Gomez",
      photo: "https://i.pravatar.cc/160?img=60",
      experience: "10 years",
      rating: 4.9,
      availability: "Available Sunday",
      whyChoose:
        "Fast, precise application with flawless edging and cleanup.",
    },
  },
  {
    id: "t8",
    title: "Post-Party House Cleanup",
    category: "Cleaning",
    location: "SoHo, Manhattan",
    time: "Mon · 7:00 AM",
    rating: 4.8,
    price: 180,
    description:
      "Complete cleanup after a weekend event. Removing trash, vacuuming, mopping, and surface wiping.",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop",
    helper: {
      name: "Chloe Chen",
      photo: "https://i.pravatar.cc/160?img=16",
      experience: "5 years",
      rating: 4.8,
      availability: "Available mornings",
      whyChoose:
        "High-energy cleaner efficient at managing messy spaces quickly.",
    },
  }
];

const savedTasks = localStorage.getItem("hh_tasks");
export const TASKS = savedTasks ? JSON.parse(savedTasks) : DUMMY_TASKS;

export const NEARBY_HELPERS = [
  {
    id: "n1",
    name: "Alex Thomas",
    skill: "Plumbing & Pipe Repair",
    distance: "0.8 km",
    location: "Downtown · 10 mins away",
  },
  {
    id: "n2",
    name: "Maria Lopez",
    skill: "Home Cleaning",
    distance: "1.2 km",
    location: "SoHo · 15 mins away",
  },
  {
    id: "n3",
    name: "Ravi Kumar",
    skill: "Moving & Furniture",
    distance: "2.5 km",
    location: "Brooklyn Heights · 25 mins away",
  },
  {
    id: "n4",
    name: "Emily Chen",
    skill: "Gardening & Lawn Care",
    distance: "3.1 km",
    location: "Queens · 30 mins away",
  },
];


