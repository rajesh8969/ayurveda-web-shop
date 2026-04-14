<template>
  <footer class="footer">
    <!-- Newsletter Strip -->
    <div class="footer__newsletter">
      <div class="container newsletter-inner">
        <div class="newsletter-text">
          <h3>Blijf op de hoogte van Ayurveda</h3>
          <p>Ontvang exclusieve aanbiedingen, tips en recepten in uw inbox.</p>
        </div>
        <form class="newsletter-form" @submit.prevent="subscribeNewsletter" novalidate>
          <input
            v-model="email"
            type="email"
            placeholder="Uw e-mailadres"
            class="newsletter-input"
            required
            aria-label="E-mailadres voor nieuwsbrief"
          />
          <button type="submit" class="btn btn-secondary">Aanmelden</button>
        </form>
        <p v-if="subscribed" class="newsletter-success">✅ Bedankt voor uw aanmelding!</p>
      </div>
    </div>

    <!-- Main Footer -->
    <div class="footer__main">
      <div class="container footer__grid">
        <!-- Brand Column -->
        <div class="footer__brand">
          <RouterLink to="/" class="footer__logo">
            <span class="logo-icon">🌿</span>
            <div>
              <span class="logo-name">AyurvedaShop</span><span class="logo-dot">.nl</span>
            </div>
          </RouterLink>
          <p class="footer__brand-text">
            Uw betrouwbare specialist in authentieke Ayurvedische producten. Wij verbinden de oude wijsheid van Ayurveda met de moderne levensstijl.
          </p>
          <div class="footer__trust">
            <span class="trust-badge">🔒 Veilig betalen</span>
            <span class="trust-badge">🌿 Biologisch gecertificeerd</span>
            <span class="trust-badge">🚚 Snel geleverd</span>
          </div>
          <div class="footer__social">
            <a href="#" aria-label="Facebook" class="social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" class="social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="YouTube" class="social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer__links">
          <h4>Webshop</h4>
          <ul>
            <li><RouterLink to="/shop">Alle producten</RouterLink></li>
            <li><RouterLink to="/categorie/supplementen">Supplementen</RouterLink></li>
            <li><RouterLink to="/categorie/kruiden">Kruiden & Poeders</RouterLink></li>
            <li><RouterLink to="/categorie/olien">Oliën</RouterLink></li>
            <li><RouterLink to="/categorie/huidverzorging">Huidverzorging</RouterLink></li>
          </ul>
        </div>

        <!-- Info Links -->
        <div class="footer__links">
          <h4>Informatie</h4>
          <ul>
            <li><RouterLink to="/over-ons">Over ons</RouterLink></li>
            <li><RouterLink to="/blog">Ayurveda Blog</RouterLink></li>
            <li><RouterLink to="/consult">Boek een consult</RouterLink></li>
            <li><RouterLink to="/contact">Contact</RouterLink></li>
            <li><a href="#">Veelgestelde vragen</a></li>
          </ul>
        </div>

        <!-- Contact & Doshas -->
        <div class="footer__contact">
          <h4>Contact</h4>
          <address class="footer__address">
            <p>📍 Herengracht 100<br />1015 BS Amsterdam</p>
            <p>📞 <a href="tel:+31200000000">+31 (0)20 000 0000</a></p>
            <p>✉️ <a href="mailto:info@ayurvedashop.nl">info@ayurvedashop.nl</a></p>
            <p>🕐 Ma-Vr: 09:00 – 17:00</p>
          </address>
          <div class="dosha-info">
            <h5>Uw Dosha</h5>
            <RouterLink to="/consult" class="dosha-link vata">Vata</RouterLink>
            <RouterLink to="/consult" class="dosha-link pitta">Pitta</RouterLink>
            <RouterLink to="/consult" class="dosha-link kapha">Kapha</RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p>© {{ currentYear }} AyurvedaShop.nl – Alle rechten voorbehouden</p>
        <div class="footer__bottom-links">
          <a href="#">Privacybeleid</a>
          <a href="#">Algemene voorwaarden</a>
          <a href="#">Cookiebeleid</a>
          <a href="#">Disclaimer</a>
        </div>
        <div class="payment-icons">
          <span title="iDEAL">iDEAL</span>
          <span title="Visa">Visa</span>
          <span title="Mastercard">MC</span>
          <span title="PayPal">PayPal</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const subscribed = ref(false)
const currentYear = new Date().getFullYear()

function subscribeNewsletter() {
  if (email.value) {
    subscribed.value = true
    email.value = ''
    setTimeout(() => subscribed.value = false, 4000)
  }
}
</script>

<style scoped>
.footer { background: var(--color-dark); color: rgba(255,255,255,0.85); }

