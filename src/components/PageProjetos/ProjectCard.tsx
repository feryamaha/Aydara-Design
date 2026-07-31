"use client";

import Image from "next/image";
import { projectCategoryLabel } from "@/data";
import type { SafeProject } from "@/types";

/**
 * Cartao de projeto: **so imagem**, com o texto aparecendo no hover.
 *
 * Ordem literal do Fernando em 30/07/2026: cartao maior, sem texto fixo, a imagem cresce
 * dentro do container e o hover revela uma explicacao breve do tipo de projeto. Sem link
 * por enquanto.
 *
 * Estrutura das duas referencias, destilada e adaptada ao pedido:
 *   - `insany.com.br/projetos` da o raio de 18px, o cartao grande e o par tipo mais ano;
 *   - `auclandesign.com/nossos-cases` da a imagem dominante ocupando o cartao inteiro.
 * A diferenca pedida: nas duas o texto e fixo abaixo da imagem, aqui ele so aparece no
 * hover, e o cartao fica limpo em repouso.
 *
 * O crescimento acontece **dentro** do container: o pai tem `overflow-hidden` e a arte
 * recebe `scale`, entao ela cresce sem vazar e sem empurrar o layout.
 *
 * Como nao ha link, o cartao nao e focavel nem anunciado como interativo. O texto de
 * apoio fica sempre no DOM para leitor de tela; o que o hover controla e so a opacidade.
 */

interface ProjectCardProps {
  project: SafeProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line bg-neutral-25 transition-[border-color,transform] duration-500 ease-editorial hover:-translate-y-1 hover:border-primary-400">
      <Image
        src={project.cover}
        alt=""
        fill
        sizes="(min-width: 999px) 640px, 100vw"
        className="object-cover transition-transform duration-[900ms] ease-editorial group-hover:scale-110"
      />

      {/* veu que escurece so no hover, para o texto ter contraste sobre a arte */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100"
      />

      <div className="absolute inset-x-0 bottom-0 translate-y-3 p-7 opacity-0 transition-[opacity,transform] duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-[clamp(1.3rem,2.2vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-paper">
          {projectCategoryLabel[project.category]}
        </p>
        <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.08em] text-neutral-300">
          {project.deliveryType} · {project.year}
        </p>
      </div>
    </article>
  );
}
