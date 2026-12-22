import type { Metadata } from "next";
import Link from "next/link";
import LegalDocumentPage from "../components/legal-document-page";

export const metadata: Metadata = {
  title: "Terms of Service · buds",
  description: "Terms of service for Buds, the friendship health tracker.",
};

const LAST_UPDATED = "December 21, 2026";
const SUPPORT_EMAIL = "buds@JEN-JPEG.COM";

function EmailLink() {
  return <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
}

const intro = (
  <p>
    These Terms of Service (&quot;Terms&quot;) cover the Buds mobile app
    (&quot;Buds&quot;), operated by JPEG DEV LLC (&quot;we,&quot;
    &quot;us,&quot; or &quot;our&quot;). By using Buds, you agree to these
    Terms.
  </p>
);

const TERMS_SECTIONS = [
  {
    id: "the-service",
    title: "1. What Buds is",
    content: (
      <>
        <p>
          Buds is a playful friendship health tracker for personal use. You
          plant friends as buds, keep track of staying in touch, set plans and
          reminders, and optionally save notes or contact details you type in
          yourself.
        </p>
        <p>
          There&apos;s no account or login. Your garden lives on your device.
          Buds is a gentle reminder tool, not therapy, medical advice, or a
          guarantee about your relationships. Buds is not directed at children
          under 13 (or the equivalent minimum age in your region).
        </p>
        <p>
          We may update features over time, or pause or stop parts of Buds if we
          need to. If a paid feature you bought is discontinued, refunds follow
          the App Store or Google Play rules.
        </p>
      </>
    ),
  },
  {
    id: "your-data",
    title: "2. Your garden and data",
    content: (
      <>
        <p>
          You own what you enter into Buds. Only add information you&apos;re
          comfortable keeping on your device. Use Buds for personal, lawful
          purposes.
        </p>
        <p>
          Because everything is local, please export or back up your garden to
          preserve your data. We can&apos;t restore it after you clear data,
          uninstall, switch phones, or hit a device issue.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "3. Our name, art, and software",
    content: (
      <p>
        Buds&apos; name, artwork, design, and software belong to JPEG DEV LLC.
        You get a personal license to use the app; these Terms don&apos;t
        transfer ownership to you. These Terms do not grant you any right to
        use our name, logos, or branding except as needed to run the app.
      </p>
    ),
  },
  {
    id: "paid-features",
    title: "4. Buds Pro, trials, and purchases",
    content: (
      <>
        <p>
          Buds has a free tier. Buds Pro unlocks extra features described in the
          app and on the App Store or Google Play listing. Prices are shown on
          the paywall and in the store listing.
        </p>
        <p>
          <strong>Annual subscription.</strong> Buds Pro annual auto-renews
          yearly through Apple or Google. Eligible new subscribers get a 14-day
          free trial. When the trial ends, the yearly plan starts and renews
          unless you cancel at least 24 hours before the trial or current period
          ends. Your store account is charged at purchase confirmation, or when
          the trial ends if you didn&apos;t cancel.
        </p>
        <p>
          <strong>Lifetime purchase.</strong> Buds Pro lifetime is a one-time
          lifetime purchase that includes all Pro features. It doesn&apos;t
          renew and isn&apos;t a subscription.
        </p>
        <p>
          <strong>Cancel.</strong> Cancel an annual plan in your Apple ID or
          Google Play subscription settings, or via Manage subscription in Buds
          Settings while annual Pro is active. Deleting the app does not cancel
          a subscription. After you cancel, Pro stays on until the trial or paid
          period ends, then Pro features lock.
        </p>
        <p>
          <strong>Restore.</strong> Buds has no login, so Pro is tied to the
          Apple or Google account that bought it. If you reinstall Buds or
          switch devices, open Settings and tap Restore purchases while signed
          into that same store account to unlock Pro again.
        </p>
        <p>
          <strong>Refunds.</strong> Apple and Google handle refunds under their
          own rules. We can&apos;t issue store refunds ourselves. Purchases go
          through Apple or Google; RevenueCat helps the app confirm Pro status.
          Store terms also apply.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "5. Privacy",
    content: (
      <p>
        Details on how information is handled, including that your garden stays
        on your device, are in our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "disclaimer-and-liability",
    title: "6. As-is and liability",
    content: (
      <>
        <p>
          Buds is provided &quot;as is.&quot; To the fullest extent allowed by
          law, we don&apos;t promise it will always work perfectly or that you
          won&apos;t lose local data.
        </p>
        <p>
          To the fullest extent allowed by law, JPEG DEV LLC isn&apos;t liable
          for indirect or consequential damages, or for lost data, profits, or
          goodwill from using Buds. If we are liable, the most we owe is what
          you paid us for Buds in the prior twelve months (or $0 if you only
          used the free app).
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "7. Changes",
    content: (
      <p>
        We may update these Terms. The &quot;Last updated&quot; date will
        change when we do. Continuing to use Buds after an update means you
        accept the new Terms. Bigger product changes (like accounts or cloud
        sync) will get an update here too.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "8. Governing law",
    content: (
      <p>
        These Terms are governed by the laws of the State of Washington, USA.
        If one part can&apos;t be enforced, the rest still applies.
      </p>
    ),
  },
  {
    id: "contact",
    title: "9. Contact",
    content: (
      <p>
        Questions about these Terms? Email <EmailLink />.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalDocumentPage
      title=".✦ ݁˖ terms of service ⋆˚✿˖°"
      description="Terms for using the Buds mobile app."
      lastUpdated={LAST_UPDATED}
      intro={intro}
      sections={TERMS_SECTIONS}
    />
  );
}
