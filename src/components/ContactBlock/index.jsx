import s from './ContactBlock.module.css';

export default function ContactBlock() {
  return (
    <section className={s.section}>
      <h2 className={s.h2}>Contact</h2>

      <div className={s.grid}>
        <div className={s.card}>
          <div className={s.label}>Phone</div>
          <a className={s.value} href="tel:+499999999999">+49 999 999 99 99</a>
        </div>

        <div className={s.card}>
          <div className={s.label}>Socials</div>
          <div className={s.socials}>
            <a className={s.social} href="#" aria-label="Instagram">IG</a>
            <a className={s.social} href="#" aria-label="WhatsApp">WA</a>
          </div>
        </div>

        <div className={s.card}>
          <div className={s.label}>Address</div>
          <div className={s.value}>Linkstraße 2, 8 OG, 10785, Berlin, Deutschland</div>
        </div>

        <div className={s.card}>
          <div className={s.label}>Working Hours</div>
          <div className={s.value}>24 hours a day</div>
        </div>
      </div>

      <div className={s.mapWrap}>
        <iframe
          className={s.map}
          title="map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Linkstraße%202,%2010785%20Berlin&output=embed"
        />
      </div>
    </section>
  );
}
