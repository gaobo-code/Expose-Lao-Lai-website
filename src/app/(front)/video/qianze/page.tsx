import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "与王思宇合作过的客户发声 · 曝光王思宇欺诈客户、拖欠软件项目尾款的经历",
  description: "与王思宇合作过的客户现身说法，两个软件项目完成后，遭遇尾款拖欠，客户忍无可忍，公开揭露合作经历，对王思宇的评价，真是小刀拉屁股，开眼了！",
  keywords: ["沈阳衡源网络科技", "辽宁志在远方网络科技", "大连火石致远科技", "王思宇", "甄世昊"],
  alternates: {
    canonical: "https://www.llwsydgs.com/video/qianze"
  },
  openGraph: {
    url: "https://www.llwsydgs.cn/video/qianze",
  }
};

export default function Video() {
  return (
    <div className="relative z-0 w-screen bg-thirdbackground flex flex-col items-center">
      <Link
              href="/video"
              aria-label="返回视频列表"
              className="absolute left-4 top-4 z-20 inline-flex size-10 items-center justify-center rounded-lg border border-[#DDE3E9] bg-articlebackground/90 text-foreground shadow-[0_2px_8px_rgba(24,39,75,0.08)] backdrop-blur-md transition-all duration-300 hover:border-[#C5D4DF] hover:bg-articlebackground hover:text-secondmaincolor focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondmaincolor md:left-[calc(50%-350px)] md:h-10 md:w-auto md:gap-2 md:px-4 xl:left-[calc(50%-40rem+1rem)] dark:border-[#444D59] dark:bg-articlebackground/90 dark:shadow-[0_2px_8px_rgba(0,0,0,0.20)] dark:hover:border-[#606B79] dark:hover:bg-articlebackground dark:hover:text-maincolor"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span className="hidden md:inline">返回</span>
            </Link>
      <section className="w-full xl:w-320 flex flex-col items-center py-4 px-4 box-border tracking-widest h-[calc(100svh-var(--spacing)*14)] b:h-[calc(100svh-var(--spacing)*17)] xl:h-[calc(100svh-var(--spacing)*33)] overflow-hidden">
        <div className="w-full h-full flex flex-row justify-around items-center">
          <video
            className="rounded-xl xl:shadow-lg max-h-full w-[500px] h-[882px]"
            width={500}
            height={882}
            // src="/media/mata.mp4"
            poster="/media/video2-placeholder.webp"
            controls
            autoPlay
            muted
            loop
            playsInline

          >
            <source src="/media/video2.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="text-[0] leading-[2.1] pl-12 box-border line-clamp-20 hidden xl:block justify-cjk">
            <span className="text-xl">
              这是与王思宇合作过的客户，发抖音视频，对他的行为进行谴责！内容是：软件开发行业，因有这类人为耻。现代的人啊，良心都让狗吃了，一天天的净干这没屁眼的事。
            </span>
            <span className="text-xl">
              事情是这样的，我们上个月呢，接了两个项目，是同行介绍的，客户是辽宁的，大家都知道，现在很多软件公司会把项目转包出去，
            </span>
            <span className="text-xl">
              我们有些项目，也是别的公司转包给我们的。辽宁志在远方网络科技有限公司，我们给他们做两个项目，一个是出行类APP，一个是
            </span>
            <span className="text-xl">
              加速器APP。项目前期，从需求到思维导图都非常混乱，本着把事做好的态度，我们需求在前期都整理了好几天。然后进入了开发阶段，
            </span>
            <span className="text-xl">
              在沟通的过程中，对方也特别不耐烦，这个也能理解，谁叫我们是乙方呢。既然项目接了，我们肯定是想方设法把项目做完，后面的事呢，
            </span>
            <span className="text-xl">
              真是小刀拉屁股开眼了。这个公司呢，其实就1个人，没有办公场地，也没有员工，这样的公司，也不知道咋接到项目的。项目呢，我们按照
            </span>
            <span className="text-xl">
              要求做完了，刚开始还说，你们这个项目做的挺好，很快就能支付尾款了，这个很快呢，我们一等就等了半个多月，再找呢就各种理由不给
            </span>
            <span className="text-xl">
              支付尾款，两个项目，都是欠我们50%的尾款没结算。在后面呢，就是打电话不接，后来我们技术负责人打电话过去，对方就是一顿怼，
            </span>
            <span className="text-xl">
              态度呢还特别恶劣。我这边微信在联系，已经让他删除了。这公司呢，我上网查了一下，法人呢，已经限制高消费了，项目呢，就是法人
            </span>
            <span className="text-xl">
              联系的我们，公司呢失信人，光自身风险呢73条，司法解析20条，还有客户敢找这样的公司做项目？让他们做项目，能安心吗？一撇一捺
            </span>
            <span className="text-xl">
              是为仁义，借之，立足天地，我呢，奉劝你，最起码做个人。这事呢，也不能怪别人，是我自己的问题，多向内归因，也感谢一起陪伴我的
            </span>
            <span className="text-xl">
              兄弟们，一直能鼎立支持我，也希望大家可以多多转发，能让更多的人看到，别再有同行或者朋友受骗了。
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
