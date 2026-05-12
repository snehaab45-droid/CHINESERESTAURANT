    // ---------- DATA ----------
    const menuItems = [
        { id:1, name:"Kung Pao Chicken", price:380, category:"main", type:"nonveg", desc:"Spicy & nutty stir-fry", img:"https://cafedelites.com/wp-content/uploads/2018/04/Best-Kung-Pao-Chicken-IMAGE-2.jpg" },
        { id:2, name:"Veg Hakka Noodles", price:240, category:"main", type:"veg", desc:"Indo-chinese style noodles", img:"https://thewhiskaddict.com/wp-content/uploads/2020/02/IMG_2848-2-scaled.jpg" },
        { id:3, name:"Chicken Manchow Soup", price:160, category:"starters", type:"nonveg", desc:"Thick, spicy soup", img:"https://s3-ap-south-1.amazonaws.com/betterbutterbucket-silver/jyothi-rajesh145347713356a24d0c97708.jpeg" },
        { id:4, name:"Spring Rolls (Veg)", price:150, category:"starters", type:"veg", desc:"Crispy rolls with dip", img:"https://brahminsfoods.com/wp-content/uploads/2020/11/spring-roll-recipe-step-by-step-instructions.jpg" },
        { id:5, name:"Schezwan Fried Rice", price:260, category:"main", type:"veg", desc:"Spicy schezwan flavor", img:"https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/2/schezwan_fried_rice.webp?updatedAt=1730797766608" },
        { id:6, name:"Chilli Chicken", price:320, category:"starters", type:"nonveg", desc:"Dry chilli chicken", img:"https://pupswithchopsticks.com/wp-content/uploads/chilli-chicken-thumbnail.jpg" },
        { id:7, name:"Dim Sums (Chicken)", price:220, category:"starters", type:"nonveg", desc:"Steamed dumplings", img:"https://www.steaksandgame.com/images/Product/medium/chicken-dumplings-recipe-1S-12788.jpg" },
        { id:8, name:"Mapo Tofu", price:290, category:"main", type:"veg", desc:"Spicy tofu & minced sauce", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlwwc3tx_nwMSaYAB2ML6rmk4EmVkmiz-Xyw&s" },
        { id:9, name:"Sizzling Brownie", price:220, category:"desserts", type:"veg", desc:"Hot brownie with icecream", img:"https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/2/sizzler_brownie.webp?updatedAt=1730797768004" },
        { id:10, name:"Honey Noodles", price:190, category:"desserts", type:"veg", desc:"Crispy honey tossed", img:"https://www.halfbakedharvest.com/wp-content/uploads/2025/01/20-Minute-Honey-Garlic-Chicken-Udon-Noodles-1-scaled.jpg" },
        { id:11, name:"Mango Sticky Rice", price:210, category:"desserts", type:"veg", desc:"Thai classic", img:"https://takestwoeggs.com/wp-content/uploads/2021/07/Thai-Mango-Sticky-Rice-Takestwoeggs-Process-Final-sq.jpg" },
        { id:12, name:"Thai Green Curry", price:380, category:"main", type:"nonveg", desc:"Coconut curry chicken", img:"https://www.nonguiltypleasures.com/wp-content/uploads/2024/04/shrimp-thai-green-curry.jpg" },
        { id:13, name:"Crispy Corn", price:170, category:"starters", type:"veg", desc:"Crunchy corn starter", img:"https://www.kuchpakrahahai.in/wp-content/uploads/2021/09/How-to-make-crispy-corn.jpg" },
        { id:14, name:"Drums of Heaven", price:350, category:"starters", type:"nonveg", desc:"Spicy chicken lollipop", img:"https://myfoodstory.com/wp-content/uploads/2020/05/Drums-of-Heaven-3.jpg" },
        { id:15, name:"Pad Thai Noodles", price:310, category:"main", type:"veg", desc:"Traditional thai stir-fry", img:"https://i0.wp.com/itsallgoodvegan.com/wp-content/uploads/2020/02/img_2841.jpg?fit=819%2C1024&ssl=1" },
        { id:16, name:"Chicken Fried Rice", price:280, category:"main", type:"nonveg", desc:"Egg + chicken fried rice", img:"https://www.gimmesomeoven.com/wp-content/uploads/2014/08/Spicy-Chicken-Fried-Rice-11.jpg" },
        { id:17, name:"Dragon Chicken", price:390, category:"main", type:"nonveg", desc:"Spicy and sweet gravy", img:"https://carlsbadcravings.com/wp-content/uploads/2023/04/dragon-chicken-2b-1-500x375.jpg" },
        { id:18, name:"Vegetable Manchurian", price:230, category:"main", type:"veg", desc:"Gravy balls", img:"https://www.yummytummyaarthi.com/wp-content/uploads/2022/08/veg-manchurian-1.jpeg" },
        { id:19, name:"Lemon Iced Tea", price:110, category:"drinks", type:"veg", desc:"Refreshing", img:"https://www.lekhafoods.com/media/202147/lemon-tea.jpg" },
        { id:20, name:"Kiwi Mojito", price:150, category:"drinks", type:"veg", desc:"Minty mocktail", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5lZAfKubUMgTlkB4D3zszpNEKtMrIkIwQDw&s" },
        { id:21, name:"Blue Lagoon", price:140, category:"drinks", type:"veg", desc:"Refreshing soda", img:"https://craftybartending.com/wp-content/uploads/2025/12/AF038A80-CAFD-43B9-8568-0F66EDAC78C9.jpeg" },
        { id:22, name:"Honey Chilli Potato", price:210, category:"starters", type:"veg", desc:"Sweet & spicy", img:"https://rakskitchen.net/wp-content/uploads/2022/07/honey-chilli.jpg" },
        { id:23, name:"crab rangoon",  price:240, category:"starters",type:"nonveg", desc:"spicy",img:"https://thecozyplum.com/wp-content/uploads/2024/01/1x1-crab-rangoon-eggrolls-1.jpg"},
        { id:24, name:"chow mein", price:180, category:"main", type:"veg", desc:"chinese style noodles", img:"https://www.recipetineats.com/tachyon/2023/07/Beef-chow-mein_5.jpg"},
    ];

    const galleryImages = [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZBMq-oGqD2DoMs2PTwX9O4IJRxVNp2T9GVg&s",
        "https://i0.wp.com/twoflashpackers.com/wp-content/uploads/2023/03/DSCF0553-Original-scaled.jpg?resize=1080%2C1620&ssl=1",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcFfQBM5UMTVFobC3UkgDYyHAx1SHfLsMoIA&s",
        "https://assets.cntraveller.in/photos/6780d2480354c3ddddbf9994/master/w_1600%2Cc_limit/GettyImages-2171350077.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfRfza87_GcgS234aePhV7a0HiCdRuqjAp6Q&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIDtpT7UEywoclWxF3l7w55qvq2CBoZf3JmA&s",
        "https://maverickbird.com/wp-content/uploads/2020/09/52789815_2591769957506702_6769653771791237120_o.jpg",
        "https://assets.cntraveller.in/photos/6780cfd5b30aa614cd78e0fa/master/w_1600%2Cc_limit/Kadamakudy%2520Island%2520by%2520Tropiq%2520Getaways.jpeg",
    ];

    const reviewsList = [
        { name:"Rahul Menon", rating:5, text:"Best Chinese in Kochi! Authentic flavors, great ambiance." },
        { name:"Anjali Nair", rating:4.5, text:"Love the Honey Noodles & quick service. Will come back!" },
        { name:"Deepak Joseph", rating:5, text:"Taste Haven is heaven for foodies. Must try Dragon Chicken." },
        { name:"Sreya Thomas", rating:4, text:"Cozy vibe and delicious dim sums. 10/10." }
    ];

    let currentTypeFilter = "all";
    let galleryVisible = 6;
    
    // Helper: show toast message
    function showToast(msg) {
        let toast = document.createElement('div');
        toast.className = 'cart-toast';
        toast.innerText = msg;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }

    // ========== PAGE RENDERERS ==========
    function renderHome() { return `<div class="hero"><div class="container hero-content"><h1>Taste Haven 🍜</h1><p>Fresh Taste, Every Bite | Authentic Chinese Charm</p><div class="btn-group"><a href="#" class="btn" data-nav="menu">View Menu</a><a href="#" class="btn btn-outline" data-nav="reservation">Book a Table</a></div><div style="margin-top:40px;background:rgba(0,0,0,0.6);display:inline-block;padding:12px 24px;border-radius:40px;"><i class="fas fa-map-marker-alt"></i> Fort Kochi, Kerala | <i class="fas fa-phone-alt"></i> +91 98765 43210</div></div></div><div class="container" style="text-align:center;padding:50px 0"><h2>Our Story</h2><p style="max-width:700px;margin:auto">Taste Haven blends the fiery wok of Sichuan with the coastal warmth of Kerala.</p></div>`; }
    
    function renderMenuPage() {
        let filtered = menuItems.filter(item => { if(currentTypeFilter === "veg") return item.type === "veg"; if(currentTypeFilter === "nonveg") return item.type === "nonveg"; return true; });
        let html = `<div class="container"><h2> Our Chinese Feast</h2><div class="filter-buttons"><button class="filter-btn ${currentTypeFilter === 'all' ? 'active' : ''}" data-filter="all">All</button><button class="filter-btn ${currentTypeFilter === 'veg' ? 'active' : ''}" data-filter="veg">🌱 Veg</button><button class="filter-btn ${currentTypeFilter === 'nonveg' ? 'active' : ''}" data-filter="nonveg">🍗 Non-Veg</button></div><div class="menu-grid">`;
        filtered.forEach(item => { html += `<div class="menu-item"><img src="${item.img}" onerror="this.src='https://placehold.co/300x200'"><div class="item-info"><h3>${item.name}</h3><p>${item.desc}</p><div class="price">₹${item.price}</div><button class="add-cart" data-name="${item.name}" data-price="${item.price}">order now 🛒</button></div></div>`; });
        html += `</div></div>`; return html;
    }
    
    function renderAbout() {
        return `<div class="container"><h2> Our Culinary Soul</h2><div style="display:flex;flex-wrap:wrap;gap:50px;align-items:center;margin-bottom:70px"><div style="flex:1;border-radius:32px;overflow:hidden"><img src="https://www.flamingotravels.co.in/blog/wp-content/uploads/2019/08/Feature-12.jpg" style="width:100%"></div><div style="flex:1"><h3 style="font-size:2rem;margin-bottom:20px;color:#e67e22">A Journey from Sichuan to Kerala</h3><p style="font-size:1.1rem;line-height:1.7">Founded in 2018 by Chef Alex Chen, Taste Haven blends the fiery woks of China with Kerala's spice gardens. Organic produce, ethical sourcing, deep tradition.</p><div style="background:rgba(230,126,34,0.08);padding:24px;border-radius:48px;margin-top:20px"><i class="fas fa-quote-left" style="color:#e67e22"></i> "Sizzle of Sichuan meets comfort of Kerala coconut — a celebration of two cultures."<br>— Chef Alex Chen</div></div></div><div class="features-grid"><div class="feature-card"><div class="feature-icon"><i class="fas fa-seedling"></i></div><h4>Organic & Fresh</h4><p>Locally sourced, zero pesticides.</p></div><div class="feature-card"><div class="feature-icon"><i class="fas fa-bicycle"></i></div><h4>30-Min Delivery</h4><p>Free within 5km, hot & fresh.</p></div><div class="feature-card"><div class="feature-icon"><i class="fas fa-music"></i></div><h4>Live Music</h4><p>Weekends with local artists.</p></div><div class="feature-card"><div class="feature-icon"><i class="fas fa-cocktail"></i></div><h4>Craft Mocktails</h4><p>Tropical & spiced blends.</p></div></div><div class="stats-banner"><div class="stat-item"><div class="stat-number">7+</div><div>Years of Excellence</div></div><div class="stat-item"><div class="stat-number">50+</div><div>Signature Dishes</div></div><div class="stat-item"><div class="stat-number">2k+</div><div>Happy Customers/Month</div></div></div></div>`;
    }
    
    function renderGallery() { 
        let visible = galleryImages.slice(0,galleryVisible); 
        let html = `<div class="container"><h2> Visual Delights</h2><div class="gallery-grid">`; 
        visible.forEach(img => { html += `<div class="gallery-img" onclick="window.open('${img}','_blank')"><img src="${img}" loading="lazy"></div>`; }); 
        html+=`</div>`; 
        if(galleryVisible<galleryImages.length) html+=`<div style="text-align:center;margin-top:30px"><button class="btn" id="loadMoreGallery">View More +</button></div></div>`; 
        return html; 
    }
    
    function renderContact() { 
        return `<div class="container"><h2>  Contact & Location</h2><div class="contact-flex"><div class="contact-info"><h3>Taste Haven</h3><p><i class="fas fa-map-marker-alt"></i> #42, Princess Street, Fort Kochi</p><iframe src="https://maps.google.com/maps?q=Fort+Kochi+Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed" height="200" title="Taste Haven Location"></iframe></div><div class="contact-form"><form id="contactForm"><input placeholder="Name" required><input placeholder="Email" type="email" required><textarea rows="3" placeholder="Message" required></textarea><button class="btn" type="submit">Send</button></form></div></div></div>`; 
    }
    
    function renderReservation() {
        return `
        <div class="container reservation-wrapper">
            <div class="reservation-card">
                <img class="reservation-img" src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Taste Haven warm dining ambiance" onerror="this.src='https://placehold.co/800x400?text=Ambiance'">
                <div class="reservation-form-container">
                    <h3>Reserve Your Table</h3>
                    <div class="subhead">Secure your spot for an unforgettable culinary journey 🍽️</div>
                    <form id="reserveForm" class="reservation-form">
                        <div class="form-row">
                            <input type="text" placeholder="Full Name" required>
                            <input type="email" placeholder="Email Address" required>
                        </div>
                        <div class="form-row">
                            <input type="tel" placeholder="Phone Number" required>
                            <input type="number" placeholder="Number of Guests" min="1" required>
                        </div>
                        <div class="form-row">
                            <input type="date" required>
                            <input type="time" required>
                        </div>
                        <select>
                            <option value="">Select Special Request (Optional)</option>
                            <option>Birthday / Anniversary</option>
                            <option>Vegan / Jain Preference</option>
                            <option>Allergy Alert</option>
                            <option>Window Seat Preference</option>
                        </select>
                        <button type="submit" class="btn-reserve">Confirm Booking <i class="fas fa-calendar-check"></i></button>
                    </form>
                </div>
            </div>
        </div>`;
    }
    
    function renderReviews() { 
        let html=`<div class="container"><h2>⭐ Guest Reviews</h2><div class="reviews-grid">`; 
        reviewsList.forEach(r=>{ let stars=''; for(let i=0;i<Math.floor(r.rating);i++) stars+='<i class="fas fa-star"></i>'; if(r.rating%1!==0) stars+='<i class="fas fa-star-half-alt"></i>'; html+=`<div class="review-card"><h3>${r.name}</h3><div class="stars">${stars}</div><p>“${r.text}”</p></div>`; }); 
        html+=`</div></div>`; 
        return html; 
    }

    // Attach dynamic behaviors
    function attachPageEvents(page) {
        if(page === 'menu') {
            document.querySelectorAll('.add-cart').forEach(btn => { btn.onclick = () => { let name = btn.getAttribute('data-name'), price = btn.getAttribute('data-price'); showToast(`➕ ${name} added (₹${price})`); }; }); 
            document.querySelectorAll('.filter-btn').forEach(btn => { btn.onclick = (e) => { currentTypeFilter = btn.getAttribute('data-filter'); navigateTo('menu'); }; }); 
        }
        if(page === 'gallery') {
            let btn = document.getElementById('loadMoreGallery'); 
            if(btn) btn.onclick = () => { galleryVisible = galleryImages.length; navigateTo('gallery'); };
        }
        if(page === 'contact') {
            let f=document.getElementById('contactForm'); 
            if(f) f.onsubmit=(e)=>{e.preventDefault(); showToast("Thanks! We'll reply soon."); f.reset();};
        }
        if(page === 'reservation') {
            let form = document.getElementById('reserveForm');
            if(form) form.onsubmit = (e) => { e.preventDefault(); showToast("✅ Table reserved! A confirmation message will be sent shortly. We can't wait to serve you!"); form.reset(); };
        }
        // Re-attach data-nav buttons (hero buttons)
        document.querySelectorAll('[data-nav]').forEach(btn => { 
            btn.onclick = (e) => { e.preventDefault(); let target = btn.getAttribute('data-nav'); if(target) navigateTo(target); }; 
        });
    }

    // Core navigation with History API (prevents page refresh on back/forward)
    function navigateTo(page, addToHistory = true) {
        const main = document.getElementById('app');
        if(page === 'home') main.innerHTML = renderHome();
        else if(page === 'menu') main.innerHTML = renderMenuPage();
        else if(page === 'about') main.innerHTML = renderAbout();
        else if(page === 'gallery') main.innerHTML = renderGallery();
        else if(page === 'contact') main.innerHTML = renderContact();
        else if(page === 'reservation') main.innerHTML = renderReservation();
        else if(page === 'reviews') main.innerHTML = renderReviews();
        
        attachPageEvents(page);
        
        // Update active nav class
        document.querySelectorAll('.nav-links a, .footer-links a').forEach(link => { 
            if(link.getAttribute('data-page') === page) link.classList.add('active-page'); 
            else if(link.getAttribute('data-page')) link.classList.remove('active-page'); 
        });
        
        // Update URL fragment without causing reload
        if(addToHistory && window.location.hash !== `#${page}`) {
            history.pushState({ page }, '', `#${page}`);
        } else if(!addToHistory && window.location.hash !== `#${page}`) {
            history.replaceState({ page }, '', `#${page}`);
        }
        
        window.scrollTo({top:0,behavior:'smooth'});
    }

    // Handle browser back/forward navigation (popstate)
    window.addEventListener('popstate', (event) => {
        const hash = window.location.hash.replace('#', '') || 'home';
        const page = ['home', 'menu', 'about', 'gallery', 'contact', 'reservation', 'reviews'].includes(hash) ? hash : 'home';
        navigateTo(page, false); // false to avoid duplicate history entries
    });

    // Initial setup: read hash or default to home
    function init() {
        const hash = window.location.hash.replace('#', '') || 'home';
        const initialPage = ['home', 'menu', 'about', 'gallery', 'contact', 'reservation', 'reviews'].includes(hash) ? hash : 'home';
        navigateTo(initialPage, false); // set initial state without extra push
        
        // Attach navigation listeners to all internal links (nav + footer)
        document.querySelectorAll('.nav-links a, .footer-links a').forEach(link => { 
            link.onclick = (e) => { 
                e.preventDefault(); 
                let page = link.getAttribute('data-page'); 
                if(page) navigateTo(page); 
                const mobileMenuDiv = document.getElementById('navLinks');
                if(mobileMenuDiv) mobileMenuDiv.classList.remove('show');
            }; 
        });
        
        const mobileMenuBtn = document.getElementById('mobileMenu');
        const navLinksDiv = document.getElementById('navLinks');
        if(mobileMenuBtn) mobileMenuBtn.onclick = () => navLinksDiv.classList.toggle('show');
        
        const darkToggle = document.getElementById('darkModeToggle');
        if(darkToggle) darkToggle.onclick = () => { document.body.classList.toggle('dark'); darkToggle.innerHTML = document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode'; };
        document.getElementById('year').innerText = new Date().getFullYear();
    }
    
    init();
