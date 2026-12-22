import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "FAQ · buds",
  description:
    "Frequently asked questions about Buds — the friendship health tracker for web and mobile.",
};

type FaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

type FaqSection = {
  title: string;
  items: FaqItem[];
};

const SUPPORT_EMAIL = "buds@JEN-JPEG.COM";

const EMAIL_LINK_CLASS =
  "font-medium text-foreground underline decoration-health-bar-sage/60 underline-offset-2 transition hover:text-health-bar-sage";

const INLINE_LINK_CLASS = EMAIL_LINK_CLASS;

function SupportEmailLink() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className={EMAIL_LINK_CLASS}>
      {SUPPORT_EMAIL}
    </a>
  );
}

const FAQ_SECTIONS: FaqSection[] = [
  {
    title: "About Buds",
    items: [
      {
        id: "what-is-buds",
        question: "What is Buds?",
        answer: (
          <>
            Buds is a playful friendship health tracker meant to help you be
            more intentional about the relationships you care about. You plant
            each friend as a flower bud and keep them healthy by staying in
            touch. Health slowly fades when you go too long without connecting,
            and you can log chats, calls, and in-person visits to bring it back
            up.
          </>
        ),
      },
      {
        id: "health-scores",
        question: "What do the flowers and health scores mean?",
        answer:
          "Each bud has a health score from 0–100. Health decreases a little each day based on how often you want to see that friend (about 25% per full interval with no care). Watering, calling, and in-person visits raise health back up. Wilting flowers are a gentle reminder to reach out and maintain that relationship.",
      },
      {
        id: "is-buds-free",
        question: "Is Buds free?",
        answer: (
          <>
            The Buds website at{" "}
            <Link href="/" className={INLINE_LINK_CLASS}>
              flower-buds.vercel.app
            </Link>{" "}
            is free to use in your browser. The mobile app is free to download.
            Core garden features stay free. Buds Pro unlocks premium flowers,
            home-screen widgets, friend groups, and the plans calendar. You can
            buy Pro as an annual subscription or a lifetime purchase.
          </>
        ),
      },
      {
        id: "buds-pro-trial",
        question: "How does the Buds Pro trial and subscription work?",
        answer:
          "The annual plan includes a 14-day free trial for eligible new subscribers. When the trial ends, the annual subscription starts and renews until you cancel. Lifetime is a one-time purchase and does not renew. The paywall shows the current price before you buy.",
      },
      {
        id: "cancel-restore-pro",
        question: "How do I cancel or restore Buds Pro?",
        answer:
          "Cancel an annual subscription in your Apple ID or Google Play subscription settings. Settings → Buds Pro also has Manage subscription while annual is active. Deleting the app does not cancel a subscription. To restore, open Settings → Buds Pro → Restore purchases on the same App Store or Play account that bought Pro.",
      },
      {
        id: "account-required",
        question: "Do I need an account?",
        answer:
          "No. Buds does not require a login. Your garden lives on your device. You can export an app backup if you want a copy.",
      },
      {
        id: "feature-request",
        question: "Can you add a new feature?",
        answer: (
          <>
            No guarantees, but we&apos;re always open to feedback on how to
            improve Buds. Use Settings → Feedback in the mobile app, or email us
            at <SupportEmailLink />.
          </>
        ),
      },
      {
        id: "flower-request",
        question: "Can you add a new flower type?",
        answer: (
          <>
            New flower types are added over time for Buds Pro. Request one in
            Settings → Feedback, or email us at <SupportEmailLink />.
          </>
        ),
      },
    ],
  },
  {
    title: "Data and privacy",
    items: [
      {
        id: "where-is-data-stored",
        question: "Where is my data stored?",
        answer:
          "Your garden stays on your device. The website saves data in your browser's local storage. The mobile app saves data locally on your phone. We do not upload friend names, notes, or contact details to Buds servers. If you buy Buds Pro, Apple or Google processes payment and RevenueCat receives purchase data so the app can unlock Pro.",
      },
      {
        id: "contacts-calendar",
        question: "Does Buds read my phone contacts or calendar?",
        answer:
          "No. You enter friend names and contact details yourself. Buds does not access your address book, system calendar, or photo library. The plans calendar in the app is built from plans you create in Buds.",
      },
      {
        id: "sell-data-ads",
        question: "Does Buds sell my data or show ads?",
        answer:
          "No. Buds does not sell your personal information and does not show third-party ads.",
      },
      {
        id: "other-users-see-friends",
        question: "Can other Buds users see my friends?",
        answer:
          "No. There is no server that lets users see each other's gardens. Data is stored on your device.",
      },
      {
        id: "export-privacy",
        question: "What is in an app backup?",
        answer:
          "An exported app backup is a JSON file with your buds, friend groups, settings, names, contact details, notes, and plans. Anyone who gets the file can read it. Keep it somewhere you trust.",
      },
      {
        id: "delete-data",
        question: "How do I delete my data?",
        answer: (
          <>
            Delete individual buds in the app, use Clear all data in Settings,
            or uninstall the app. Uninstalling removes the local garden from
            that device. It does not cancel Buds Pro. See our{" "}
            <Link href="/privacy" className={INLINE_LINK_CLASS}>
              privacy policy
            </Link>{" "}
            for more detail.
          </>
        ),
      },
    ],
  },
  {
    title: "Using the mobile app",
    items: [
      {
        id: "data-import",
        question: "Can I import my data from the website to the mobile app?",
        answer:
          'Yes. On the website, click "edit" and copy the full JSON. In the mobile app, open Settings → Import from website and paste the entire JSON array. Buds with IDs you already have are skipped; new buds are added. Website JSON cannot restore friend groups or app settings. Use an app backup for that.',
      },
      {
        id: "app-backup",
        question: "How do I back up or move my garden to a new phone?",
        answer:
          "In Settings, use Export app backup to save or copy a JSON file. On the new phone, use Restore app backup. Restore replaces the garden on that device. Export before you uninstall or switch phones. We cannot recover a garden we never received.",
      },
      {
        id: "water-fertilize-call",
        question: 'What is "water" vs "sun" vs "fertilize"?',
        answer: (
          <>
            <strong>Water</strong> means you chatted with that bud this week or
            had a small interaction. <strong>Sun</strong> is for logging phone
            or video calls. <strong>Fertilize</strong> is for in-person
            hangouts, which boosts bud health the most.
          </>
        ),
      },
      {
        id: "notification-permission",
        question: "Why does Buds need notification permission?",
        answer:
          "Buds can send local reminders of plans with your buds, or important dates coming up. Notifications are scheduled on your device when you use the app. They are not sent from a Buds server. Reminder text may include friend names.",
      },
      {
        id: "home-screen-widget",
        question: "What appears on the home screen widget?",
        answer:
          "Home-screen widgets are a Buds Pro feature on iOS and Android. They show a snapshot of your garden: friends, health, and plans or important dates today. The displayed buds are the first buds in your garden, which you can reorder in the app. If Pro is not active, the widget does not show garden data.",
      },
    ],
  },
  {
    title: "Troubleshooting",
    items: [
      {
        id: "invalid-json",
        question: 'Import says "Invalid JSON" — what should I copy?',
        answer: (
          <>
            For a website import, copy the <strong>entire</strong> export from
            the website JSON editor. It should start with <code>[</code> and end
            with <code>]</code>. Partial copies, trailing commas, or edited
            fragments will fail. If you see &quot;Wrong format,&quot; the paste
            is valid JSON but not a bud array. App backups use Restore app
            backup, not Import from website.
          </>
        ),
      },
      {
        id: "lost-data-reinstall",
        question: "I lost my data, can you recover it?",
        answer:
          "Your garden lives on your device, so we cannot restore it from our side. If you exported a website JSON or an app backup, you can import or restore that file. Device backups such as iCloud Backup may also include app data, depending on your OS settings.",
      },
      {
        id: "contact-support",
        question: "How do I contact support?",
        answer: (
          <>
            Use Settings → Feedback in the mobile app, or email{" "}
            <SupportEmailLink />. We&apos;ll try to get back to you as soon as
            possible.
          </>
        ),
      },
    ],
  },
  {
    title: "Legal",
    items: [
      {
        id: "privacy-policy",
        question: "Where is the privacy policy?",
        answer: (
          <>
            Read the{" "}
            <Link href="/privacy" className={INLINE_LINK_CLASS}>
              privacy policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className={INLINE_LINK_CLASS}>
              terms of service
            </Link>
            .
          </>
        ),
      },
    ],
  },
];

