export default function About() {
  return `
    <div class="about-container" style="margin-top: 80px; min-height: calc(100vh - 80px); padding: 40px 20px; background: linear-gradient(135deg, var(--light-bg) 0%, #e8dcc8 100%);">
      <div class="about-content" style="max-width: 800px; margin: 0 auto; background: white; border-radius: 12px; padding: 40px; box-shadow: var(--shadow-lg);">
        <h1 style="font-size: 36px; margin-bottom: 30px;">About Jungle Cook</h1>
        
        <section class="about-section" style="margin-bottom: 30px;">
          <h2 style="font-size: 24px; margin-bottom: 15px;">Our Story</h2>
          <p style="font-size: 16px; line-height: 1.8; color: var(--text-light);">
            Jungle Cook was born from a passion for sharing delicious, jungle-inspired recipes 
            from around the world. We believe that cooking should be an adventure, bringing 
            together flavors, cultures, and communities.
          </p>
        </section>

        <section class="about-section" style="margin-bottom: 30px;">
          <h2 style="font-size: 24px; margin-bottom: 15px;">Our Mission</h2>
          <p style="font-size: 16px; line-height: 1.8; color: var(--text-light);">
            To inspire home cooks to explore new culinary horizons by providing authentic, 
            easy-to-follow recipes that celebrate the richness of jungle-inspired cuisine. 
            We're committed to building a community where food lovers can share their 
            creations and discover new favorites.
          </p>
        </section>

        <section class="about-section" style="margin-bottom: 30px;">
          <h2 style="font-size: 24px; margin-bottom: 15px;">What We Offer</h2>
          <ul style="margin-left: 20px; font-size: 16px; line-height: 2; color: var(--text-light);">
            <li>🌿 Authentic jungle-inspired recipes</li>
            <li>👨‍🍳 Easy-to-follow cooking instructions</li>
            <li>📚 Rich descriptions and ingredient lists</li>
            <li>👥 Community features for sharing recipes</li>
            <li>⭐ Responsive design for all devices</li>
          </ul>
        </section>

        <section class="about-section">
          <h2 style="font-size: 24px; margin-bottom: 15px;">Get Started Today</h2>
          <p style="font-size: 16px; line-height: 1.8; color: var(--text-light); margin-bottom: 20px;">
            Join our community and start exploring amazing recipes. Whether you're a beginner 
            or an experienced cook, you'll find something delicious to try.
          </p>
          <button onclick="window.location.hash='#recipes'" style="padding: 12px 30px; background-color: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 16px;">
            Browse Recipes
          </button>
        </section>
      </div>
    </div>
  `;
}
