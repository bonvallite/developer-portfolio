import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './story.module.css';

const path = '/projects/shopify-local-delivery-gifts';
const title = 'Shopify Flow Gifts and Local Delivery';
const description = 'How three failed orders exposed a Shopify Flow gift-with-purchase blocker on local delivery, and what moving gifts before checkout would involve.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'article', title, description, url: path },
};

export default function ShopifyLocalDeliveryGifts() {
  return (
    <main className={styles.page}>
      <article className={styles.story} aria-labelledby="story-title">
        <header>
          <Link className={styles.link} href="/shopify-developer">Back to Shopify development</Link>
          <h1 id="story-title">Why Shopify Flow stopped adding gifts to local delivery orders</h1>
          <p className={styles.intro}>Three orders qualified for a free gift and went through checkout without one. The problem surfaced when we turned on Shopify’s native local delivery.</p>
        </header>

        <section aria-labelledby="promotion">
          <h2 id="promotion">The cart showed the reward. Flow added it later.</h2>
          <p>We had two spending tiers. At the first, an order earned a gift. At the second, it earned two. The cart and mini-cart showed customers how close they were. When an order came in, Shopify Flow checked the spending tier, gift-card exclusions and order tags before using <strong>Add order line item</strong> to add the gift.</p>
          <p>After we introduced local delivery, that last step started failing. A customer could reach the gift milestone in the cart and qualify for the promotion, yet their completed order would be missing the gift.</p>
        </section>

        <section aria-labelledby="diagnosis">
          <h2 id="diagnosis">What Shopify Support found in the three orders</h2>
          <p>I took three affected orders to Shopify Support. All three used native local delivery. The adviser confirmed that Shopify blocks edits to those orders after checkout. Flow’s gift action depends on order editing, so it hit the same restriction as a manual edit. A retry would hit it again.</p>
          <p>For the affected orders, Support suggested a separate draft order for the gifts with a full discount. I asked if Shopify could allow the edit for our store. Support offered to record the request as product feedback. The adviser could explain how the restriction affected our workflow. Shopify’s public guidance documents the restriction without giving the technical rationale behind it.</p>
          <ul className={styles.links}>
            <li><a className={styles.link} href="https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations#shipping">Shopify’s order-editing rules</a></li>
            <li><a className={styles.link} href="https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-order-line-item">Shopify Flow’s Add order line item action</a></li>
          </ul>
        </section>

        <section aria-labelledby="dependencies">
          <h2 id="dependencies">A gift app would change more than one workflow</h2>
          <p>Shopify Support suggested adding gifts before checkout. The thresholds and gift products already lived in shared Shopify metafields that fed the progress bar, banners and other theme sections. If a gift app used a separate copy of the rules, a campaign update could put the storefront and the cart out of sync. If the app and our existing Flow both added a gift, customers could get duplicates on orders where both could run.</p>
        </section>

        <section aria-labelledby="next-test">
          <h2 id="next-test">What I’d test before moving the gift into the cart</h2>
          <p>I’d keep the storefront connected to the existing promotion data and give a single mechanism responsibility for adding the gift before checkout. I’d test both tiers, gift-card exclusions, changes in gift quantity when the subtotal drops, and both delivery methods. I’d also check subscription and mixed carts. Before enabling the new gift logic, I’d switch off the original gift-adding workflow.</p>
          <p>My acceptance check starts with what the customer sees. If the cart tells them they’ve earned a gift, the gift should already be in the order they place.</p>
        </section>

        <footer>
          <Link className={styles.link} href="/projects/spend-and-save">Explore the Spend &amp; Save demo</Link>
        </footer>
      </article>
    </main>
  );
}
