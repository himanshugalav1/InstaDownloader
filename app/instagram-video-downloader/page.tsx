import type { Metadata } from "next";
import { DownloaderPage } from "@/components/DownloaderPage";

export const metadata: Metadata = {
  title: "Instagram Video Downloader – Download IG Videos in HD Free",
  description:
    "Download any Instagram video post in HD quality for free. No watermark, no login, works on all devices.",
  alternates: { canonical: "/instagram-video-downloader" },
};

export default function VideoDownloaderPage() {
  return (
    <DownloaderPage
      canonicalPath="/instagram-video-downloader"
      h1="Instagram Video Downloader — Save Any IG Video in HD"
      intro="Instagram hosts millions of video posts — product demos, tutorials, travel clips, music videos, and much more. If you've ever wanted to save a video to watch later without an internet connection, archive content you love, or reference a tutorial offline, InstaDown's Instagram Video Downloader is the easiest solution. It supports all types of Instagram video posts, including feed videos, IGTV, and video carousels. Just paste the post URL, and we'll resolve the direct media link so you can download the original file in full HD — no watermarks, no login, and no software to install. Works on any browser, on any device."
      steps={[
        {
          title: "Find the video on Instagram",
          desc: "Locate the video post on Instagram you want to download — in your feed, on a profile, or by searching.",
        },
        {
          title: "Copy the post link",
          desc: "On mobile: tap the ⋯ menu on the post → 'Copy Link'. On desktop: click the ⋯ on the post or copy the URL from your browser's address bar.",
        },
        {
          title: "Paste it into InstaDown",
          desc: "Head back here and paste the link into the input field at the top of this page.",
        },
        {
          title: "Click Download",
          desc: "Hit the Download button and wait a moment for the media to resolve. You'll see a preview thumbnail and the available download options.",
        },
        {
          title: "Save the video",
          desc: "Click the Download button next to the MP4 file to save it directly to your device in its original HD quality.",
        },
      ]}
      faqs={[
        {
          q: "What types of Instagram videos can I download?",
          a: "InstaDown supports feed videos, IGTV, Reels, and video slides within carousels. Just paste the post URL regardless of the video type.",
        },
        {
          q: "Why is my downloaded video low quality?",
          a: "The quality depends on the original upload. We always fetch the highest resolution available on Instagram's servers. If the original upload was low resolution, so will be the download.",
        },
        {
          q: "Can I download IGTV videos?",
          a: "Yes. IGTV URLs (instagram.com/tv/...) are fully supported. Just paste the IGTV link and download as normal.",
        },
        {
          q: "Do I need to install any software or extension?",
          a: "No. InstaDown is a web-based tool. Open it in any browser — Chrome, Safari, Firefox, Edge — and it works immediately with no installation.",
        },
        {
          q: "Is there a file size limit?",
          a: "No. InstaDown streams the file directly from Instagram's CDN to your device, so there's no file size restriction on our end.",
        },
      ]}
      related={[
        { href: "/instagram-reels-downloader", label: "Reels Downloader" },
        { href: "/instagram-carousel-downloader", label: "Carousel Downloader" },
        { href: "/blog/how-to-save-instagram-photos-hd", label: "Save media in HD quality" },
      ]}
    />
  );
}
