
const express = require('express');   // imports express framework 
const path = require('path');        // helps in handling file paths
const session = require('express-session');  // middleware for managing user sessions
const cors = require('cors');         // allows cross-origin resource sharing
const helmet = require('helmet');   // sets the http headers to protect app 
const morgan = require('morgan');   // middleware to log htttp request in terminal
const rateLimit = require('express-rate-limit'); // middleware to limit repeated request

const mongoose = require('mongoose');   // imports mongoose to interact with mongoDB
const bodyParser = require('body-parser');  // middleware to parse request bodies like form daata
const bookingRoutes = require('./api/booking');

const app = express();
const PORT = 8080;


mongoose.connect('mongodb://127.0.0.1:27017/wanderwhiskDB', {
  useNewUrlParser: true,   // uses the new connection string parser
  useUnifiedTopology: true, // uses the new unified topology engine 
}).then(() => console.log("MongoDB connected"))   // for connection handling: the connection is successful- logs the message mongoDB connected 
  .catch(err => console.error("MongoDB connection error:", err));
// mongoose.connect() is a function used to connect to MongoDB database using mongoose ODM.
// mongodb:// is the protocol to connect to mongoDB. 127.0.0.1 is the ip address for localhost. 27017- default port on which mongoDB runs.
// wanderwhiskDB is the name of the database you are connecting to.
// next options are passed to avoid warnings and ensure a stable connection.


// Middleware setup
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));  // logs html request to the console
app.use(bodyParser.urlencoded({ extended: true })); // middleware parses incoming reuest bodies with url encoded data

// Set the view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/booking', bookingRoutes);

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: "Too many requests, try again later."
}));

