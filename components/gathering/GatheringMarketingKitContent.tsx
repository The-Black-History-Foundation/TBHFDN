"use client";

import Image from "next/image";
import CopyButton from "@/components/gathering/CopyButton";
import {
  GATHERING_DONATE_URL,
  GATHERING_MARKETING_KIT_DAYS,
  GATHERING_WAITLIST_URL,
  gatheringMarketingKitImagePath,
  gatheringMarketingKitThemeForDisplay,
  gatheringMarketingKitVideoPath,
  type GatheringMarketingKitPost,
} from "@/lib/gathering-marketing-kit";

type GatheringMarketingKitContentProps = {
  pressRelease: string;
};

function postCaption(post: GatheringMarketingKitPost): string | null {
  if (post.caption) return post.caption;
  if (post.text) return post.text;
  return null;
}

function CaptionBlock({
  heading,
  body,
  subheading,
}: {
  heading: string;
  body: string;
  subheading?: string;
}) {
  return (
    <div className="rounded-lg border border-[var(--accent-black)]/10 bg-[var(--background)] p-4 md:p-5">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="font-neue-kabel font-bold text-lg text-[var(--accent-black)]">
            {heading}
          </h4>
          {subheading ? (
            <p className="text-sm font-helvetica text-[var(--accent-black)]/70">
              {subheading}
            </p>
          ) : null}
        </div>
        <CopyButton text={body} className="shrink-0 w-full sm:w-auto" />
      </div>
      <pre className="whitespace-pre-wrap font-helvetica text-sm leading-relaxed text-[var(--accent-black)]/90 overflow-x-auto">
        {body}
      </pre>
    </div>
  );
}