/* Newsletter */
.footer__newsletter {
  background: var(--color-primary);
  padding: 2.5rem 0;
}
.newsletter-inner {
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
}
.newsletter-text h3 {
  font-family: var(--font-heading);
  font-size: 1.4rem;
  color: white;
  margin-bottom: 0.25rem;
}
.newsletter-text p { color: rgba(255,255,255,0.85); font-size: 0.9rem; }
.newsletter-form {
  display: flex;
  gap: 0.75rem;
  flex: 1;
  min-width: 300px;
  max-width: 500px;
}
.newsletter-input {
  flex: 1;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-full);
  border: 2px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.15);
  color: white;
  font-size: 0.9rem;
}
.newsletter-input::placeholder { color: rgba(255,255,255,0.7); }
.newsletter-input:focus { border-color: white; background: rgba(255,255,255,0.25); outline: none; }
.newsletter-success { color: white; font-size: 0.9rem; font-weight: 500; }

/* Main Footer */
.footer__main { padding: 4rem 0 2rem; }
.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 3rem;
}

.footer__logo {
  display: flex; align-items: center; gap: 0.6rem;
  text-decoration: none; margin-bottom: 1rem;
}
.footer__logo .logo-icon { font-size: 1.75rem; }
.footer__logo .logo-name { font-family: var(--font-heading); font-size: 1.3rem; color: white; font-weight: 700; }
.footer__logo .logo-dot { color: var(--color-secondary); font-size: 1rem; font-weight: 600; }

.footer__brand-text { font-size: 0.875rem; line-height: 1.7; color: rgba(255,255,255,0.7); margin-bottom: 1rem; }

.footer__trust { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1.25rem; }
.trust-badge { font-size: 0.8rem; color: rgba(255,255,255,0.75); }

.footer__social { display: flex; gap: 0.75rem; }
.social-link {
  width: 36px; height: 36px;
  background: rgba(255,255,255,0.1);
  border-radius: var(--radius-full);
  display: flex; align-items: center; justify-content: center;
  color: rgba(255,255,255,0.8);
  transition: var(--transition);
}
.social-link:hover { background: var(--color-primary); color: white; transform: translateY(-3px); }

.footer__links h4 {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  color: white;
  margin-bottom: 1.25rem;
  padding-bottom: 0.6rem;
  border-bottom: 2px solid var(--color-primary);
  display: inline-block;
}
.footer__links ul { display: flex; flex-direction: column; gap: 0.6rem; }
.footer__links ul li a {
  font-size: 0.875rem;
  color: rgba(255,255,255,0.7);
  transition: var(--transition);
}
.footer__links ul li a:hover { color: var(--color-primary); padding-left: 6px; }

.footer__contact h4 {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  color: white;
  margin-bottom: 1.25rem;
  padding-bottom: 0.6rem;
  border-bottom: 2px solid var(--color-primary);
  display: inline-block;
}
.footer__address { font-style: normal; }
.footer__address p { font-size: 0.875rem; color: rgba(255,255,255,0.7); margin-bottom: 0.6rem; }
.footer__address a { color: rgba(255,255,255,0.75); }
.footer__address a:hover { color: var(--color-primary); }

.dosha-info { margin-top: 1.25rem; }
.dosha-info h5 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.5); margin-bottom: 0.6rem; }
.dosha-link {
  display: inline-block;
  padding: 0.3rem 0.85rem;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  font-weight: 600;
  margin-right: 0.4rem;
  margin-bottom: 0.4rem;
  transition: var(--transition);
}
.dosha-link.vata { background: rgba(23,155,196,0.2); color: var(--color-teal); }
.dosha-link.vata:hover { background: var(--color-teal); color: white; }
.dosha-link.pitta { background: rgba(238,114,3,0.2); color: var(--color-secondary); }
.dosha-link.pitta:hover { background: var(--color-secondary); color: white; }
.dosha-link.kapha { background: rgba(0,144,78,0.2); color: #4eb284; }
.dosha-link.kapha:hover { background: var(--color-primary); color: white; }

/* Footer Bottom */
.footer__bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 1.5rem 0;
}
.footer__bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}
.footer__bottom p { font-size: 0.8rem; color: rgba(255,255,255,0.5); }
.footer__bottom-links { display: flex; gap: 1.25rem; }
.footer__bottom-links a { font-size: 0.8rem; color: rgba(255,255,255,0.5); }
.footer__bottom-links a:hover { color: var(--color-primary); }
.payment-icons { display: flex; gap: 0.5rem; }
.payment-icons span {
  background: rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.7);
  padding: 0.25rem 0.6rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
}

@media (max-width: 1024px) {
  .footer__grid { grid-template-columns: 1fr 1fr; }
  .footer__brand { grid-column: 1 / -1; }
}
@media (max-width: 640px) {
  .footer__grid { grid-template-columns: 1fr; }
  .newsletter-form { min-width: 100%; flex-direction: column; }
  .footer__bottom-inner { flex-direction: column; text-align: center; }
}
</style>
