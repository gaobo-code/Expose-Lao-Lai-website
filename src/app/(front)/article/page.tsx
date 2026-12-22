import { getAllPosts } from "@/lib/api";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "老赖王思宇的文章 · 骗局曝光、职场内幕与真实经历",
  description: "王思宇是沈阳软件行业的一名老板，涉嫌骗取项目定金、恶意拖欠员工工资，涉及辽宁志在远方网络科技、大连火石致远科技及沈阳衡源网络科技等多家公司。",
  keywords: ["沈阳衡源网络科技", "辽宁志在远方网络科技", "大连火石致远科技", "王思宇", "甄世昊"],
  alternates: {
    canonical: "https://www.llwsydgs.com/article"
  },
  openGraph: {
    url: "https://www.llwsydgs.cn/article",
  }
};

const otherArray = [
  {
    key: 'heike',
    title: '王思宇派黑客奇袭我网站服务器全程',
    desc: '网站于2025年11月18日上线，在2025年12月初，王思宇竟然派黑客奇袭了我这个小网站，这是出乎意料的，可见王思宇的重视程度。'
  },
  {
    key: 'hairen',
    title: 'QQ群的骇人言论',
    desc: '有人在QQ群中说，曾经去缅北参加了培训，新学了一招，叫水牢，就是把人困在水里，然后放电，全方位的电。'
  },
  {
    key: 'jiaofeng',
    title: '与黑客的第二次交锋',
    desc: '在与黑客第一次交锋胜利后，网站稳定运行了一个多月，王思宇团队不甘心，又想出了一个计策，迫使我与黑客进行了第二次交锋, 黑客亮出了他的杀手锏。'
  },
  {
    key: 'ouji',
    title: '骗子偶寄和其小号',
    desc: '本文是群友整理出来的，曝光了王思宇及其团队在QQ群骗人的过程。经我确认，偶寄就是王思宇，Dx是原辽宁志在远方网络科技的产品部部长李德强。'
  }
];

export default function Article() {
  const allPosts = getAllPosts();

  return (
    <div className="w-full min-h-[calc(100svh-var(--spacing)*42)] b:min-h-[calc(100svh-var(--spacing)*33)] flex justify-center bg-thirdground">
      <section className="w-full h-full xl:w-320 flex flex-col items-center pt-10 pb-10 b:pt-15 b:pb-15 px-4 sm:px-8 box-border tracking-wider">
        <div className="grid grid-cols-1 b:grid-cols-2 gap-y-8 gap-x-11 w-full b:px-5 box-border">
          {allPosts.map((post) => (
            <Link href={`/article/${post.slug}`} key={post.slug}>
              <section className="flex flex-col p-4 b:px-6 box-border shadow-[0_6px_16px_rgba(24,39,75,0.05),0_1px_4px_rgba(24,39,75,0.04)] b:hover:shadow-[0_10px_22px_rgba(24,39,75,0.08),0_3px_8px_rgba(24,39,75,0.05)] dark:shadow-[0_6px_16px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.03)] dark:b:hover:shadow-[0_10px_22px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.05)] rounded-lg bg-articlebackground h-48 cursor-pointer b:hover:translate-y-[-4px] transition-transform duration-400 ease-out border border-[#EEF1F4] b:hover:border-[#D9E7F2] dark:border-[#3F4754] dark:b:hover:border-[#566170]">
                <h2 className="border-b border-b-gray-300 text-xl b:text-[22px] leading-[1.3] font-semibold pb-1.5 b:hover:text-secondmaincolor dark:b:hover:text-maincolor transition-all duration-400 ease-out truncate">
                  {post.title}
                </h2>
                <div className="text-base b:text-[17px] leading-[1.4] pt-2.5 line-clamp-5 break-all justify-cjk">
                  {post.excerpt}
                </div>
              </section>
            </Link>
          ))}

          {otherArray.map((post) => (
            <Link href={`/article/${post.key}`} key={post.key}>
              <section className="flex flex-col p-4 b:px-6 box-border shadow-[0_6px_16px_rgba(24,39,75,0.05),0_1px_4px_rgba(24,39,75,0.04)] b:hover:shadow-[0_10px_22px_rgba(24,39,75,0.08),0_3px_8px_rgba(24,39,75,0.05)] dark:shadow-[0_6px_16px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.03)] dark:b:hover:shadow-[0_10px_22px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.05)] rounded-lg bg-articlebackground h-48 cursor-pointer b:hover:translate-y-[-4px] transition-transform duration-400 ease-out border border-[#EEF1F4] b:hover:border-[#D9E7F2] dark:border-[#3F4754] dark:b:hover:border-[#566170]">
                <h2 className="border-b border-b-gray-300 text-xl b:text-[22px] leading-[1.3] font-semibold pb-1.5 b:hover:text-secondmaincolor dark:b:hover:text-maincolor transition-all duration-400 ease-out truncate">
                  {post.title}
                </h2>
                <div className="text-base b:text-[17px] leading-[1.4] pt-2.5 line-clamp-5 break-all justify-cjk">
                  {post.desc}
                </div>
              </section>
            </Link>
          ))}
         
        </div>
      </section>
    </div>
  );
}
