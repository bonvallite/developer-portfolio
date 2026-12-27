import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { FileText, MessageCircle, Wallet } from 'lucide-react';
import CopyNumber from './CopyNumber';
import styles from './reading.module.css';

// First-party, OFL-licensed Latin WOFF2 subsets are colocated with this route.
// The font variables attach to main only; no runtime Google request or root
// font change. The display subset contains the actual Philippine peso glyph.
const displayFont = localFont({ src: './fonts/CormorantGaramond.woff2', weight: '300 700', style: 'normal', display: 'swap', variable: '--font-display', adjustFontFallback: 'Times New Roman', fallback: ['Georgia', 'serif'] });
const bodyFont = localFont({ src: './fonts/DMSans.woff2', weight: '100 1000', style: 'normal', display: 'swap', variable: '--font-body', adjustFontFallback: 'Arial', fallback: ['system-ui', 'sans-serif'] });

// Owner-approved /FengShui information-only menu. Unlisted does not mean private:
// anyone with the URL can view it. The phone link and copy icon are the only actions.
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

// Owner-supplied expanded menu: retain every inclusion and explanatory section.
// These are static informational cards, not order controls or payment forms.
const packages = [
  {
    "price": "₱300",
    "name": "Skip the Line (Private Reading)",
    "why": "Best ito kung ayaw mo nang maghintay sa mahabang pila sa live at gusto mo ng mabilis, personal, at malinaw na kopya ng birth chart mo na pwede mong balik-balikan kahit kailan.",
    "description": "Makukuha mo ang parehong format ng ating live reading pero naka-organize sa isang malinaw na PDF document. Gamit ang true solar time correction, titingnan natin ang tunay mong Day Master, special stars, at kasalukuyang 10-year luck cycle para mas maintindihan mo ang natural na lakas at direksyon mo sa 2027.",
    "features": [
      "Kumpletong Four Pillars of Destiny (BaZi) birth chart na may true solar time correction batay sa eksaktong lugar ng kapanganakan mo",
      "Pagkilala sa Day Master at pangunahing elemento mo (Wood, Fire, Earth, Metal, o Water)",
      "Listahan ng mga active na Special Stars (Shen Sha) tulad ng Nobleman helpers, love stars, at travel stars",
      "Buod ng kasalukuyang 10-year luck cycle at general 2027 outlook",
      "Private PDF reading na ipapadala nang direkta sa WhatsApp"
    ]
  },
  {
    "price": "₱500",
    "name": "Swerte Starter",
    "why": "Ideal ito kung may isang partikular na bahagi ng buhay mo (love, pera, o career) na gusto mong tutukan at bigyan ng malinaw na game plan para sa 2027.",
    "description": "Higit pa ito sa general chart reading dahil pinagsasama nito ang elemental balance at practical timing. Malalaman mo kung anong kulay, numero, direksyon, at personal charm ang tutulong sa iyo, plus ang eksaktong tatlong buwan kung kailan ka dapat mag-push at tatlong buwan kung kailan ka dapat mag-ingat.",
    "features": [
      "Lahat ng nasa ₱300 Skip the Line (Private Reading)",
      "Deep dive sa isang napili mong topic: love at relationship, pera at kabuhayan, o career at negosyo",
      "Analysis ng elemental balance mo at kung ano ang humihila o sumusuporta sa napili mong topic",
      "Personal charm recommendation at eksaktong instruction kung paano ito gamitin at alagaan",
      "Lucky colours, lucky numbers, at lucky directions na babagay sa elemento mo",
      "3 best months at 3 careful months mo sa 2027",
      "Practical action steps na pwede mong gawin agad",
      "Private PDF reading na ipapadala sa WhatsApp"
    ]
  },
  {
    "price": "₱1,000",
    "name": "Couple Reading and Compatibility",
    "why": "Para ito sa mga couples na gustong mas maintindihan ang isa't isa, bawasan ang paulit-ulit na hindi pagkakaunawaan, at magplano ng mas maayos na taon nang magkasama.",
    "description": "Pinagtatapat natin ang dalawang birth chart gamit ang BaZi, compatibility scoring, Qi Men love stars, at Feng Shui. Makikita ninyo hindi lang kung gaano kayo ka-swak, kundi pati ang mga ugat ng tampuhan, mga buwan na kailangan ng dagdag na pasensya mula 2027 hanggang 2029, at simpleng ayos sa kwarto para maging mas kalmado ang relasyon.",
    "features": [
      "Dalawang hiwalay na BaZi chart analysis para sa iyo at sa partner mo",
      "Compatibility score at paliwanag sa combinations, clashes, at harms sa pagitan ninyo",
      "Breakdown ng mga bagay na nagpapatibay at naglalayo sa samahan ninyo",
      "Pagsusuri ng love signs, Peach Blossom energy, at loneliness stars na dapat bantayan",
      "Shared timeline mula 2027 hanggang 2029 na may best at careful months together",
      "Couple charm pair na babagay sa pinagsamang elemento ninyong dalawa",
      "Personal love direction ng bawat isa para sa kwarto",
      "Private PDF report na ipapadala sa WhatsApp"
    ]
  },
  {
    "price": "₱1,500",
    "name": "Full Reading and Cure Plan",
    "why": "Pinaka-sulit ito kung gusto mo ng kumpletong blueprint ng buhay mo sa tatlong main areas (love, pera, at career) kasama ang konkretong Feng Shui adjustments sa bahay.",
    "description": "Pinagsasama ng package na ito ang month-by-month 2027 calendar, long-term outlook hanggang 2029, at Qi Men strategy para sa career at pera. Bukod sa pagbabasa ng kapalaran, bibigyan ka rin nito ng eksaktong home cure plan (kama, mesa, pinto, at pampaswerte) at charm set para aktibong pagaanin ang mga friction sa chart mo.",
    "features": [
      "Lahat ng nasa ₱300 Private Reading",
      "Full breakdown ng tatlong pangunahing topic: love, pera, at career",
      "Month-by-month guide para sa buong 2027 (January hanggang December) kasama ang mga swerteng araw at araw na dapat iwasan",
      "Long-term outlook hanggang 2029 para mapaghandaan ang susunod na shift sa luck cycle mo",
      "Qi Men Dun Jia insight para sa career at pera para sa mas tamang diskarte",
      "Personalised home cure plan para sa kama, work desk o mesa, main door, at 2027 annual areas",
      "Kumpletong charm set at elemental remedies para sa bawat issue o clash na makikita sa chart mo",
      "Detailed PDF reading and cure guide na ipapadala sa WhatsApp"
    ]
  },
  {
    "price": "₱2,000",
    "name": "VIP Consult",
    "why": "Dinisenyo ito para sa mga may malalaking desisyon sa 2027 (tulad ng negosyo, paglipat, o kontrata) na gusto ng direktang usapan at personal na gabay habang ina-apply ang mga tips.",
    "description": "Bukod sa lahat ng nasa Full Reading and Cure Plan, makakausap mo ako nang direkta sa isang 30-minute call para masagot lahat ng tanong mo. May kasama ring isang high-value add-on, advanced timing at remedies para mapagaan ang mabibigat na buwan, at 30 araw na WhatsApp support para hindi ka mangapa pagkatapos ng session.",
    "features": [
      "Lahat ng nasa ₱1,500 Full Reading and Cure Plan",
      "30-minute one-on-one call para direktang pag-usapan ang chart mo at masagot agad ang mga tanong mo",
      "Isang special add-on na pwede mong piliin: couple compatibility check, family chart overview, o date selection (best dates) para sa pagbubukas ng negosyo, paglipat ng bahay, o pirmahan ng kontrata",
      "Advanced timing check at strategic remedies para mapagaan ang mabibigat na buwan o taon",
      "30 days na follow-up questions sa WhatsApp pagkatapos ng call",
      "Kumpletong PDF package na ipapadala sa WhatsApp"
    ]
  }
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
    <main className={`${styles.page} ${displayFont.variable} ${bodyFont.variable}`} lang="fil">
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
                <a className={styles.whatsappLink}
                  href={contact.whatsappUrl('Hi JR! Gusto ko sanang mag-inquire tungkol sa private reading.')}
                  target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                  {contact.whatsappDisplay}
                </a>
                <p className={styles.contactDetail}>I-tap ang number para mag-message. Private reading at PDF delivery.</p>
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
                {/* All detail is visible on mobile, without accordions or package actions. */}
                <div className={styles.packageBody}>
                  <div className={styles.overview}>
                    <h4 className={styles.subheading} lang="en">Why choose this?</h4>
                    <p className={styles.introduction}>{item.why}</p>
                    <h4 className={styles.subheading} lang="en">Features and Benefits</h4>
                    <p className={styles.introduction}>{item.description}</p>
                  </div>
                  <div className={styles.inclusions}>
                    <h4 className={styles.subheading} lang="en">{"What's Included"}</h4>
                    <ol className={styles.features}>
                      {item.features.map(feature => <li key={feature}>{feature}</li>)}
                    </ol>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.instructions} aria-labelledby="how-title">
          <h2 id="how-title">Paano umorder?</h2>
          <ol className={styles.steps}>
            <li>Piliin ang reading package na gusto mo.</li>
            <li>Ihanda ang kumpletong pangalan, gender, date of birth, exact time of birth (kung alam), place of birth, at ang tanong o topic mo.</li>
            <li>I-send ang details sa WhatsApp para makuha ang schedule at confirmation.</li>
            <li>Matatanggap mo ang private PDF reading mo sa WhatsApp ayon sa napagkasunduang oras.</li>
          </ol>
          <p className={styles.paymentNote}><strong>Magbayad sa GCash kapag confirmed na.</strong> I-check ang account name at halaga bago mag-send. Ipadala ang birth details at payment confirmation sa private chat lamang; huwag ibahagi ang OTP, PIN, o password.</p>
          <p className={styles.reminder}><strong>Paalala:</strong> Optional lang ang mga paid packages. Free pa rin ang reading sa pila tuwing live natin. Ang mga readings na ito ay gabay para sa personal awareness, planning, at reflection.</p>
        </section>
        <footer className={styles.footer}>
          <p>Ang BaZi at Feng Shui readings ay tradisyonal na gabay para sa personal na pagninilay, hindi garantiya ng mangyayari o kapalit ng propesyonal na payo.</p>
          <p>JRV</p>
        </footer>
      </div>
    </main>
  );
}
