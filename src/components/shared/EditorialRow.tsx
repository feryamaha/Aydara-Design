"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LiquidHover } from "./LiquidHover";
import { Icon } from "@/scripts/Icon";
import { TagList } from "./TagList";

interface EditorialRowProps {
  number: string;
  title: string;
  body: string;
  tags?: readonly string[];
  image?: string;
  href?: string;
  headingLevel?: "h2" | "h3";
}

export function EditorialRow({
  number,
  title,
  body,
  tags,
  image,
  href,
  headingLevel = "h3",
}: EditorialRowProps) {
  const [fluido, setFluido] = useState(false);
  const Heading = headingLevel;
  const titleSizeClass = headingLevel === "h2" ? "text-fluid-row-lg" : "text-fluid-row";

  const content = (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-5">
          <span className="font-mono text-[14px] text-primary-500 transition-colors duration-[250ms] group-hover:text-accent2-400">
            ({number})
          </span>
          <Heading
            className={`${titleSizeClass} font-semibold text-ink transition-[color,transform] duration-[250ms] ease-editorial group-hover:translate-x-1 group-hover:text-paper`}
          >
            {title}
          </Heading>
        </div>
        <Icon
          name="iconArrowUpRight"
          size={22}
          aria-hidden="true"
          className="shrink-0 text-ink2 transition-[transform,color] duration-[250ms] ease-editorial group-hover:-translate-y-[3px] group-hover:translate-x-[3px] group-hover:text-paper group-focus-visible:-translate-y-[3px] group-focus-visible:translate-x-[3px] group-focus-visible:text-paper"
        />
      </div>

      {tags && tags.length > 0 ? (
        <div className="grid gap-6 @tablet:grid-cols-[auto_1.3fr_1fr] @tablet:items-start">
          {image ? (
            <div className="relative hidden aspect-[4/3] w-[168px] shrink-0 overflow-hidden rounded-[10px] border border-line transition-[border-color,transform] duration-[350ms] ease-editorial group-hover:-translate-y-1 group-hover:border-primary-400 @tablet:block">
              <Image
                src={image}
                alt=""
                fill
                sizes="168px"
                className="object-cover transition-transform duration-[600ms] ease-editorial group-hover:scale-105"
              />
            </div>
          ) : null}
          <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink2 transition-colors duration-[250ms] ease-editorial group-hover:text-neutral-50/70">
            {body}
          </p>
          <TagList items={tags} />
        </div>
      ) : (
        <p className="max-w-[64ch] text-[16px] leading-[1.55] text-ink2 transition-colors duration-[250ms] ease-editorial group-hover:text-neutral-50/70">
          {body}
        </p>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onMouseEnter={() => setFluido(true)}
        onMouseLeave={() => setFluido(false)}
        className="group relative grid gap-4 border-t border-line px-5 py-10 no-underline transition-colors duration-[250ms] ease-editorial hover:rounded-2xl hover:border-none hover:bg-ink"
      >
        <LiquidHover ativo={fluido} />
        <div className="relative grid gap-4">{content}</div>
      </Link>
    );
  }

  return <div className="group grid gap-5 border-t border-line py-11">{content}</div>;
}
