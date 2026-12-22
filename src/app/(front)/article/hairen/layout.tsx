import type { Metadata } from "next";
import ArticleLayoutShell from "../article-layout-shell";
import ArticleJsonLd from "@/components/article-json-ld";

export const metadata: Metadata = {
  title: "QQ群的骇人言论 · 刘圣慈自称被王思宇派往缅北培训，学会新招水牢",
  description: "有人在QQ群中声称，曾被派往缅北参加培训，并学会了一招名为“水牢”的手段：将人困在水中，再通过电击进行折磨，甚至声称能够实现全方位电击。",
  authors: [{ name: "高勃" }],
  keywords: [
    "缅北",
    "水牢",
    "缅甸",
    "妙瓦底",
    "柬埔寨",
    "电诈",
    "电信诈骗"
  ],
  alternates: {
    canonical: "https://www.llwsydgs.com/article/hairen"
  },
  openGraph: {
    title: "QQ群的骇人言论",
    description: "有人在QQ群中说，曾经去缅北参加了培训，新学了一招，叫水牢，就是把人困在水里，然后放电，全方位的电。",
    url: "https://www.llwsydgs.cn/article/hairen",
    siteName: "老赖王思宇的故事",
    locale: "zh-CN",
    publishedTime: "2026-02-04",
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
    title: "QQ群的骇人言论",
    description: "有人在QQ群中说，曾经去缅北参加了培训，新学了一招，叫水牢，就是把人困在水里，然后放电，全方位的电。",
    images: ["https://www.llwsydgs.cn/opengraph-image.png"],
  }
};

export default function HairenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>
    <ArticleJsonLd
      title={metadata.title as string}
      description={metadata.description as string}
      authorName="高勃"
      datePublished="2026-02-04"
      dateModified="2026-12-19"
      path="https://www.llwsydgs.cn/article/hairen"
    />
    <ArticleLayoutShell>{children}</ArticleLayoutShell>
  </>;
}
