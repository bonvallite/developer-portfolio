import type { Metadata } from 'next';
import { ArrowUpRight, FileText, MessageCircle, Wallet } from 'lucide-react';
import CopyNumber from './CopyNumber';
import styles from './reading.module.css';

// Owner-approved /FengShui link-only page. Unlisted does not mean private:
// anyone with the URL can view it.
// Keep the contact number in deployment configuration, never public Git history.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Feng Shui & BaZi Reading | JRV' },
  description: 'Piliin ang personal reading na angkop sa iyo. Optional lang ang private reading.',
  keywords: [],
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  openGraph: {
    title: 'Feng Shui & BaZi Reading | JRV',
    description: 'Piliin ang personal reading na angkop sa iyo.',
    type: 'website',
  },
  twitter: { card: 'summary', title: 'Feng Shui & BaZi Reading | JRV', description: 'Piliin ang personal reading na angkop sa iyo.' },
};

const packages = [
  {
    price: '₱300',
    name: 'Skip the Line (Private Reading)',
    introduction: 'Ayaw mo nang maghintay sa pila? Kumpleto at personal na reading sa parehong format ng ating live.',
    features: ['Personal BaZi reading', 'Private PDF reading sa WhatsApp'],
  },
  {
    price: '₱500',
    name: 'Swerte Starter',
    introduction: 'Isang topic na mas malalim: love, pera, o career.',
    features: ['Personal charm at kung paano ito gamitin', 'Lucky colours at numbers', '3 best at 3 careful months sa 2027'],
  },
  {
    price: '₱1,000',
    name: 'Couple Reading and Compatibility',
    introduction: 'Babasahin ko ang chart ninyong dalawa ng partner mo.',
    features: [
      'Compatibility score, ano ang naglalayo at nagpapatibay sa inyo',
      'Love signs at loneliness stars na dapat bantayan',
      '2027–2029 timeline at best at careful months together',
      'Couple charm pair para sa inyong dalawa',
      'Love direction ng bawat isa para sa kwarto',
    ],
  },
  {
    price: '₱1,500',
    name: 'Full Reading and Cure Plan',
    introduction: 'Mas malalim na gabay para sa tatlong topic: love, pera, at career.',
    features: [
      'Month-by-month guide ng 2027 kasama ang mga swerteng araw',
      'Outlook hanggang 2029',
      'Home cure plan: kama, mesa, pinto, at pwesto ng pampaswerte',
      'Charm set para sa bawat issue',
    ],
  },
  {
    price: '₱2,000',
    name: 'VIP Consult',
    introduction: 'Lahat ng nasa ₱1,500 Full Reading and Cure Plan, plus personal consultation.',
    features: [
      '30-minute call',
      'Isang special add-on: couple compatibility, family chart, o best dates para sa negosyo, lipat, o pirmahan',
      '30 days na follow-up questions',
    ],
  },
] as const;

// WhatsApp and GCash share the configured Philippine mobile number. Reject
// malformed/missing values instead of providing a broken or incorrect link.
function getContact() {
  const number = process.env.READING_CONTACT_NUMBER?.trim() ?? '';
  if (!/^09\d{9}$/.test(number)) return null;
  const international = '63' + number.slice(1);
  return {
    number,
    whatsappDisplay: '+63 ' + number.slice(1, 4) + ' ' + number.slice(4, 7) + ' ' + number.slice(7),
    whatsappUrl: (message: string) => {
      const url = new URL('https://api.whatsapp.com/send');
      url.searchParams.set('phone', international);
      url.searchParams.set('text', message);
      return url.toString();
    },
  };
}

