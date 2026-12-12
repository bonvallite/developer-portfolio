'use client';

import { useState, type CSSProperties } from 'react';
import { ChartNoAxesColumn, ShoppingBag } from 'lucide-react';
import StoryMotion from '../components/StoryMotion';

const format = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 1 });

export default function PurchaseReconciliation() {
  const [shopify, setShopify] = useState(240);
  const [ga4, setGa4] = useState(210);
  const gap = shopify - ga4;
  const largestTotal = Math.max(shopify, ga4);

  return (
    <StoryMotion surface="project" story="purchase-reconciliation" replayLabel="Replay purchase comparison" stepDelay={0.42}>
      <div className="al-reconcile">
        {/* One cue draws the two bars on the same scale. Amounts and the
            announced calculation always reflect the current input. */}
        <div className="al-reconcile-totals" data-project-story-cue>
          <div className="al-reconcile-source">
            <label htmlFor="al-shopify-orders"><ShoppingBag size={17} aria-hidden="true"/>Shopify orders</label>
            <input id="al-shopify-orders" type="number" min="1" max="100000" value={shopify}
              aria-describedby="al-shopify-definition"
              onChange={e => setShopify(Math.max(1, Math.min(100000, Number(e.target.value) || 1)))}/>
            <div className="al-reconcile-track" aria-hidden="true">
              <span style={{ '--al-total-share': shopify / largestTotal } as CSSProperties}/>
            </div>
            <p id="al-shopify-definition">Orders recorded in the Shopify store.</p>
          </div>
          <div className="al-reconcile-source">
            <label htmlFor="al-ga4-purchases"><ChartNoAxesColumn size={17} aria-hidden="true"/>GA4 purchases</label>
            <input id="al-ga4-purchases" type="number" min="0" max="100000" value={ga4}
              aria-describedby="al-ga4-definition"
              onChange={e => setGa4(Math.max(0, Math.min(100000, Number(e.target.value) || 0)))}/>
            <div className="al-reconcile-track" aria-hidden="true">
              <span style={{ '--al-total-share': ga4 / largestTotal } as CSSProperties}/>
            </div>
            <p id="al-ga4-definition">Purchase events recorded by the GA4 property.</p>
          </div>
        </div>
        <div className="al-reconcile-explanation" data-project-story-cue>
          <h3>Why the totals can differ</h3>
          <p>Consent settings, missed events or duplicate events can change the GA4 count. Report filters, attribution, date ranges and time zones can also affect which purchases appear.</p>
          <p>Compare the same period and time zone, then check which orders and events each report includes. Align currencies if you compare revenue. The calculator shows the difference between the inputs. Identifying the cause takes a separate check.</p>
        </div>
        <div className="al-gap" data-project-story-cue aria-live="polite">
          <span>Shopify minus GA4</span>
          <strong>{format.format(gap)}</strong>
          <span>{format.format(gap / shopify * 100)}% of Shopify orders</span>
        </div>
      </div>
    </StoryMotion>
  );
}
