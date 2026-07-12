import type { Metadata } from "next";
import { DownloaderPage } from "@/components/DownloaderPage";

export const metadata: Metadata = {
  title: "Instagram Reels Downloader – Save Reels in HD Without Watermark",
  description:
    "Download Instagram Reels for free in HD quality. No watermark, no login required. Works on iPhone, Android, and PC.",
  alternates: { canonical: "/instagram-reels-downloader" },
};

export default function ReelsDownloaderPage() {
  return (
    <DownloaderPage
      canonicalPath="/instagram-reels-downloader"
      h1="Instagram Reels Downloader — Save Reels in HD"
      intro="Instagram Reels have become one of the most popular short-form video formats on the internet, offering creative clips from creators, brands, and everyday users. Whether you want to save a funny reel to watch offline, archive your own content, or build a swipe file of inspiring creative work, InstaDown's Instagram Reels Downloader makes it effortless. Simply copy the Reel's URL from the Instagram app or website, paste it below, and receive the original HD video file — no watermark, no compression, no login required. It works on all devices including iPhone, Android, Mac, and Windows."
      steps={[
        {
          title: "Open the Reel on Instagram",
          desc: "Navigate to the Reel you want to save on the Instagram app or instagram.com.",
        },
        {
          title: "Copy the Reel link",
          desc: "Tap the three-dot menu (⋯) on the Reel and select 'Copy Link'. On desktop, right-click the post and copy the URL from your browser.",
        },
        {
          title: "Paste the link above",
          desc: "Come to this page and paste the copied link into the input field at the top.",
        },
        {
          title: "Preview and download",
          desc: "Click the Download button. Your Reel will appear as a preview — tap the download button next to the video file to save it in HD.",
        },
        {
          title: "Find it in your downloads",
          desc: "The file saves to your device's Downloads folder (or Photos on iPhone after choosing 'Save Video').",
        },
      ]}
      faqs={[
        {
          q: "Can I download Reels without losing quality?",
          a: "Yes. InstaDown fetches the original file stored on Instagram's servers at the highest available resolution — typically 1080p for most Reels.",
        },
        {
          q: "Does downloading Instagram Reels add a watermark?",
          a: "No. Unlike Instagram's own native save feature, which adds a watermark when you share a Reel, InstaDown downloads the raw video file with no modifications.",
        },
        {
          q: "Can I download Reels on my iPhone?",
          a: "Yes. Open Safari, paste the Reel URL, tap Download, then long-press the downloaded video and choose 'Save to Photos'.",
        },
        {
          q: "Why does it say 'This content is private'?",
          a: "You can only download Reels from public accounts. If the creator has a private account, you won't be able to access the content without following them — and InstaDown can only process publicly accessible URLs.",
        },
        {
          q: "Can I download Reels in audio-only format?",
          a: "Currently InstaDown downloads the full video file (MP4). You can extract the audio from the downloaded file using a free tool like VLC or Audacity.",
        },
      ]}
      related={[
        { href: "/instagram-video-downloader", label: "Video Downloader" },
        { href: "/instagram-story-downloader", label: "Story Downloader" },
        { href: "/blog/how-to-download-instagram-reels", label: "Step-by-step guide" },
      ]}
    />
  );
}
