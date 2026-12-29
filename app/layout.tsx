import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { CurrencyProvider } from "@/components/site/currency";
import { JsonLd } from "@/components/site/json-ld";
import { SkipLink } from "@/components/site/skip-link";
import { siteName, siteUrl } from "@/lib/data";
import { organizationLd, webSiteLd } from "@/lib/seo";
import "./globals.css";

// The generated @theme inline maps --font-sans → var(--font-sans), so the
// next/font variable has to be named --font-sans, not --font-geist-sans.
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// The heading half of the pairing, and the third and last face in the
// template. Three is the whole list on purpose: every face declared here is a
// face preloaded on every route, so a fourth costs every page that never draws
// it. All three come through `next/font`, which downloads and self-hosts them
// at build time, so there is nothing to fetch and no request to Google.
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

// The root fallback. Every route that matters exports its own, so this is what
// an unnamed route inherits rather than what the home page shows.
export const metadata: Metadata = {
  // Every relative URL below this point — a canonical, an `og:url`, a sitemap
  // entry — is resolved against this. Without it Next throws on the first
  // relative one, which is the error that says out loud what the field is for:
  // a path is not an address, and a crawler is the reader who cannot supply
  // the missing half.
  metadataBase: new URL(siteUrl),
  title: {
    // The template appends the site name to every *child* segment's title, so
    // nineteen pages stopped typing `· Saal` at the end of their own. It does
    // not apply to the title written here, which is why `default` exists and
    // has to carry the suffix itself.
    default: `${siteName} — checked tutors, online or at your table`,
    template: `%s · ${siteName}`,
  },
  description:
    "A US marketplace for checked tutors, online or at your table. Meet one free for thirty minutes before you pay for anything.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // next-themes writes the mode class onto <html> before React hydrates,
      // so the server's markup and the client's differ by exactly that one
      // attribute, on purpose.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      {/* The currency provider wraps everything, header and footer included,
          because <Money> is used in all three and one provider is what makes
          them agree. */}
      <body className="min-h-full flex flex-col">
        {/* Opens light whatever the visitor's system says, and remembers the
            header toggle once pressed. To follow the system setting instead,
            set `defaultTheme="system"` and drop `enableSystem={false}`. */}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* First focusable thing in the document, and it has to be: the
              header below carries two mega menus, six links and a counter,
              and a keyboard is otherwise nineteen tab stops from the content
              on every route. Invisible until it takes focus. */}
          <SkipLink />
          <CurrencyProvider>{children}</CurrencyProvider>
          {/* The two site-wide objects, mounted here so they are on every
              route. Every other schema on this site points an `@id` at one of
              them — an article at its publisher, an offer at its provider —
              and a reference to something the page never published resolves
              to nothing. */}
          <JsonLd schema={[organizationLd(), webSiteLd()]} />
        </ThemeProvider>
      </body>
    </html>
  );
}
