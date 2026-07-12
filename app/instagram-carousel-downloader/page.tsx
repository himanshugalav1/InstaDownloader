import type { Metadata } from "next";
import { DownloaderPage } from "@/components/DownloaderPage";

export const metadata: Metadata = {
  title: "Instagram Carousel Downloader – Download All Slides at Once",
  description:
    "Download all photos and videos from Instagram carousel posts in one click. Free, HD quality, no watermark.",
  alternates: { canonical: "/instagram-carousel-downloader" },
};

export default function CarouselDownloaderPage() {
  return (
    <DownloaderPage
      canonicalPath="/instagram-carousel-downloader"
      h1="Instagram Carousel Downloader — Download All Slides at Once"
      intro="Instagram carousel posts can contain up to 10 photos or videos in a single swipeable post. Saving each slide individually from the app is tedious and often only saves a compressed version. InstaDown's Instagram Carousel Downloader solves this by fetching all slides from a carousel post at once — every photo and video, in their original HD resolution, presented for download individually. Ideal for saving tutorial series, product galleries, photo essays, or any multi-image post you want to keep. Just paste the carousel post URL and all available media will appear for download, no login needed."
      steps={[
        {
          title: "Find the carousel post on Instagram",
          desc: "Locate the carousel post (you'll see it has multiple images indicated by the dot indicators below the image).",
        },
        {
          title: "Copy the post URL",
          desc: "Tap the ⋯ menu on the post and select 'Copy Link', or copy the URL from your browser on desktop.",
        },
        {
          title: "Paste the URL into InstaDown",
          desc: "Paste the link into the input field at the top of this page.",
        },
        {
          title: "Click Download",
          desc: "Hit the Download button. InstaDown will resolve all slides in the carousel and display them.",
        },
        {
          title: "Download each slide",
          desc: "Each photo and video in the carousel will appear with its own download button. Download as many as you need.",
        },
      ]}
      faqs={[
        {
          q: "Can I download all carousel slides at once?",
          a: "InstaDown lists all slides from the carousel with individual download buttons. You can download each one with a single click. A bulk download ZIP feature is on our roadmap.",
        },
        {
          q: "Does it support carousels with a mix of photos and videos?",
          a: "Yes. Mixed carousels — containing both photos and videos — are fully supported. Each item shows its format (JPG or MP4) so you know what you're downloading.",
        },
        {
          q: "What is the maximum number of slides in a carousel?",
          a: "Instagram allows up to 10 slides per carousel post, and InstaDown will display all of them for download.",
        },
        {
          q: "The carousel only shows one image — what happened?",
          a: "If the post URL you pasted is for a single image, not a carousel, only one image will appear. Make sure you're copying the link from a carousel post (identifiable by the ◉ indicator dots below the image).",
        },
        {
          q: "Can I download carousels from business or creator accounts?",
          a: "Yes, as long as the account is public. Business and creator account carousels are downloadable the same way as personal account posts.",
        },
      ]}
      related={[
        { href: "/instagram-photo-downloader", label: "Photo Downloader" },
        { href: "/instagram-video-downloader", label: "Video Downloader" },
        { href: "/blog/best-practices-downloading-instagram-content", label: "Responsible downloading guide" },
      ]}
    />
  );
}