const LAST_UPDATED = "December 21, 2026";

export default function FaqPage() {
  return (
    <main className="mx-auto w-[90%] max-w-4xl px-2 pb-16 pt-4 sm:px-6 sm:pt-6">
      <article className="rounded-xl border border-neutral-200 bg-white p-5 shadow-lg sm:p-8">
        <header className="border-b border-neutral-100 pb-5">
          <h1 className="text-[1.75rem] font-bold leading-snug text-secondary-foreground sm:text-[2rem]">
            frequently asked questions ✿
          </h1>
          <p className="mt-3 font-pangolin text-[1.05rem] leading-snug text-foreground sm:text-[1.15rem]">
            Last updated {LAST_UPDATED}.
          </p>
        </header>

        <div className="mt-6 space-y-10">
          {FAQ_SECTIONS.map((section) => (
            <section
              key={section.title}
              aria-labelledby={`faq-section-${section.title}`}
            >
              <h2
                id={`faq-section-${section.title}`}
                className="text-[1.35rem] font-semibold text-secondary-foreground sm:text-[1.5rem]"
              >
                {section.title}
              </h2>
              <div className="mt-4 space-y-0">
                {section.items.map((item) => (
                  <details
                    key={item.id}
                    id={item.id}
                    className="group scroll-mt-28 border-t border-neutral-100 first:border-t-0"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-3 py-5 font-pangolin text-[1.1rem] font-medium leading-snug text-foreground transition hover:text-health-bar-sage sm:text-[1.2rem] [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden
                        className="mt-0.5 h-5 w-5 shrink-0 text-neutral-400 transition group-open:rotate-180"
                        fill="currentColor"
                      >
                        <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
                      </svg>
                    </summary>
                    <div className="pb-5 font-pangolin text-[1.05rem] leading-relaxed text-foreground/95 sm:text-[1.1rem]">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-10 space-y-4 border-t border-neutral-100 pt-5 text-[0.95rem] text-neutral-500 sm:text-[1rem]">
          <p className="font-pangolin text-foreground/80">
            See also{" "}
            <Link href="/faq" className={INLINE_LINK_CLASS}>
              FAQ
            </Link>
            ,{" "}
            <Link href="/privacy" className={INLINE_LINK_CLASS}>
              privacy policy
            </Link>
            , and{" "}
            <Link href="/terms" className={INLINE_LINK_CLASS}>
              terms of service
            </Link>
            .
          </p>
          <p>
            built & illustrated with ✿ by{" "}
            <a
              href="https://instagram.com/jen__jpeg"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground transition hover:text-health-bar-sage"
            >
              jen-jpeg
            </a>
          </p>
        </footer>
      </article>
    </main>
  );
}
