import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "老赖王思宇的漫画 · 真实事件改编，揭露职场内幕与各种骗局",
  description: "老赖王思宇漫画，以幽默诙谐的方式还原真实经历，揭露职场套路与各种骗局，让你在轻松一笑中看清人性与现实。",
  keywords: ["老赖", "王思宇", "沈阳", "软件开发", "沈阳衡源网络科技", "辽宁志在远方网络科技", "大连火石致远科技", "拖欠工资", "骗取项目定金"],
  alternates: {
    canonical: "https://www.llwsydgs.com/comic"
  },
  openGraph: {
    title: "老赖王思宇的漫画",
    description: "老赖王思宇，轻松一刻，在笑声中看清套路。",
    url: "https://www.llwsydgs.cn/comic",
    siteName: "老赖王思宇的故事",
    locale: "zh-CN",
    type: "website",
    images: [
      {
        url: "https://www.llwsydgs.cn/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "老赖王思宇年轻时的照片"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "老赖王思宇的漫画",
    description: "老赖王思宇，轻松一刻，在笑声中看清套路。",
    images: ["https://www.llwsydgs.cn/opengraph-image.png"],
  }
};

export default function ComicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-screen bg-thirdbackground">
      {children}
    </div>
  );
}
