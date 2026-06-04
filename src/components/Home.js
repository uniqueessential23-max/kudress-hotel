export function Home() {
  // Small delay to bind event handlers after DOM renders
  setTimeout(() => {
    // Mobile nav toggle
    const toggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (toggle && mobileMenu) {
      toggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }

    // Contact form validation feedback
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        const btn = contactForm.querySelector('[type="submit"]');
        btn.textContent = 'Sending…';
        btn.disabled = true;
        setTimeout(() => { btn.textContent = 'Send Message'; btn.disabled = false; }, 3000);
      });
    }

    // Booking form validation feedback
    const bookForm = document.getElementById('booking-form');
    if (bookForm) {
      bookForm.addEventListener('submit', (e) => {
        const btn = bookForm.querySelector('[type="submit"]');
        btn.textContent = 'Sending…';
        btn.disabled = true;
        setTimeout(() => { btn.textContent = 'Request Reservation'; btn.disabled = false; }, 3000);
      });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      if (anchor.getAttribute('href').length > 1 && !anchor.getAttribute('href').startsWith('#/')) {
        anchor.addEventListener('click', function (e) {
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            document.getElementById('mobile-menu')?.classList.add('hidden');
          }
        });
      }
    });

    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up');
          entry.target.style.opacity = '1';
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.observe-me').forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });

    // Sticky header shadow on scroll
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header?.classList.add('shadow-2xl');
        header?.classList.remove('shadow-none');
      } else {
        header?.classList.remove('shadow-2xl');
      }
    });
  }, 100);

  return `
    <!-- ======== HEADER ======== -->
    <header id="main-header" class="w-full fixed top-0 z-50 glass transition-shadow duration-300">
      <div style="max-width:1200px;margin:0 auto;padding:1rem 1.5rem;display:flex;justify-content:space-between;align-items:center;">
        <a href="#/" style="text-decoration:none;">
          <div class="text-gradient" style="font-size:1.75rem;font-weight:800;letter-spacing:-0.03em;">
            🏨 Kudress Hotel
          </div>
        </a>
        <nav style="display:none;" id="desktop-nav" class="md-nav">
          <a href="#about" class="nav-link" style="color:#cbd5e1;text-decoration:none;padding:0.5rem 0;margin:0 1rem;">About</a>
          <a href="#rooms" class="nav-link" style="color:#cbd5e1;text-decoration:none;padding:0.5rem 0;margin:0 1rem;">Rooms</a>
          <a href="#amenities" class="nav-link" style="color:#cbd5e1;text-decoration:none;padding:0.5rem 0;margin:0 1rem;">Amenities</a>
          <a href="#testimonials" class="nav-link" style="color:#cbd5e1;text-decoration:none;padding:0.5rem 0;margin:0 1rem;">Reviews</a>
          <a href="#contact" class="nav-link" style="color:#cbd5e1;text-decoration:none;padding:0.5rem 0;margin:0 1rem;">Contact</a>
          <a href="#book" class="btn-primary" style="padding:0.6rem 1.5rem;font-size:0.9rem;border-radius:9999px;margin-left:1rem;">Book Now</a>
        </nav>
        <!-- Mobile hamburger -->
        <button id="nav-toggle" aria-label="Toggle navigation" style="display:flex;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:0.5rem;">
          <span style="display:block;width:24px;height:2px;background:#10b981;border-radius:2px;transition:0.3s;"></span>
          <span style="display:block;width:24px;height:2px;background:#10b981;border-radius:2px;transition:0.3s;"></span>
          <span style="display:block;width:24px;height:2px;background:#10b981;border-radius:2px;transition:0.3s;"></span>
        </button>
      </div>
      <!-- Mobile Menu -->
      <div id="mobile-menu" class="hidden glass" style="padding:1.5rem;display:flex;flex-direction:column;gap:1rem;border-top:1px solid rgba(255,255,255,0.07);">
        <a href="#about" class="nav-link" style="color:#cbd5e1;text-decoration:none;font-size:1.1rem;">About</a>
        <a href="#rooms" class="nav-link" style="color:#cbd5e1;text-decoration:none;font-size:1.1rem;">Rooms</a>
        <a href="#amenities" class="nav-link" style="color:#cbd5e1;text-decoration:none;font-size:1.1rem;">Amenities</a>
        <a href="#testimonials" class="nav-link" style="color:#cbd5e1;text-decoration:none;font-size:1.1rem;">Reviews</a>
        <a href="#contact" class="nav-link" style="color:#cbd5e1;text-decoration:none;font-size:1.1rem;">Contact</a>
        <a href="#book" class="btn-primary" style="text-align:center;border-radius:9999px;">Book Now</a>
        <a href="#/admin" style="color:#6b7280;text-decoration:none;font-size:0.75rem;text-align:center;opacity:0.5;">⚙ Admin</a>
      </div>
    </header>

    <!-- ======== HERO ======== -->
    <section id="home" style="min-height:100vh;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;background:linear-gradient(135deg,#0f172a 0%,#1e2d4a 50%,#0f172a 100%);padding-top:80px;">
      <!-- Decorative blobs -->
      <div style="position:absolute;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(30,58,138,0.3) 0%,transparent 70%);top:-100px;left:-200px;pointer-events:none;"></div>
      <div style="position:absolute;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(16,185,129,0.2) 0%,transparent 70%);bottom:-100px;right:-150px;pointer-events:none;"></div>
      
      <div style="text-align:center;padding:2rem 1.5rem;max-width:900px;position:relative;z-index:1;">
        <div style="display:inline-block;background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.4);border-radius:9999px;padding:0.4rem 1.2rem;margin-bottom:1.5rem;font-size:0.9rem;color:#10b981;letter-spacing:0.1em;text-transform:uppercase;font-weight:600;">
          ✦ Premium Hospitality Experience
        </div>
        <h1 data-cms="heroTitle" style="font-size:clamp(2.5rem,7vw,5.5rem);font-weight:800;line-height:1.1;letter-spacing:-0.03em;color:#f1f5f9;margin:0 0 1.5rem;">
          Welcome to<br><span class="text-gradient">Kudress Hotel</span>
        </h1>
        <p data-cms="heroSubtitle" style="font-size:clamp(1rem,2.5vw,1.35rem);color:#94a3b8;line-height:1.7;margin:0 auto 2.5rem;max-width:600px;">
          Experience luxury, comfort, and unforgettable memories in the heart of the city. Your perfect getaway starts here.
        </p>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;">
          <a href="#book" class="btn-primary">Book Your Stay →</a>
          <a href="#rooms" class="btn-secondary">Explore Rooms</a>
        </div>
        <!-- Stats -->
        <div style="display:flex;gap:2.5rem;flex-wrap:wrap;justify-content:center;margin-top:4rem;">
          <div style="text-align:center;">
            <div style="font-size:2rem;font-weight:800;color:#10b981;">500+</div>
            <div style="color:#64748b;font-size:0.85rem;">Happy Guests</div>
          </div>
          <div style="width:1px;background:rgba(255,255,255,0.1);"></div>
          <div style="text-align:center;">
            <div style="font-size:2rem;font-weight:800;color:#10b981;">50+</div>
            <div style="color:#64748b;font-size:0.85rem;">Luxury Rooms</div>
          </div>
          <div style="width:1px;background:rgba(255,255,255,0.1);"></div>
          <div style="text-align:center;">
            <div style="font-size:2rem;font-weight:800;color:#10b981;">4.9★</div>
            <div style="color:#64748b;font-size:0.85rem;">Guest Rating</div>
          </div>
          <div style="width:1px;background:rgba(255,255,255,0.1);"></div>
          <div style="text-align:center;">
            <div style="font-size:2rem;font-weight:800;color:#10b981;">24/7</div>
            <div style="color:#64748b;font-size:0.85rem;">Concierge</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======== ABOUT ======== -->
    <section id="about" style="padding:6rem 1.5rem;background:#0f172a;">
      <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;" class="observe-me">
        <div>
          <div style="color:#10b981;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;font-size:0.85rem;margin-bottom:1rem;">✦ Our Story</div>
          <h2 style="font-size:clamp(1.8rem,4vw,3rem);font-weight:800;color:#f1f5f9;line-height:1.2;margin:0 0 1.5rem;">A Legacy of<br><span class="text-gradient">World-Class Comfort</span></h2>
          <p data-cms="aboutText" style="color:#94a3b8;line-height:1.8;font-size:1.05rem;margin-bottom:1.5rem;">
            Located in the heart of the city, Kudress Hotel offers world-class amenities and unforgettable experiences. Every detail is crafted to ensure your complete comfort and satisfaction.
          </p>
          <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:0.75rem;">
            <li style="display:flex;align-items:center;gap:0.75rem;color:#cbd5e1;"><span style="color:#10b981;font-size:1.25rem;">✓</span> Award-winning restaurant & bar</li>
            <li style="display:flex;align-items:center;gap:0.75rem;color:#cbd5e1;"><span style="color:#10b981;font-size:1.25rem;">✓</span> Rooftop infinity pool with city views</li>
            <li style="display:flex;align-items:center;gap:0.75rem;color:#cbd5e1;"><span style="color:#10b981;font-size:1.25rem;">✓</span> Full-service spa & wellness center</li>
            <li style="display:flex;align-items:center;gap:0.75rem;color:#cbd5e1;"><span style="color:#10b981;font-size:1.25rem;">✓</span> State-of-the-art conference facilities</li>
          </ul>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
          <div class="glass" style="padding:2rem;border-radius:1rem;text-align:center;">
            <div style="font-size:2.5rem;margin-bottom:0.5rem;">🏆</div>
            <div style="font-weight:700;color:#f1f5f9;margin-bottom:0.25rem;">Best Hotel</div>
            <div style="color:#64748b;font-size:0.85rem;">Award 2024</div>
          </div>
          <div class="glass" style="padding:2rem;border-radius:1rem;text-align:center;margin-top:1.5rem;">
            <div style="font-size:2.5rem;margin-bottom:0.5rem;">🍽️</div>
            <div style="font-weight:700;color:#f1f5f9;margin-bottom:0.25rem;">Fine Dining</div>
            <div style="color:#64748b;font-size:0.85rem;">5-Star Cuisine</div>
          </div>
          <div class="glass" style="padding:2rem;border-radius:1rem;text-align:center;margin-top:-1.5rem;">
            <div style="font-size:2.5rem;margin-bottom:0.5rem;">🌊</div>
            <div style="font-weight:700;color:#f1f5f9;margin-bottom:0.25rem;">Infinity Pool</div>
            <div style="color:#64748b;font-size:0.85rem;">Rooftop View</div>
          </div>
          <div class="glass" style="padding:2rem;border-radius:1rem;text-align:center;">
            <div style="font-size:2.5rem;margin-bottom:0.5rem;">💆</div>
            <div style="font-weight:700;color:#f1f5f9;margin-bottom:0.25rem;">Luxury Spa</div>
            <div style="color:#64748b;font-size:0.85rem;">Full Wellness</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======== ROOMS ======== -->
    <section id="rooms" style="padding:6rem 1.5rem;background:linear-gradient(180deg,#0f172a,#111827);">
      <div style="max-width:1100px;margin:0 auto;">
        <div class="section-heading observe-me">
          <div style="color:#10b981;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;font-size:0.85rem;margin-bottom:0.75rem;">✦ Accommodations</div>
          <h2 style="color:#f1f5f9;">Our <span class="text-gradient">Luxury Rooms</span></h2>
          <p>Handcrafted for your comfort — every room tells a story of elegance.</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2rem;">
          ${[
            { name:'Deluxe Room', price:'$149', icon:'🛏️', desc:'Spacious rooms with premium bedding, city view, and all modern comforts.', features:['King-size bed','City view','Free Wi-Fi','Mini-bar'] },
            { name:'Junior Suite', price:'$249', icon:'🌟', desc:'Expansive suites with separate living area, premium amenities and panoramic views.', features:['Living area','Jacuzzi','Butler service','Premium minibar'] },
            { name:'Presidential Suite', price:'$599', icon:'👑', desc:'The pinnacle of luxury — a full-floor suite with private terrace and butler.', features:['Private terrace','Private chef','Rolls Royce transfer','Personal butler'] },
          ].map(room => `
            <div class="glass glass-hover observe-me" style="border-radius:1.25rem;overflow:hidden;">
              <div style="height:12px;background:linear-gradient(90deg,#1e3a8a,#10b981);"></div>
              <div style="padding:2rem;">
                <div style="font-size:2.5rem;margin-bottom:1rem;">${room.icon}</div>
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:1rem;">
                  <h3 style="font-size:1.4rem;font-weight:700;color:#f1f5f9;margin:0;">${room.name}</h3>
                  <div style="text-align:right;">
                    <div style="color:#10b981;font-weight:800;font-size:1.5rem;">${room.price}</div>
                    <div style="color:#64748b;font-size:0.75rem;">per night</div>
                  </div>
                </div>
                <p style="color:#94a3b8;line-height:1.7;margin-bottom:1.5rem;font-size:0.95rem;">${room.desc}</p>
                <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:0.5rem;margin-bottom:1.5rem;">
                  ${room.features.map(f => `<li style="color:#cbd5e1;font-size:0.9rem;display:flex;align-items:center;gap:0.5rem;"><span style="color:#10b981;">◆</span> ${f}</li>`).join('')}
                </ul>
                <a href="#book" class="btn-primary" style="width:100%;border-radius:0.75rem;padding:0.75rem;">Book This Room</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ======== AMENITIES ======== -->
    <section id="amenities" style="padding:6rem 1.5rem;background:#0f172a;">
      <div style="max-width:1100px;margin:0 auto;">
        <div class="section-heading observe-me">
          <div style="color:#10b981;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;font-size:0.85rem;margin-bottom:0.75rem;">✦ Facilities</div>
          <h2 style="color:#f1f5f9;">World-Class <span class="text-gradient">Amenities</span></h2>
          <p>Everything you need for a perfect stay, all under one roof.</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1.5rem;">
          ${[
            { icon:'🏊', title:'Rooftop Pool', desc:'Infinity pool with city panorama' },
            { icon:'💆', title:'Luxury Spa', desc:'Full wellness & massage therapies' },
            { icon:'🍽️', title:'Fine Dining', desc:'Award-winning restaurant & bar' },
            { icon:'🏋️', title:'Fitness Center', desc:'24/7 state-of-the-art gym' },
            { icon:'🚗', title:'Valet Parking', desc:'Complimentary for all guests' },
            { icon:'📶', title:'High-Speed Wi-Fi', desc:'Ultra-fast throughout the hotel' },
            { icon:'🎭', title:'Entertainment', desc:'Live shows & curated experiences' },
            { icon:'✈️', title:'Airport Transfer', desc:'Luxury car pickup & drop-off' },
          ].map(a => `
            <div class="glass glass-hover observe-me" style="padding:2rem;border-radius:1rem;text-align:center;">
              <div style="font-size:2.25rem;margin-bottom:0.75rem;">${a.icon}</div>
              <h4 style="color:#f1f5f9;font-weight:700;margin:0 0 0.5rem;font-size:1rem;">${a.title}</h4>
              <p style="color:#64748b;font-size:0.85rem;margin:0;">${a.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ======== BOOKING FORM ======== -->
    <section id="book" style="padding:6rem 1.5rem;background:linear-gradient(135deg,#0f172a,#0d1f3c,#0f172a);">
      <div style="max-width:800px;margin:0 auto;">
        <div class="section-heading observe-me">
          <div style="color:#10b981;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;font-size:0.85rem;margin-bottom:0.75rem;">✦ Reservations</div>
          <h2 style="color:#f1f5f9;">Book Your <span class="text-gradient">Perfect Stay</span></h2>
          <p>Fill in the form below and our team will confirm your reservation within 24 hours.</p>
        </div>
        <div class="glass observe-me" style="border-radius:1.5rem;overflow:hidden;">
          <div style="height:4px;background:linear-gradient(90deg,#1e3a8a,#10b981,#1e3a8a);background-size:200% 100%;animation:shimmer 3s linear infinite;"></div>
          <div style="padding:3rem 2.5rem;">
            <form id="booking-form" action="https://formspree.io/f/xqejwjkv" method="POST">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem;">
                <div>
                  <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Full Name *</label>
                  <input type="text" name="name" required placeholder="John Doe" class="form-input">
                </div>
                <div>
                  <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Email Address *</label>
                  <input type="email" name="email" required placeholder="john@example.com" class="form-input">
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem;">
                <div>
                  <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Phone Number</label>
                  <input type="tel" name="phone" placeholder="+1 (555) 000-0000" class="form-input">
                </div>
                <div>
                  <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Number of Guests</label>
                  <select name="guests" class="form-input">
                    <option value="1">1 Guest</option>
                    <option value="2" selected>2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem;">
                <div>
                  <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Check-in Date *</label>
                  <input type="date" name="checkin" required class="form-input">
                </div>
                <div>
                  <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Check-out Date *</label>
                  <input type="date" name="checkout" required class="form-input">
                </div>
              </div>
              <div style="margin-bottom:1.5rem;">
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Room Type</label>
                <select name="room_type" class="form-input">
                  <option value="deluxe">Deluxe Room — $149/night</option>
                  <option value="junior_suite">Junior Suite — $249/night</option>
                  <option value="presidential">Presidential Suite — $599/night</option>
                </select>
              </div>
              <div style="margin-bottom:2rem;">
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Special Requests</label>
                <textarea name="message" rows="4" placeholder="Any special requirements, dietary needs, or occasion details..." class="form-input" style="resize:vertical;min-height:100px;"></textarea>
              </div>
              <button type="submit" id="book-submit" class="btn-primary" style="width:100%;border-radius:0.875rem;font-size:1.1rem;padding:1rem;">
                Request Reservation ✦
              </button>
              <p style="text-align:center;color:#64748b;font-size:0.8rem;margin-top:1rem;">
                🔒 Your information is secure and will never be shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- ======== TESTIMONIALS ======== -->
    <section id="testimonials" style="padding:6rem 1.5rem;background:#111827;">
      <div style="max-width:1100px;margin:0 auto;">
        <div class="section-heading observe-me">
          <div style="color:#10b981;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;font-size:0.85rem;margin-bottom:0.75rem;">✦ Guest Reviews</div>
          <h2 style="color:#f1f5f9;">What Our <span class="text-gradient">Guests Say</span></h2>
          <p>Real experiences from real guests who made Kudress Hotel their home.</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2rem;">
          ${[
            { name:'Sarah M.', role:'Business Traveler', stars:5, text:'Absolutely stunning views and the most comfortable beds. Best hotel experience I have ever had in my life. The staff were exceptional!', avatar:'👩‍💼', country:'🇺🇸 New York' },
            { name:'David K.', role:'Honeymoon Couple', stars:5, text:'The staff went above and beyond to make our anniversary special. From the rose petals to the private rooftop dinner — perfection!', avatar:'👨‍💼', country:'🇬🇧 London' },
            { name:'Emily R.', role:'Family Vacation', stars:5, text:'Perfect location, amazing food, and incredible amenities. Kids loved the pool. We will definitely be coming back next year!', avatar:'👩', country:'🇦🇺 Sydney' },
            { name:'James O.', role:'Solo Explorer', stars:5, text:'From check-in to check-out, every moment was flawless. The Presidential Suite is worth every penny. Simply breathtaking!', avatar:'👨', country:'🇳🇬 Lagos' },
            { name:'Amira L.', role:'Conference Guest', stars:5, text:'The conference facilities are world-class. Everything was organized perfectly. Will recommend to all my business associates.', avatar:'👩‍🎓', country:'🇿🇦 Cape Town' },
            { name:'Yuki T.', role:'Weekend Getaway', stars:5, text:'The spa treatment was transformative. Such attention to detail. The herbal bath experience alone was worth the entire trip!', avatar:'👩‍🔬', country:'🇯🇵 Tokyo' },
          ].map(t => `
            <div class="glass glass-hover observe-me" style="padding:2rem;border-radius:1.25rem;">
              <div style="display:flex;gap:0.25rem;margin-bottom:1rem;">
                ${'<span class="star">★</span>'.repeat(t.stars)}
              </div>
              <p style="color:#cbd5e1;line-height:1.8;font-size:0.97rem;margin-bottom:1.5rem;font-style:italic;">"${t.text}"</p>
              <div style="display:flex;align-items:center;gap:1rem;border-top:1px solid rgba(255,255,255,0.07);padding-top:1rem;">
                <div style="font-size:2rem;">${t.avatar}</div>
                <div>
                  <div style="font-weight:700;color:#f1f5f9;">${t.name}</div>
                  <div style="color:#64748b;font-size:0.8rem;">${t.role} · ${t.country}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ======== CONTACT ======== -->
    <section id="contact" style="padding:6rem 1.5rem;background:linear-gradient(180deg,#111827,#0f172a);">
      <div style="max-width:1000px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start;" class="observe-me">
        <div>
          <div style="color:#10b981;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;font-size:0.85rem;margin-bottom:0.75rem;">✦ Get In Touch</div>
          <h2 style="font-size:2.5rem;font-weight:800;color:#f1f5f9;margin:0 0 1.5rem;">We're Here<br><span class="text-gradient">For You</span></h2>
          <p style="color:#94a3b8;line-height:1.8;margin-bottom:2.5rem;">Our dedicated team is available 24/7 to assist with any queries, special requests, or arrangements.</p>
          <div style="display:flex;flex-direction:column;gap:1.5rem;">
            <div style="display:flex;gap:1rem;align-items:flex-start;">
              <div style="background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.3);border-radius:0.75rem;padding:0.75rem;font-size:1.25rem;">📍</div>
              <div>
                <div style="font-weight:700;color:#f1f5f9;margin-bottom:0.25rem;">Location</div>
                <div style="color:#94a3b8;font-size:0.95rem;">Juba Town</div>
              </div>
            </div>
            <div style="display:flex;gap:1rem;align-items:flex-start;">
              <div style="background:rgba(30,58,138,0.2);border:1px solid rgba(30,58,138,0.4);border-radius:0.75rem;padding:0.75rem;font-size:1.25rem;">📞</div>
              <div>
                <div style="font-weight:700;color:#f1f5f9;margin-bottom:0.25rem;">Phone</div>
                <div style="color:#94a3b8;font-size:0.95rem;">+211988885342</div>
              </div>
            </div>
            <div style="display:flex;gap:1rem;align-items:flex-start;">
              <div style="background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.3);border-radius:0.75rem;padding:0.75rem;font-size:1.25rem;">✉️</div>
              <div>
                <div style="font-weight:700;color:#f1f5f9;margin-bottom:0.25rem;">Email</div>
                <div data-cms="contactEmail" style="color:#94a3b8;font-size:0.95rem;">thonmaream@gmail.com</div>
              </div>
            </div>
          </div>
        </div>
        <div class="glass" style="padding:2.5rem;border-radius:1.5rem;">
          <h3 style="color:#f1f5f9;font-weight:700;font-size:1.3rem;margin:0 0 1.5rem;">Send Us a Message</h3>
          <form id="contact-form" action="https://formspree.io/f/xqejwjkv" method="POST" style="display:flex;flex-direction:column;gap:1.25rem;">
            <div>
              <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;">Your Name</label>
              <input type="text" name="name" required placeholder="John Doe" class="form-input">
            </div>
            <div>
              <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;">Email Address</label>
              <input type="email" name="email" required placeholder="john@example.com" class="form-input">
            </div>
            <div>
              <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;">Message</label>
              <textarea name="message" required rows="5" placeholder="How can we help you?" class="form-input" style="resize:vertical;min-height:120px;"></textarea>
            </div>
            <button type="submit" class="btn-primary" style="border-radius:0.75rem;padding:0.875rem;">
              Send Message ✦
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- ======== FOOTER ======== -->
    <footer style="background:#0a0f1e;border-top:1px solid rgba(255,255,255,0.07);padding:4rem 1.5rem 2rem;">
      <div style="max-width:1100px;margin:0 auto;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:3rem;margin-bottom:3rem;">
          <div>
            <div class="text-gradient" style="font-size:1.5rem;font-weight:800;margin-bottom:1rem;">🏨 Kudress Hotel</div>
            <p style="color:#64748b;line-height:1.7;font-size:0.9rem;">Your premier destination for luxury and comfort. Where every stay becomes a cherished memory.</p>
          </div>
          <div>
            <h4 style="color:#f1f5f9;font-weight:700;margin:0 0 1rem;">Quick Links</h4>
            <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:0.6rem;">
              <li><a href="#about" style="color:#64748b;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#64748b'">About Us</a></li>
              <li><a href="#rooms" style="color:#64748b;text-decoration:none;font-size:0.9rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#64748b'">Our Rooms</a></li>
              <li><a href="#amenities" style="color:#64748b;text-decoration:none;font-size:0.9rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#64748b'">Amenities</a></li>
              <li><a href="#testimonials" style="color:#64748b;text-decoration:none;font-size:0.9rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#64748b'">Reviews</a></li>
              <li><a href="#contact" style="color:#64748b;text-decoration:none;font-size:0.9rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#64748b'">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 style="color:#f1f5f9;font-weight:700;margin:0 0 1rem;">Services</h4>
            <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:0.6rem;">
              <li style="color:#64748b;font-size:0.9rem;">Room Service</li>
              <li style="color:#64748b;font-size:0.9rem;">Concierge</li>
              <li style="color:#64748b;font-size:0.9rem;">Event Planning</li>
              <li style="color:#64748b;font-size:0.9rem;">Airport Shuttle</li>
              <li style="color:#64748b;font-size:0.9rem;">Spa & Wellness</li>
            </ul>
          </div>
          <div>
            <h4 style="color:#f1f5f9;font-weight:700;margin:0 0 1rem;">Contact Info</h4>
            <div style="display:flex;flex-direction:column;gap:0.75rem;">
              <div style="color:#64748b;font-size:0.9rem;">📍 Juba Town</div>
              <div style="color:#64748b;font-size:0.9rem;">📞 +211988885342</div>
              <div data-cms="contactEmail" style="color:#64748b;font-size:0.9rem;">✉️ thonmaream@gmail.com</div>
            </div>
          </div>
        </div>
        <div style="border-top:1px solid rgba(255,255,255,0.07);padding-top:2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <p style="color:#475569;font-size:0.85rem;margin:0;">© ${new Date().getFullYear()} Kudress Hotel. All rights reserved.</p>
          <a href="#/admin" style="color:#334155;text-decoration:none;font-size:0.75rem;opacity:0.4;transition:opacity 0.3s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.4'">⚙ Admin Dashboard</a>
        </div>
      </div>
    </footer>

    <!-- Desktop nav style injection -->
    <style>
      @media (min-width: 768px) {
        #desktop-nav { display: flex !important; align-items: center; }
        #nav-toggle { display: none !important; }
        #mobile-menu { display: none !important; }
      }
      @media (max-width: 768px) {
        section > div[style*="grid-template-columns:1fr 1fr"] {
          grid-template-columns: 1fr !important;
        }
        .mobile-stack { grid-template-columns: 1fr !important; }
      }
      .hidden { display: none !important; }
    </style>
  `;
}
