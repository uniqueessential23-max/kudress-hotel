import { getCMSData, saveCMSData } from '../cms.js';

export function Admin() {
  setTimeout(() => {
    const form = document.getElementById('cms-form');
    if (!form) return;

    // Show saved toast
    const showToast = (msg, type = 'success') => {
      const toast = document.getElementById('cms-toast');
      if (!toast) return;
      toast.textContent = msg;
      toast.style.background = type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)';
      toast.style.borderColor = type === 'success' ? 'rgba(16,185,129,0.5)' : 'rgba(239,68,68,0.5)';
      toast.style.color = type === 'success' ? '#10b981' : '#ef4444';
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
      }, 3000);
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const dataObj = {};
      formData.forEach((value, key) => { dataObj[key] = value; });
      saveCMSData(dataObj);
      showToast('✓ Content saved successfully!');
    });

    document.getElementById('reset-cms')?.addEventListener('click', () => {
      if (confirm('Reset all content to defaults? This cannot be undone.')) {
        localStorage.removeItem('kudress_cms');
        location.reload();
      }
    });
  }, 100);

  const data = getCMSData();

  return `
    <div style="min-height:100vh;background:#0a0f1e;font-family:'Outfit',sans-serif;">
      <!-- Admin Header -->
      <header class="glass" style="position:sticky;top:0;z-index:50;padding:1rem 2rem;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.07);">
        <div style="display:flex;align-items:center;gap:1rem;">
          <span style="font-size:1.5rem;">⚙</span>
          <div>
            <div class="text-gradient" style="font-size:1.25rem;font-weight:800;">Admin Dashboard</div>
            <div style="color:#64748b;font-size:0.75rem;">Kudress Hotel CMS</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:1rem;">
          <a href="#/" style="color:#94a3b8;text-decoration:none;font-size:0.9rem;border:1px solid rgba(255,255,255,0.1);padding:0.5rem 1rem;border-radius:0.5rem;transition:all 0.2s;" onmouseover="this.style.borderColor='#10b981';this.style.color='#10b981'" onmouseout="this.style.borderColor='rgba(255,255,255,0.1)';this.style.color='#94a3b8'">
            ← View Site
          </a>
          <div style="width:8px;height:8px;background:#10b981;border-radius:50%;box-shadow:0 0 8px #10b981;" title="CMS Active"></div>
        </div>
      </header>

      <!-- Toast notification -->
      <div id="cms-toast" style="position:fixed;top:80px;right:2rem;z-index:100;padding:0.875rem 1.5rem;border-radius:0.75rem;border:1px solid;font-weight:600;font-size:0.9rem;opacity:0;transform:translateY(-10px);transition:all 0.4s ease;pointer-events:none;"></div>

      <!-- Main Content -->
      <main style="max-width:900px;margin:0 auto;padding:3rem 1.5rem;">
        <form id="cms-form">

          <!-- SEO Settings Card -->
          <div class="glass" style="border-radius:1.25rem;margin-bottom:2rem;overflow:hidden;">
            <div style="padding:1.5rem 2rem;border-bottom:1px solid rgba(255,255,255,0.07);display:flex;align-items:center;gap:0.75rem;">
              <span style="font-size:1.25rem;">🔍</span>
              <div>
                <h2 style="color:#f1f5f9;font-weight:700;font-size:1.1rem;margin:0;">SEO Settings</h2>
                <p style="color:#64748b;font-size:0.8rem;margin:0;">Control how your site appears in search engines</p>
              </div>
            </div>
            <div style="padding:2rem;display:flex;flex-direction:column;gap:1.5rem;">
              <div>
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Page Title <span style="color:#64748b;font-weight:400;">(shown in browser tab & search results)</span></label>
                <input type="text" name="seoTitle" value="${data.seoTitle}" class="form-input" placeholder="Kudress Hotel - Luxury Stays">
                <div style="color:#64748b;font-size:0.75rem;margin-top:0.35rem;">Recommended: 50–60 characters</div>
              </div>
              <div>
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Meta Description <span style="color:#64748b;font-weight:400;">(shown in search result snippets)</span></label>
                <textarea name="seoDescription" rows="3" class="form-input" style="resize:vertical;">${data.seoDescription}</textarea>
                <div style="color:#64748b;font-size:0.75rem;margin-top:0.35rem;">Recommended: 150–160 characters</div>
              </div>
            </div>
          </div>

          <!-- Homepage Content Card -->
          <div class="glass" style="border-radius:1.25rem;margin-bottom:2rem;overflow:hidden;">
            <div style="padding:1.5rem 2rem;border-bottom:1px solid rgba(255,255,255,0.07);display:flex;align-items:center;gap:0.75rem;">
              <span style="font-size:1.25rem;">🏠</span>
              <div>
                <h2 style="color:#f1f5f9;font-weight:700;font-size:1.1rem;margin:0;">Homepage Content</h2>
                <p style="color:#64748b;font-size:0.8rem;margin:0;">Edit the main text visible to guests</p>
              </div>
            </div>
            <div style="padding:2rem;display:flex;flex-direction:column;gap:1.5rem;">
              <div>
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Hero Title</label>
                <input type="text" name="heroTitle" value="${data.heroTitle}" class="form-input" placeholder="Welcome to Kudress Hotel">
              </div>
              <div>
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Hero Subtitle</label>
                <textarea name="heroSubtitle" rows="3" class="form-input" style="resize:vertical;">${data.heroSubtitle}</textarea>
              </div>
              <div>
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">About Text</label>
                <textarea name="aboutText" rows="5" class="form-input" style="resize:vertical;">${data.aboutText}</textarea>
              </div>
            </div>
          </div>

          <!-- Contact Settings Card -->
          <div class="glass" style="border-radius:1.25rem;margin-bottom:2rem;overflow:hidden;">
            <div style="padding:1.5rem 2rem;border-bottom:1px solid rgba(255,255,255,0.07);display:flex;align-items:center;gap:0.75rem;">
              <span style="font-size:1.25rem;">📬</span>
              <div>
                <h2 style="color:#f1f5f9;font-weight:700;font-size:1.1rem;margin:0;">Contact Settings</h2>
                <p style="color:#64748b;font-size:0.8rem;margin:0;">Manage public-facing contact details</p>
              </div>
            </div>
            <div style="padding:2rem;display:flex;flex-direction:column;gap:1.5rem;">
              <div>
                <label style="display:block;color:#94a3b8;font-size:0.875rem;margin-bottom:0.5rem;font-weight:500;">Contact Email</label>
                <input type="email" name="contactEmail" value="${data.contactEmail}" class="form-input" placeholder="thonmaream@gmail.com">
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div style="display:flex;gap:1rem;flex-wrap:wrap;">
            <button type="submit" class="btn-primary" style="border-radius:0.75rem;flex:1;min-width:200px;">
              💾 Save All Changes
            </button>
            <button type="button" id="reset-cms" class="btn-secondary" style="border-radius:0.75rem;">
              ↺ Reset Defaults
            </button>
          </div>

        </form>

        <!-- Info Banner -->
        <div style="margin-top:2rem;padding:1.25rem 1.5rem;background:rgba(30,58,138,0.1);border:1px solid rgba(30,58,138,0.3);border-radius:0.875rem;display:flex;gap:0.75rem;align-items:flex-start;">
          <span style="font-size:1.1rem;flex-shrink:0;">ℹ️</span>
          <p style="color:#94a3b8;font-size:0.85rem;line-height:1.7;margin:0;">
            Content changes are saved in your browser's local storage and applied instantly. To update Formspree email IDs, edit the <code style="background:rgba(255,255,255,0.07);padding:0.1rem 0.4rem;border-radius:0.25rem;font-size:0.8rem;">action</code> attribute on the forms in <code style="background:rgba(255,255,255,0.07);padding:0.1rem 0.4rem;border-radius:0.25rem;font-size:0.8rem;">src/components/Home.js</code>.
          </p>
        </div>
      </main>
    </div>
  `;
}