// Session Middleware
app.use(session({          // manages user sessions. sessions allow to store data about a user across multiple request
  secret: 'eventopia_secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Import API routes
const apiRoutes = require('./api/apiRoutes');
app.use('/api', apiRoutes);

// Import centralized error handler
const errorHandler = require('./middlewares/errorHandler');
app.use('/middlewares', errorHandler);

app.use(express.static(path.join(__dirname, 'public')));



// Route Handlers
app.get('/', (req, res) => {
  res.render('welcome', { title: 'Welcome to Wander Whisk' });
});// renders the homepage



app.get('/login', (req, res) => {
  res.render('login');     // renders the login page
});

app.get('/dashboard', (req, res) => {
  if (!req.session.user) {   // dashboard is protected and is only accessed if a user session exists
    return res.redirect('/login');   
  }
  res.render('dashboard', { user: req.session.user });
});


app.get('/register', (req, res) => {
  res.render('register');
});

app.get('/departments', (req, res) => {
  res.render('departments');
});

app.get('/about', (req, res) => {
  const aboutData = {
    logoUrl: '/Wander whisk.png',
    description: 'Whether you\'re planning a luxury escape or a quick city stop, Wander Whisk brings you effortless stays with unmatched elegance.',
    whoWeAre: 'Wander Whisk is a global hotel booking platform made by passionate explorers, tech innovators, and hospitality lovers. We’re here to bring you closer to unforgettable experiences with ease and transparency.',
    offers: [
      { icon: 'fas fa-hotel', title: 'Extensive Hotels', text: 'Thousands of luxury hotels, resorts & unique stays across the globe.' },
      { icon: 'fas fa-tag', title: 'Best Price', text: 'Transparent pricing with zero hidden charges and exclusive deals.' },
      { icon: 'fas fa-lock', title: 'Secure Booking', text: 'Encrypted payments and safe booking environment you can trust.' },
      { icon: 'fas fa-headset', title: '24/7 Support', text: 'Always here to help—before, during, and after your stay.' },
    ],
    whyChooseUs: [
      { icon: 'fas fa-star', title: 'Trusted by Thousands', text: 'Join a growing community of satisfied wanderers around the world.' },
      { icon: 'fas fa-globe', title: 'Worldwide Network', text: 'From cities to islands, access curated hotels in over 150 countries.' },
      { icon: 'fas fa-search', title: 'Smart Search', text: 'Advanced filters & tools that help you find the right stay quickly.' },
      { icon: 'fas fa-heart', title: 'Personal Touch', text: 'Curated recommendations for every kind of traveler and vibe.' },
    ]
  };

  res.render('about', { aboutData });
});


// Define the data to be passed to the template
const menu = {
  categories: [
    { name: 'Appetizers', icon: 'fas fa-cheese', id: 'appetizers', description: 'Begin your evening with elegance' },
    { name: 'Main Course', icon: 'fas fa-utensils', id: 'entrees', description: 'Exquisite entrées crafted with passion' },
    { name: 'Seafood', icon: 'fas fa-fish', id: 'seafood', description: 'Fresh from the ocean to your plate' },
    { name: 'Desserts', icon: 'fas fa-ice-cream', id: 'desserts', description: 'Sweet endings to a perfect evening' }
  ],
  items: {
    appetizers: [
      { name: 'Seared Sea Scallops', price: 18, description: 'Pan-seared scallops, cauliflower purée, crispy pancetta, truffle oil', image: '/scallops.jpg' },
      { name: 'Duck Foie Gras', price: 22, description: 'House-made terrine, brioche toast, fig jam, micro greens', image: '/foie-gras.jpg' }
    ],
    entrees: [
      { name: 'Wagyu Ribeye', price: 65, description: 'A5 Japanese Wagyu, truffle potato purée, roasted seasonal vegetables, red wine reduction', image: '/wagyu.jpg' },
      { name: 'Duck Breast', price: 42, description: 'Pan-seared Muscovy duck, cherry gastrique, wild mushroom risotto, baby vegetables', image: '/duck.jpg' }
    ],
    seafood: [
      { name: 'Maine Lobster', price: 58, description: 'Butter-poached lobster tail, saffron risotto, asparagus, champagne sauce', image: '/lobster.jpg' },
      { name: 'Chilean Sea Bass', price: 48, description: 'Miso-glazed sea bass, forbidden rice, baby bok choy, ginger-lemongrass broth', image: '/seabass.jpg' }
    ],
    desserts: [
      { name: 'Chocolate Soufflé', price: 14, description: 'Valrhona chocolate soufflé, vanilla bean ice cream, chocolate sauce', image: '/chocolate.jpg', note: 'Please allow 20 minutes for preparation' },
      { name: 'Vanilla Crème Brûlée', price: 12, description: 'Madagascar vanilla bean custard, caramelized sugar, fresh berries', image: '/creme-brulee.jpg' }
    ]
  }
};

app.get('/dinner', (req, res) => {
  res.render('dinner', { menu });
});

app.get('/booking', (req, res) => {
  res.render('booking', { menu });
});



app.get('/breakfast', (req, res) => {
  const menuData = {
    menuTitle: 'Breakfast Menu',
    menuSubtitle: 'Start your day with culinary excellence',
    categories: [
      { id: 'continental', icon: 'fa-bread-slice', name: 'Continental' },
      { id: 'eggs', icon: 'fa-egg', name: 'Egg Specialties' },
      { id: 'healthy', icon: 'fa-seedling', name: 'Healthy Options' },
      { id: 'beverages', icon: 'fa-coffee', name: 'Beverages' }
    ],
    continentalItems: [
      { name: 'Artisanal Pancakes', price: 12, description: 'Fluffy buttermilk pancakes served with Vermont maple syrup, fresh berries, and whipped butter', image: '/pancakes.jpg', dietary: 'Vegetarian' },
      { name: 'Brioche French Toast', price: 14, description: 'Hand-sliced brioche, vanilla bean custard, caramelized bananas, and candied pecans', image: '/french-toast.jpg', dietary: 'Vegetarian' }
    ],
    eggItems: [
      { name: 'Classic Eggs Benedict', price: 16, description: 'Poached eggs, Canadian bacon, English muffin, hollandaise sauce, served with breakfast potatoes', image: '/benedict.jpg' },
      { name: 'Build Your Own Omelet', price: 15, description: 'Three farm-fresh eggs with your choice of three fillings, served with toast and breakfast potatoes', image: '/omelet.jpg', dietary: 'Vegetarian Options' }
    ],
    healthyItems: [
      { name: 'Superfood Açai Bowl', price: 13, description: 'Organic açai blend topped with granola, fresh fruits, honey, and chia seeds', image: '/acai-bowl.jpeg', dietary: 'Vegan, Gluten-Free' },
      { name: 'Artisanal Avocado Toast', price: 14, description: 'Sourdough toast, smashed avocado, poached egg, microgreens, and chili flakes', image: '/avocado-toast.jpg', dietary: 'Vegetarian' }
    ],
    beverageItems: [
      {
        name: 'Coffee & Tea', drinks: [
          { name: 'Freshly Brewed Coffee', price: 4 },
          { name: 'Espresso', price: 3 },
          { name: 'Cappuccino', price: 5 },
          { name: 'Artisanal Tea Selection', price: 4 }
        ]
      },
      {
        name: 'Fresh Juices', drinks: [
          { name: 'Orange Juice', price: 5 },
          { name: 'Green Juice', price: 6 },
          { name: 'Carrot-Ginger', price: 6 },
          { name: 'Berry Blast', price: 6 }
        ]
      },
      {
        name: 'Smoothies', drinks: [
          { name: 'Tropical Paradise', price: 7 },
          { name: 'Berry Protein', price: 8 },
          { name: 'Green Goddess', price: 8 },
          { name: 'Banana-Oat', price: 7 }
        ]
      }
    ]
  };

  res.render('breakfast', menuData);
});


app.get('/lunch', (req, res) => {
  res.render('lunch');
});

app.get('/beverages', (req, res) => {
  const menu = [
    {
      name: 'Chocolate Lava Cake',
      description: 'Rich chocolate cake with a molten center.',
      price: 6.99
    },
    {
      name: 'Tiramisu',
      description: 'Classic Italian dessert with layers of mascarpone and espresso-soaked ladyfingers.',
      price: 7.99
    },
    {
      name: 'Freshly Brewed Coffee',
      description: 'Single-origin coffee served hot or iced.',
      price: 3.99
    },
    {
      name: 'Mango Smoothie',
      description: 'Refreshing mango smoothie with a hint of mint.',
      price: 4.99
    }
  ];

  res.render('beverages', { menu });
});


app.get('/dining', (req, res) => {
  const data = {
    cuisines: [
      { icon: 'fa-utensils', title: 'Fine Dining', description: 'Exquisite international cuisine' },
      { icon: 'fa-glass-martini-alt', title: 'Lounge & Bar', description: 'Craft cocktails & premium spirits' },
      { icon: 'fa-coffee', title: 'Café & Patisserie', description: 'Artisanal coffee & pastries' }
    ],
    menus: [
      { name: 'Breakfast', time: '6:30 AM - 10:30 AM', link: '/breakfast' },
      { name: 'Lunch', time: '12:00 PM - 3:00 PM', link: '/lunch' },
      { name: 'Dinner', time: '6:30 PM - 10:30 PM', link: '/dinner' },
      { name: 'Desserts & Beverages', time: '4:00 PM - 12:00 AM', link: '/beverages' }
    ],
    chefs: [
      { name: 'Chef Anais Laurent', title: 'Executive Chef', bio: 'Michelin-starred chef specializing in contemporary French cuisine with a modern twist.', specialties: ['French Cuisine', 'Modern Fusion', 'Fine Dining'] },
      { name: 'Chef Ryo Tanaka', title: 'Head Chef - Asian Cuisine', bio: 'Master of Japanese culinary arts with expertise in contemporary Asian fusion.', specialties: ['Japanese', 'Asian Fusion', 'Sushi'] }
    ],
    specialOffers: [
      { badge: 'Weekend Special', title: 'Sunday Brunch', description: 'Enjoy 20% off on our award-winning brunch buffet', timing: 'Every Sunday, 11:00 AM - 3:00 PM' },
      { badge: 'Happy Hour', title: 'Sunset Cocktails', description: 'Buy 1 Get 1 Free on signature cocktails', timing: 'Daily, 5:00 PM - 7:00 PM' }
    ],
    events: [
      { image: '/wedding.jpg', title: 'Weddings', description: 'Elegant celebrations with customized menus' },
      { image: '/corporate.jpg', title: 'Corporate Events', description: 'Professional catering for business functions' },
      { image: '/private.jpg', title: 'Private Parties', description: 'Intimate gatherings with personalized service' }
    ]
  };
  res.render('dining', data);
});

app.get('/rooms', (req, res) => {
  const data = {
    heroTitle: "Luxury Accommodations",
    heroDescription: "Experience unparalleled comfort and sophistication",
    rooms: [
      {
        name: "Deluxe Room",
        image: "/living-room-4809587_1920 (1).jpg",
        tag: "Popular Choice",
        bedType: "King Bed",
        size: 45,
        guests: 2,
        amenities: [
          { icon: "fa-wifi", name: "Free Wi-Fi" },
          { icon: "fa-coffee", name: "Breakfast" },
          { icon: "fa-snowflake", name: "AC" },
          { icon: "fa-tv", name: "Smart TV" }
        ],
        description: "Experience luxury in our spacious deluxe room featuring modern amenities and breathtaking views.",
        price: "Rs. 8999",
        viewLink: "/view",
        bookingLink: "/booking"
      },
      {
        name: "Executive Suite",
        image: "/bedroom-5664220_1920.jpg",
        tag: "Best Seller",
        bedType: "King Bed",
        size: 65,
        guests: "2-3",
        amenities: [
          { icon: "fa-wifi", name: "Free Wi-Fi" },
          { icon: "fa-glass-martini-alt", name: "Mini Bar" },
          { icon: "fa-concierge-bell", name: "24/7 Service" },
          { icon: "fa-hot-tub", name: "Jacuzzi" }
        ],
        description: "Luxurious suite with private lounge area and exclusive services for the discerning traveler.",
        price: "Rs. 12999",
        viewLink: "/view2",
        bookingLink: "/booking"
      },
      {
        name: "Family Suite",
        image: "/bedroom-7921915_1920.jpg",
        tag: "Family Choice",
        bedType: "2 Bedrooms",
        size: 85,
        guests: "4-5",
        amenities: [
          { icon: "fa-wifi", name: "Free Wi-Fi" },
          { icon: "fa-gamepad", name: "Play Area" },
          { icon: "fa-utensils", name: "Kitchen" },
          { icon: "fa-shuttle-van", name: "Transfer" }
        ],
        description: "Spacious family suite with interconnected rooms and dedicated children's play area.",
        price: "Rs. 18999",
        viewLink: "/view3",
        bookingLink: "/booking"
      }
    ],
    features: [
      { icon: "fa-shield-alt", name: "Safe & Secure", description: "24/7 security and modern safety features" },
      { icon: "fa-broom", name: "Daily Cleaning", description: "Professional housekeeping services" },
      { icon: "fa-concierge-bell", name: "Room Service", description: "24/7 in-room dining available" },
      { icon: "fa-spa", name: "Wellness", description: "Access to spa and fitness center" }
    ]
  };


  res.render('rooms', data);
});

app.get('/view', (req, res) => {
  res.render('view');
});

app.get('/view2', (req, res) => {
  res.render('view2');
});

app.get('/view3', (req, res) => {
  res.render('view3');
});

app.get('/spa', (req, res) => {
  res.render('spa');
});


app.get('/travel', (req, res) => {
  res.render('travel');
});

app.get('/destination', (req, res) => {
  res.render('destination');
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    heroTitle: "",
    heroSubtitle: "",
    address: "123 Luxury Avenue<br>New York, NY 10001",
    phoneNumbers: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
    emailAddresses: ["info@wanderwhisk.com", "support@wanderwhisk.com"],
    socialLinks: [
      { platform: "facebook-f", url: "#" },
      { platform: "twitter", url: "#" },
      { platform: "instagram", url: "#" },
      { platform: "linkedin-in", url: "#" }
    ],
    formTitle: "Send Us a Message",
    formDescription: "We'd love to hear from you. Fill out the form below and we’ll get back to you soon."
  });
});


app.get('/paris', (req, res) => {
  res.render('paris');
});

app.get('/tokyo', (req, res) => {
  res.render('tokyo');
});

app.get('/newyork', (req, res) => {
  res.render('newyork');
});

app.get('/dubai', (req, res) => {
  res.render('dubai');
});

app.get('/maldives', (req, res) => {
  res.render('maldives');
});

app.get('/portfolio', (req, res) => {
  res.render('portfolio');
});

app.get('/hotel', (req, res) => {
  res.render('hotel');
});
// 404 Middleware (Not Found)
app.use((req, res, next) => {  
  const error = new Error("Page not found");
  error.status = 404;
  next(error);
});

// Global Error Handling Middleware
app.use(errorHandler);  // this error handler sends back a response with the error message and status code

// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
