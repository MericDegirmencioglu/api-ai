import FeedClient from "@/components/FeedClient";
import { feedPosts, stories } from "@/lib/feed-data";

export const metadata = {
  title: "Akış — api.ai",
  description: "Toplulukça api.ai ile üretilen görsel ve videolar.",
};

export default function AkisPage() {
  return <FeedClient posts={feedPosts} stories={stories} />;
}