export default function FengShuiPage() {
  const contact = getContact();

  return (
    <main className={styles.page} lang="fil">
      <div className={styles.shell}>
        <header className={styles.header}>
          <span className={styles.wordmark}>JRV</span>
          <span>Feng Shui &amp; BaZi Reading</span>
        </header>

        <section className={styles.hero} aria-labelledby="reading-title">
          <h1 id="reading-title">Paano kita matutulungan?</h1>
          <p className={styles.lead}>Personal reading para sa love, pera, career, at buhay mo.</p>
        </section>

        {/* Contact-first layout for visitors switching between this page,
          * WhatsApp and GCash on the same mobile device. Only the approved
          * masked recipient name is displayed; the real number stays in
          * deployment configuration and is never committed to source. */}
        <section className={styles.contact} aria-label="Contact at payment">
          {contact ? (
            <div className={styles.contactGrid}>
              <div className={styles.contactCard}>
                <h2 className={styles.provider}><MessageCircle size={22} aria-hidden="true" className={styles.waIcon} /> WhatsApp</h2>
                <p className={styles.contactNumber}>{contact.whatsappDisplay}</p>
                <p className={styles.contactDetail}>Private reading at PDF delivery</p>
                <a className={styles.whatsappAction}
                  href={contact.whatsappUrl('Hi JR! Gusto ko sanang mag-inquire tungkol sa private reading.')}
                  target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                  Message me <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </div>
              <div className={styles.contactCard}>
                <h2 className={styles.provider}><Wallet size={22} aria-hidden="true" className={styles.gcashIcon} /> GCash</h2>
                <CopyNumber number={contact.number} />
                <p className={styles.account}>Account name<strong>J***R RY V******</strong></p>
              </div>
            </div>
          ) : (
            <p className={styles.notice} role="status">Hindi pa available ang contact details. Huwag muna magpadala ng bayad.</p>
          )}
          <div className={styles.pdf}>
            <FileText size={22} aria-hidden="true" />
            <p><strong>PDF Reading.</strong> Hindi tayo makapag-send ng PDF file sa TikTok chat. Ipapadala ko ang personal reading mo sa WhatsApp sa lalong madaling panahon kapag handa na.</p>
          </div>
        </section>

        <section className={styles.menu} aria-labelledby="packages-title">
          <h2 id="packages-title">Piliin ang reading mo</h2>
          <p className={styles.free}><strong>Free pa rin ang live reading natin!</strong> Optional lang ang private reading. Pwede kang maghintay sa pila sa live nang walang bayad.</p>
          <div className={styles.grid}>
            {packages.map((item) => (
              <article className={styles.card} key={item.name}>
                <p className={styles.price}>{item.price}</p>
                <h3>{item.name}</h3>
                <p className={styles.introduction}>{item.introduction}</p>
                <ul className={styles.features}>
                  {item.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
                {contact && (
                  <a className={styles.packageAction}
                    href={contact.whatsappUrl('Hi JR! Gusto ko sanang mag-inquire tungkol sa ' + item.price + ' ' + item.name + '.')}
                    target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                    Piliin ito <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className={styles.instructions} aria-labelledby="how-title">
          <h2 id="how-title">Paano mag-avail?</h2>
          <ol className={styles.steps}>
            <li><strong>Pumili ng reading.</strong><span>I-message mo muna ako para makumpirma natin ang reading, halaga, at oras ng pag-send.</span></li>
            <li><strong>Magbayad sa GCash kapag confirmed na.</strong><span>I-check ang account name at halaga bago mag-send. Ipadala lang ang payment confirmation sa private chat; huwag ibahagi ang OTP, PIN, o password.</span></li>
            <li><strong>Abangan ang PDF reading mo.</strong><span>Ipapadala ito sa WhatsApp kapag handa na, para ma-save at mabalikan mo.</span></li>
          </ol>
        </section>
        <footer className={styles.footer}>
          <p>Ang BaZi at Feng Shui readings ay tradisyonal na gabay para sa personal na pagninilay, hindi garantiya ng mangyayari o kapalit ng propesyonal na payo.</p>
          <p>JRV</p>
        </footer>
      </div>
    </main>
  );
}
