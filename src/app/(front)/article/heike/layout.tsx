import type { Metadata } from "next";
import ArticleLayoutShell from "../article-layout-shell";
import ArticleJsonLd from "@/components/article-json-ld";

export const metadata: Metadata = {
  title: "王思宇派黑客奇袭我网站服务器全程 · CPU飙升、系统后门与文件篡改",
  description: "2025年12月初，《老赖王思宇的故事》网站遭遇王思宇雇佣的黑客攻击，服务器受到异常冲击，令人始料未及。这一事件也从侧面反映出王思宇对该网站的关注程度。",
  authors: [{ name: "高勃" }],
  keywords: [
    "黑客",
    "攻击服务器",
    "网站",
    "奇袭",
    "电诈",
    "电信诈骗"
  ],
  alternates: {
    canonical: "https://www.llwsydgs.com/article/heike"
  },
  openGraph: {
    title: "王思宇派黑客奇袭我网站服务器全程",
    description: "在2025年12月初，王思宇竟然派黑客奇袭了《老赖王思宇的故事》网站，这是出乎意料的，可见王思宇的重视程度。",
    url: "https://www.llwsydgs.cn/article/heike",
    siteName: "老赖王思宇的故事",
    locale: "zh-CN",
    publishedTime: "2026-01-17",
    modifiedTime: "2026-12-19",
    authors: ["高勃"],
    type: "article",
    images: [
      {
        url: "https://www.llwsydgs.cn/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "老赖王思宇年轻时的照片",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "王思宇派黑客奇袭我网站服务器全程",
    description: "在2025年12月初，王思宇竟然派黑客奇袭了《老赖王思宇的故事》网站，这是出乎意料的，可见王思宇的重视程度。",
    images: ["https://www.llwsydgs.cn/opengraph-image.png"],
  }
};

export default function HeikeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>
    <ArticleJsonLd
      title={metadata.title as string}
      description={metadata.description as string}
      authorName="高勃"
      datePublished="2026-01-17"
      dateModified="2026-12-19"
      path="https://www.llwsydgs.cn/article/heike"
    />
    <ArticleLayoutShell>{children}</ArticleLayoutShell>
  </>;
}
