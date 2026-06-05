const fs = require('fs');

const categories = ['Cleaning', 'Repairs', 'Plumbing', 'Moving', 'Gardening', 'IT & Tech', 'Cooking', 'Care', 'Design', 'Auto'];

const baseTasks = [
  { t: 'House Complete Deep Clean', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Kitchen Deep Clean', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Bathroom Deep Clean', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Sofa & Upholstery Cleaning', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Carpet Washing', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Post-Construction Cleanup', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Window Washing', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Pool Cleaning', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Fix Leaky Faucet', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Unclog Bathroom Drain', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Toilet Repair', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Install Water Heater', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Pipe Leak Repair', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Sink Installation', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Washing Machine Plumbing', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Shower Head Replacement', c: 'Plumbing', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Wall Painting', c: 'Repairs', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'AC Servicing', c: 'Repairs', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'TV Mounting', c: 'Repairs', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Assemble IKEA Furniture', c: 'Repairs', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Door Handle Replacement', c: 'Repairs', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Ceiling Fan Installation', c: 'Repairs', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Switchboard Repair', c: 'Repairs', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Window Blind Installation', c: 'Repairs', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Laptop Repair', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'PC Assembly', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Virus Removal', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Wi-Fi Setup', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Data Recovery', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Smartphone Screen Repair', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Printer Setup', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Smart Home Configuration', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'House Shifting', c: 'Moving', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Single Furniture Move', c: 'Moving', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Office Relocation', c: 'Moving', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Appliance Delivery', c: 'Moving', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Packing Services', c: 'Moving', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Unpacking Services', c: 'Moving', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Junk Removal', c: 'Moving', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Piano Moving', c: 'Moving', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Lawn Mowing', c: 'Gardening', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Weed Removal', c: 'Gardening', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Tree Trimming', c: 'Gardening', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Planting Flowers', c: 'Gardening', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Garden Landscaping', c: 'Gardening', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Patio Cleaning', c: 'Gardening', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Sprinkler Repair', c: 'Gardening', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Fertilization', c: 'Gardening', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Home Cooking (Daily)', c: 'Cooking', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Party Catering', c: 'Cooking', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Baking Services', c: 'Cooking', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Meal Prep for Week', c: 'Cooking', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Dietary Specific Cooking', c: 'Cooking', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Babysitting', c: 'Care', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Elderly Care', c: 'Care', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Pet Sitting', c: 'Care', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Dog Walking', c: 'Care', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Special Needs Care', c: 'Care', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Website Design', c: 'Design', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Logo Design', c: 'Design', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Interior Design Consult', c: 'Design', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Video Editing', c: 'Design', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Flyer/Poster Design', c: 'Design', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Car Washing', c: 'Auto', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Car Detailing', c: 'Auto', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Oil Change Service', c: 'Auto', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Tire Replacement', c: 'Auto', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Battery Jumpstart', c: 'Auto', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Scratch Repair', c: 'Auto', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Headlight Restoration', c: 'Auto', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Snow Plowing', c: 'Gardening', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' },
  { t: 'Gutter Cleaning', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop' },
  { t: 'Roof Repair', c: 'Repairs', i: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' },
  { t: 'Deck Staining', c: 'Repairs', i: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { t: 'Fence Installation', c: 'Repairs', i: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop' },
  { t: 'Flooring Installation', c: 'Repairs', i: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop' },
  { t: 'Pest Control', c: 'Cleaning', i: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { t: 'Locksmith Service', c: 'Repairs', i: 'https://images.unsplash.com/photo-1635398188151-54b383416c14?q=80&w=600&auto=format&fit=crop' },
  { t: 'Security Camera Setup', c: 'IT & Tech', i: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=600&auto=format&fit=crop' }
];

const mockHelpers = [
  { name: 'Sarah Johnson', photo: 'https://i.pravatar.cc/160?img=47', rating: 4.9, experience: '6 years', availability: 'Available today', whyChoose: 'Professional in this field.' },
  { name: 'James Carter', photo: 'https://i.pravatar.cc/160?img=12', rating: 4.7, experience: '4 years', availability: 'Available this week', whyChoose: 'Professional in this field.' },
  { name: 'Mila Davis', photo: 'https://i.pravatar.cc/160?img=33', rating: 4.8, experience: '5 years', availability: 'Available weekends', whyChoose: 'Professional in this field.' },
  { name: 'Aisha Khan', photo: 'https://i.pravatar.cc/160?img=5', rating: 4.9, experience: '7 years', availability: 'Available tomorrow', whyChoose: 'Professional in this field.' },
  { name: 'Daniel Lee', photo: 'https://i.pravatar.cc/160?img=20', rating: 4.6, experience: '3 years', availability: 'Available Saturday', whyChoose: 'Professional in this field.' },
  { name: 'Priya Nair', photo: 'https://i.pravatar.cc/160?img=52', rating: 4.5, experience: '4 years', availability: 'Available evenings', whyChoose: 'Professional in this field.' },
  { name: 'Carlos Gomez', photo: 'https://i.pravatar.cc/160?img=60', rating: 4.9, experience: '10 years', availability: 'Available Sunday', whyChoose: 'Professional in this field.' },
  { name: 'Chloe Chen', photo: 'https://i.pravatar.cc/160?img=16', rating: 4.8, experience: '5 years', availability: 'Available mornings', whyChoose: 'Professional in this field.' }
];

const generateHelpers = () => {
  const num = Math.floor(Math.random() * 3) + 2;
  const shuffled = [...mockHelpers].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, num);
};

const tasks = baseTasks.map((t, idx) => ({
  id: 't' + (idx + 1),
  authorId: 'system',
  title: t.t,
  category: t.c,
  location: 'Available in your area',
  time: 'Flexible timing',
  rating: (Math.random() * 0.5 + 4.5),
  price: Math.floor(Math.random() * 100) + 40,
  description: 'Professional ' + t.t.toLowerCase() + ' services provided by top-rated helpers in your neighborhood.',
  image: t.i,
  helpers: generateHelpers()
}));

const updatedData = "export const TASK_CATEGORIES = " + JSON.stringify(categories, null, 2) + ";\\n\\nexport const TASKS = " + JSON.stringify(tasks, null, 2) + ";\\n\\nexport const NEARBY_HELPERS = [\\n  {\\n    id: \\\"n1\\\",\\n    name: \\\"Alex Thomas\\\",\\n    skill: \\\"Plumbing & Pipe Repair\\\",\\n    distance: \\\"0.8 km\\\",\\n    location: \\\"Downtown · 10 mins away\\\",\\n  },\\n  {\\n    id: \\\"n2\\\",\\n    name: \\\"Maria Lopez\\\",\\n    skill: \\\"Home Cleaning\\\",\\n    distance: \\\"1.2 km\\\",\\n    location: \\\"SoHo · 15 mins away\\\",\\n  },\\n  {\\n    id: \\\"n3\\\",\\n    name: \\\"Ravi Kumar\\\",\\n    skill: \\\"Moving & Furniture\\\",\\n    distance: \\\"2.5 km\\\",\\n    location: \\\"Brooklyn Heights · 25 mins away\\\",\\n  },\\n  {\\n    id: \\\"n4\\\",\\n    name: \\\"Emily Chen\\\",\\n    skill: \\\"Gardening & Lawn Care\\\",\\n    distance: \\\"3.1 km\\\",\\n    location: \\\"Queens · 30 mins away\\\",\\n  },\\n];\\n";

fs.writeFileSync('src/dashboard/data/tasks.js', updatedData);
console.log('Successfully generated tasks');
