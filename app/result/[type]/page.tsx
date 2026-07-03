import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrimaryButton from "@/components/PrimaryButton";
import CopyLinkButton from "@/components/CopyLinkButton";
import { PERSONAS } from "@/lib/mbti/personas";
import { MbtiType } from "@/types/mbti";

interface ResultPageProps {
  params: Promise<{ type: string }>;
}

function getPersona(type: string) {
  const normalized = type.toUpperCase() as MbtiType;
  return PERSONAS[normalized];
}

export function generateStaticParams() {
  return Object.keys(PERSONAS).map((type) => ({ type }));
}

export async function generateMetadata({ params }: ResultPageProps): Promise<Metadata> {
  const { type } = await params;
  const persona = getPersona(type);
  if (!persona) return {};

  return {
    title: `나의 IT 부캐는 '${persona.title}' | IT 부캐 찾기 테스트`,
    description: persona.tagline,
  };
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { type } = await params;
  const persona = getPersona(type);

  if (!persona) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col gap-8 animate-fade-in">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 p-7 text-center text-white shadow-xl">
        <p className="text-sm font-semibold text-indigo-100">
          당신의 IT 부캐는...
        </p>
        <h1 className="mt-2 text-2xl font-black leading-snug sm:text-3xl">
          {persona.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-indigo-50">
          {persona.tagline}
        </p>
        <span className="mt-5 inline-block rounded-full bg-white/20 px-5 py-2 text-lg font-black tracking-widest backdrop-blur">
          {persona.type}
        </span>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
        <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900">
          <span>✨</span> 나의 일상 속 특징
        </h3>
        <ul className="space-y-3">
          {persona.traits.map((trait, index) => (
            <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
              <span className="mt-0.5 shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-600">
                {index + 1}
              </span>
              {trait}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-1 gap-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-md">
          <h4 className="mb-1 flex items-center gap-2 text-sm font-bold text-emerald-700">
            💚 최고의 협업 파트너 · {persona.bestMatch.type}
          </h4>
          <p className="text-sm leading-relaxed text-emerald-900">
            {persona.bestMatch.reason}
          </p>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 shadow-md">
          <h4 className="mb-1 flex items-center gap-2 text-sm font-bold text-rose-700">
            💔 조금은 다른 케미 · {persona.worstMatch.type}
          </h4>
          <p className="text-sm leading-relaxed text-rose-900">
            {persona.worstMatch.reason}
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3 pt-2">
        <PrimaryButton href="/quiz">테스트 다시 하기 🔄</PrimaryButton>
        <CopyLinkButton />
      </section>
    </main>
  );
}
