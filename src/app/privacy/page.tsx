import type { Metadata } from "next";
import Link from "next/link";
import LegalDocumentPage from "../components/legal-document-page";

export const metadata: Metadata = {
  title: "Privacy Policy · buds",
  description: "Privacy policy for Buds — the friendship health tracker.",
};

const LAST_UPDATED = "December 21, 2026";
const SUPPORT_EMAIL = "buds@JEN-JPEG.COM";

function EmailLink() {
  return <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
}

const intro = (
  <p>
    Buds is a playful friendship health tracker operated by JPEG DEV LLC
    (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). This Privacy Policy
    describes how the Buds website and mobile app handle information. In short:
    your garden stays on your device. We have no accounts or login, and we do
    not upload your friend data to Buds servers. If you buy Buds Pro, Apple or
    Google processes the payment, and RevenueCat receives purchase data so the
    app can unlock Pro.
  </p>
);

const PRIVACY_SECTIONS = [
  {
    id: "data-we-process",
    title: "1. Data we process",
    content: (
      <>
        <p>
          <strong>Information you provide.</strong> You may enter friend display
          names, relationship preferences (such as how often you want to stay in
          touch), care history (chats, calls, visits), plans, custom dates,
          notes, and contact details you type in yourself (phone, email, or
          social handles). Friend groups, notification settings, and flower
          choices are stored with that garden. This information stays on your
          device or in your browser. We do not receive it.
        </p>
        <p>
          <strong>Information from import or restore.</strong> If you paste JSON
          exported from the Buds website, or restore an app backup, that data is
          stored locally in the same categories as above. Nothing is uploaded
          during import or restore.
        </p>
        <p>
          <strong>Purchase information.</strong> If you start a Buds Pro trial,
          subscribe, or buy lifetime access, Apple or Google processes payment.
          We do not receive your card number. The app uses RevenueCat to check
          whether Pro is active. RevenueCat receives purchase and restore data,
          an anonymous app user ID, and basic technical details such as
          platform, OS version, app version, country, and locale. We do not send
          RevenueCat your friend names, notes, or contact details.
        </p>
        <p>
          <strong>Feedback you choose to send.</strong> Settings → Feedback
          opens your mail app with the subject and message you typed. If you
          send that email, we receive whatever you include. Do not paste friend
          contact details unless you want us to see them.
        </p>
        <p>
          <strong>Website usage.</strong> The Buds website uses Vercel Analytics
          and Vercel Speed Insights to understand page visits and performance.
          Those tools process technical usage data such as pages viewed, device
          or browser type, and timing. They do not receive your garden.
        </p>
        <p>
          <strong>What we do not access.</strong> Buds does not read your device
          address book, system calendar, precise location, photos, microphone, or
          automatically sync contacts.
        </p>
        <p>
          <strong>No accounts.</strong> Buds does not require a login. We do not
          create user accounts or store passwords.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "2. How we use information",
    content: (
      <>
        <p>
          Information you enter is used to run Buds on your device: to show your
          garden, calculate friendship health, schedule local reminders, display
          your plans and dates, power home-screen widgets, and open contact
          actions when you tap them.
        </p>
        <p>
          Purchase data is used to unlock Buds Pro, restore purchases, prevent
          fraud, and understand subscription status. Website analytics are used
          to keep the site working and see which pages people visit.
        </p>
        <p>
          We do not sell your data, use it for advertising, or profile you for
          ads. The mobile app does not include advertising SDKs. We do not use
          your garden for analytics.
        </p>
      </>
    ),
  },
  {
    id: "where-data-is-stored",
    title: "3. Where data is stored",
    content: (
      <>
        <p>
          On the website, your garden is stored in your browser&apos;s local
          storage. On the mobile app, it is stored in on-device app storage. A
          limited snapshot (such as friend names, flower type, health, and
          plans) may also be shared with the Buds widget on the same device so
          the widget can update. Widgets are a Buds Pro feature. If Pro is not
          active, the widget does not show garden data.
        </p>
        <p>
          Buds does not operate a cloud backup or sync service. Your
          device&apos;s own backup features (for example, iCloud Backup or
          Android backup) may include app data as part of a full device
          backup. That is controlled by your operating system, not by Buds.
        </p>
        <p>
          Purchase records live with Apple or Google and with RevenueCat, not in
          your garden file.
        </p>
        <p>
          You can delete individual buds in the app, use Clear all data in
          Settings, or uninstall the app. Uninstalling removes Buds&apos; local
          garden data from that device. It does not cancel a subscription.
        </p>
      </>
    ),
  },
  {
    id: "export-import",
    title: "4. Export, import, and backups",
    content: (
      <>
        <p>
          The website JSON editor can copy or download your garden. The mobile
          app can export an app backup that includes buds, friend groups,
          settings, names, contact details, notes, and plans. Anyone who
          receives that file can read it. Store backups somewhere you trust.
        </p>
        <p>
          Import from website adds buds from a website JSON array. Restore app
          backup replaces the garden on that device with the backup file. Both
          happen locally.
        </p>
      </>
    ),
  },
  {
    id: "purchases",
    title: "5. Purchases and RevenueCat",
    content: (
      <>
        <p>
          Buds Pro is sold through the Apple App Store or Google Play. Those
          stores handle payment and refunds under their own terms. We use{" "}
          <a
            href="https://www.revenuecat.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            RevenueCat
          </a>{" "}
          to validate receipts, keep Pro unlocked, and restore purchases.
          RevenueCat acts as a service provider for that purchase processing.
        </p>
        <p>
          Restore uses your App Store or Play account. Because Buds has no
          login, Pro follows the store account, not a Buds username.
        </p>
      </>
    ),
  },
  {
    id: "notifications-widgets",
    title: "6. Notifications and widgets",
    content: (
      <>
        <p>
          The mobile app can schedule local notifications on your device (for
          example, friendship health reminders or upcoming plans). These
          notifications are created and delivered on your device only. Buds does
          not use remote push notifications or send your reminder data to a Buds
          server.
        </p>
        <p>
          Notification text may include friend names you entered. You can turn
          notifications off in Buds Settings or in your device system settings.
        </p>
        <p>
          Home-screen widgets can show friend names, health, and plans. That
          snapshot stays on the device.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "7. Sharing and third parties",
    content: (
      <>
        <p>
          We do not sell your garden or share it with other Buds users. There is
          no social feed.
        </p>
        <p>
          You may share information yourself by exporting a backup, copying
          text, sending feedback, or opening Phone, Messages, Mail, Instagram,
          TikTok, Discord, or similar apps. Those services have their own
          privacy policies.
        </p>
        <p>
          Service providers that process data for us today are Apple or Google
          (payments and app distribution), RevenueCat (purchase status), and
          Vercel (website hosting, analytics, and performance). We may disclose
          information if required by law or to protect rights and safety.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "8. Children",
    content: (
      <p>
        Buds is not directed at children under 13 (or the equivalent minimum age
        in your region). We do not knowingly collect personal information from
        children. If you believe a child has provided information through Buds
        support channels, contact us and we will help address it.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "9. Your rights",
    content: (
      <>
        <p>
          Because garden data stays on your device, you exercise most rights in
          the app: view, edit, export, or delete buds, or uninstall Buds. For
          purchase records, use your Apple or Google account, or contact us and
          we will help with what we can access.
        </p>
        <p>
          If you are in the EU, UK, or another region with similar laws, you
          may have rights to access, correct, delete, restrict, or export
          personal data, to object to certain processing, and to complain to a
          supervisory authority. Garden processing is for providing the app you
          asked for. Optional website analytics and purchase processing are
          described above. Contact <EmailLink /> to make a request.
        </p>
      </>
    ),
  },
  {
    id: "retention-security",
    title: "10. Retention and security",
    content: (
      <>
        <p>
          Garden data stays until you delete buds, clear app data, clear
          browser storage, or uninstall. Purchase records are kept by Apple,
          Google, and RevenueCat according to their retention practices and
          legal requirements. Support emails are kept as long as needed to
          respond and keep basic records.
        </p>
        <p>
          We use reasonable safeguards, but no method of storage or
          transmission is 100% secure. Device passcodes, OS updates, and where
          you save backup files are part of keeping a local garden safe.
        </p>
      </>
    ),
  },
  {
    id: "international",
    title: "11. International processing",
    content: (
      <p>
        Garden data is not sent to Buds servers. RevenueCat, Apple, Google, and
        Vercel may process purchase, hosting, or analytics data in the United
        States or other countries where they operate.
      </p>
    ),
  },
  {
    id: "changes",
    title: "12. Changes to this policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. The &quot;Last
        updated&quot; date at the top will change when we do. If we add features
        that collect or share data differently—such as accounts, cloud sync, or
        analytics in the mobile app—we will update this policy before those
        features go live.
      </p>
    ),
  },
  {
    id: "contact",
    title: "13. Contact us",
    content: (
      <>
        <p>
          Questions about this Privacy Policy or Buds privacy practices? Email{" "}
          <EmailLink />.
        </p>
        <p>
          See also the <Link href="/faq">FAQ</Link> and{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      title=".✦ ݁˖ privacy policy ⋆˚✿˖°"
      description="How Buds handles your information on the web and in the mobile app."
      lastUpdated={LAST_UPDATED}
      intro={intro}
      sections={PRIVACY_SECTIONS}
    />
  );
}