export default function GatheringMarketingKitContent({
  pressRelease,
}: GatheringMarketingKitContentProps) {
  return (
    <>
      <section className="py-10 md:py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl space-y-6 font-helvetica text-[var(--accent-black)]">
          <h2 className="font-neue-kabel font-black text-2xl md:text-3xl text-[var(--primary)]">
            How to use this kit
          </h2>
          <ol className="list-decimal list-outside ml-5 space-y-2 text-base leading-relaxed">
            <li>Pick the day that matches when you are posting.</li>
            <li>
              Download the image or video for that day (or save it on mobile).
            </li>
            <li>Copy the caption for your channel (Instagram, Threads, LinkedIn,
              X, or YouTube Shorts).</li>
            <li>Post on your account. The event is sold out; point people to the
              waitlist if they ask about attending.</li>
          </ol>
          <KeyLinks />
        </div>
      </section>

      <section className="py-10 md:py-14 bg-[var(--background)] border-y border-[var(--accent-black)]/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <h2 className="font-neue-kabel font-black text-2xl md:text-3xl text-[var(--primary)]">
              Press release
            </h2>
            <CopyButton text={pressRelease} label="Copy press release" />
          </div>
          <div className="rounded-lg border border-[var(--accent-black)]/10 bg-white p-5 md:p-6">
            <pre className="whitespace-pre-wrap font-helvetica text-sm leading-relaxed text-[var(--accent-black)]/90">
              {pressRelease}
            </pre>
          </div>
        </div>
      </section>

      {GATHERING_MARKETING_KIT_DAYS.map((day) => {
        const imageSrc = gatheringMarketingKitImagePath(day.image);
        const videoSrc = gatheringMarketingKitVideoPath(day.video);
        const imageFile = day.image.replace(/^media\//, "");
        const videoFile = day.video.replace(/^media\//, "");
        const displayTheme = gatheringMarketingKitThemeForDisplay(day.theme);
        const posts = day.posts;

        return (
          <section
            key={day.day}
            id={`day-${day.day}`}
            className="py-12 md:py-16 bg-white even:bg-[var(--background)] border-b border-[var(--accent-black)]/10"
          >
            <div className="container mx-auto px-4 sm:px-6 max-w-3xl space-y-8">
              <header className="space-y-2">
                <p className="text-sm font-helvetica font-bold uppercase tracking-wide text-[var(--secondary)]">
                  Day {day.day}
                </p>
                <h2 className="font-neue-kabel font-black text-2xl md:text-3xl text-[var(--primary)]">
                  {day.label}
                </h2>
                {displayTheme ? (
                  <p className="font-helvetica text-base text-[var(--accent-black)]/80 leading-relaxed">
                    {displayTheme}
                  </p>
                ) : null}
              </header>

              <div className="space-y-4">
                <div className="relative mx-auto max-w-sm w-full overflow-hidden rounded-lg shadow-md">
                  <Image
                    src={imageSrc}
                    alt={`The Gathering marketing image — ${day.label}`}
                    width={1080}
                    height={1440}
                    className="h-auto w-full"
                    sizes="(max-width: 640px) 100vw, 384px"
                  />
                </div>
                <a
                  href={imageSrc}
                  download={imageFile}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--primary)] px-5 py-2.5 text-sm font-helvetica font-bold text-white transition-colors hover:bg-opacity-90 w-full sm:w-auto"
                >
                  Download image
                </a>
              </div>

              <div className="space-y-3">
                <video
                  className="w-full max-w-sm mx-auto rounded-lg shadow-md bg-black"
                  controls
                  preload="metadata"
                  playsInline
                  poster={imageSrc}
                >
                  <source src={videoSrc} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
                <a
                  href={videoSrc}
                  download={videoFile}
                  className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[var(--primary)] px-5 py-2.5 text-sm font-helvetica font-bold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white w-full sm:w-auto"
                >
                  Download video
                </a>
              </div>

              <div className="space-y-5 pt-2">
                <h3 className="font-neue-kabel font-bold text-xl text-[var(--accent-black)]">
                  Captions
                </h3>

                {posts.instagram && postCaption(posts.instagram) ? (
                  <CaptionBlock
                    heading="Instagram"
                    subheading={posts.instagram.account}
                    body={postCaption(posts.instagram)!}
                  />
                ) : null}

                {posts.threads?.text ? (
                  <CaptionBlock
                    heading="Threads"
                    subheading={posts.threads.account}
                    body={posts.threads.text}
                  />
                ) : null}

                {posts.linkedin?.text ? (
                  <CaptionBlock
                    heading="LinkedIn"
                    subheading={posts.linkedin.account}
                    body={posts.linkedin.text}
                  />
                ) : null}

                {posts.x?.text ? (
                  <CaptionBlock
                    heading="X"
                    subheading={posts.x.account}
                    body={posts.x.text}
                  />
                ) : null}

                {posts.youtube_shorts ? (
                  <div className="space-y-5">
                    {posts.youtube_shorts.title ? (
                      <CaptionBlock
                        heading="YouTube Shorts — title"
                        subheading={posts.youtube_shorts.account}
                        body={posts.youtube_shorts.title}
                      />
                    ) : null}
                    {posts.youtube_shorts.description ? (
                      <CaptionBlock
                        heading="YouTube Shorts — description"
                        subheading={posts.youtube_shorts.account}
                        body={posts.youtube_shorts.description}
                      />
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

function KeyLinks() {
  return (
    <div className="rounded-lg bg-[var(--primary)]/5 border border-[var(--primary)]/15 p-5 space-y-3">
      <h3 className="font-neue-kabel font-bold text-lg text-[var(--primary)]">
        Key links
      </h3>
      <ul className="space-y-2 text-base">
        <li>
          <span className="font-bold">Waitlist</span> (sold out):{" "}
          <a
            href={GATHERING_WAITLIST_URL}
            className="text-[var(--primary)] underline underline-offset-2 break-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            {GATHERING_WAITLIST_URL}
          </a>
        </li>
        <li>
          <span className="font-bold">Donate</span>:{" "}
          <a
            href={GATHERING_DONATE_URL}
            className="text-[var(--primary)] underline underline-offset-2 break-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            {GATHERING_DONATE_URL}
          </a>
        </li>
      </ul>
    </div>
  );
}