import type { Metadata } from "next";
import { DownloaderPage } from "@/components/DownloaderPage";

export const metadata: Metadata = {
  title: "Instagram Story Downloader – Save Stories Before They Disappear",
  description:
    "Download Instagram Stories (photos and videos) before they expire in 24 hours. Free, anonymous, no login needed.",
  alternates: { canonical: "/instagram-story-downloader" },
};

export default function StoryDownloaderPage() {
  return (
    <DownloaderPage
      canonicalPath="/instagram-story-downloader"
      h1="Instagram Story Downloader — Save Stories Before They Expire"
      intro="Instagram Stories disappear after 24 hours, making it easy to miss content you wanted to save. Whether it's a behind-the-scenes moment from a creator you follow, a time-sensitive offer from a brand, or your own Story that you want to back up before it's gone, InstaDown's Instagram Story Downloader gives you a quick way to save them. Paste the Story URL — found in the browser when viewing stories on desktop, or via the share option on mobile — and download the photo or video immediately. The tool is completely free, anonymous, and requires no login or Instagram account access."
      steps={[
        {
          title: "View the Story on Instagram desktop",
          desc: "Open instagram.com in a browser and navigate to the Story you want to save. Stories are easiest to access by URL on desktop.",
        },
        {
          title: "Copy the Story URL",
          desc: "Copy the URL from your browser's address bar while the Story is open (it looks like instagram.com/stories/username/storyid/).",
        },
        {
          title: "Paste the URL into InstaDown",
          desc: "Come back to this page and paste the URL into the field at the top.",
        },
        {
          title: "Download the Story",
          desc: "Click Download. The story media will be resolved — select the image or video download option.",
        },
        {
          title: "Save before it expires",
          desc: "Download immediately — Stories are only available for 24 hours so don't wait.",
        },
      ]}
      faqs={[
        {
          q: "Can I download Stories anonymously without the creator knowing?",
          a: "InstaDown accesses publicly available story URLs and does not interact with Instagram as a logged-in user, so the creator won't receive a view notification from InstaDown. However, always respect creators' privacy.",
        },
        {
          q: "Can I download Stories from private accounts?",
          a: "No. Only Stories from public accounts are accessible without logging in. Private account Stories are not accessible through InstaDown.",
        },
        {
          q: "How do I get the URL of an Instagram Story?",
          a: "On desktop (instagram.com), open the Story and copy the URL from your browser's address bar. On mobile, tap the ⋯ menu while viewing the Story and select 'Copy Link'.",
        },
        {
          q: "Can I save Stories that have already expired?",
          a: "No. Once a Story expires after 24 hours, it's removed from Instagram's servers and cannot be retrieved.",
        },
        {
          q: "Do you support Story Highlights?",
          a: "Story Highlights are permanently visible on a profile and can be downloaded the same way — just copy the Highlight story URL and paste it here.",
        },
      ]}
      related={[
        { href: "/instagram-reels-downloader", label: "Reels Downloader" },
        { href: "/instagram-photo-downloader", label: "Photo Downloader" },
        { href: "/blog/instagram-story-downloader-guide", label: "Story downloader guide" },
      ]}
    />
  );
}
