import type { Metadata } from "next";
import { DownloaderPage } from "@/components/DownloaderPage";

export const metadata: Metadata = {
  title: "Instagram Photo Downloader – Save IG Photos in Full HD Quality",
  description:
    "Download Instagram photos in full resolution without quality loss. Free, no watermark, no login required.",
  alternates: { canonical: "/instagram-photo-downloader" },
};

export default function PhotoDownloaderPage() {
  return (
    <DownloaderPage
      canonicalPath="/instagram-photo-downloader"
      h1="Instagram Photo Downloader — Save IG Photos in Full Resolution"
      intro="Instagram compresses photos when viewed in-app, but the original high-resolution file is still stored on their servers. InstaDown's Instagram Photo Downloader fetches that original file, giving you the sharpest possible version of any public photo. Whether you're a photographer wanting to save reference shots, a designer building a mood board, or simply want to preserve a memory in full quality, this tool makes it instant. No apps to install, no sign-in required — just paste the photo's Instagram URL and download the full-resolution JPEG directly to your device. Works on iPhone, Android, and all desktop browsers."
      steps={[
        {
          title: "Open the photo on Instagram",
          desc: "Go to the Instagram post containing the photo you want to download.",
        },
        {
          title: "Copy the post link",
          desc: "Tap the ⋯ menu and select 'Copy Link', or copy the URL from your browser's address bar on desktop.",
        },
        {
          title: "Paste the link below",
          desc: "Return to InstaDown and paste the URL into the input field at the top of this page.",
        },
        {
          title: "Hit Download",
          desc: "Click Download and wait for the photo to be resolved. A thumbnail preview will appear.",
        },
        {
          title: "Save the image",
          desc: "Click the Download button next to the JPG option to save the full-resolution image to your device.",
        },
      ]}
      faqs={[
        {
          q: "Does InstaDown download photos in their original resolution?",
          a: "Yes. We fetch the highest resolution version stored on Instagram's CDN, which is typically the original resolution the creator uploaded.",
        },
        {
          q: "Can I download multiple photos from a carousel?",
          a: "For carousel posts (multiple images in one post), use our Carousel Downloader which will present all images for download at once.",
        },
        {
          q: "Will the photo have a watermark?",
          a: "No. The downloaded file is the raw JPEG from Instagram's servers — no watermarks, no overlays, no modification.",
        },
        {
          q: "Can I use downloaded photos for commercial purposes?",
          a: "Only if you have the rights. Instagram photos are copyrighted by their creators. Always obtain permission before using someone else's photos commercially.",
        },
        {
          q: "Why does the downloaded photo look different from what I see in-app?",
          a: "Instagram applies filters and compression in the viewing layer. The downloaded file is the stored server version, which may differ slightly from the in-app preview.",
        },
      ]}
      related={[
        { href: "/instagram-carousel-downloader", label: "Carousel Downloader" },
        { href: "/instagram-reels-downloader", label: "Reels Downloader" },
        { href: "/blog/how-to-save-instagram-photos-hd", label: "How to save in HD quality" },
      ]}
    />
  );
}
