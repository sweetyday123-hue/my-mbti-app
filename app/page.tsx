import PrimaryButton from "@/components/PrimaryButton";
import ParticipantBanner from "@/components/ParticipantBanner";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
      <div className="animate-fade-in space-y-4">
        <span className="inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-xs font-bold tracking-wide text-indigo-600">
          IT 부캐 찾기 TEST
        </span>
        <h1 className="text-3xl font-black leading-snug text-slate-900 sm:text-4xl">
          출근길 내 모습으로 알아보는
          <br />
          <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            'IT 부캐'
          </span>{" "}
          테스트
        </h1>
        <p className="mx-auto max-w-xs text-sm leading-relaxed text-slate-500 sm:text-base">
          협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 직무
          페르소나는?
        </p>
      </div>

      <div className="animate-float text-7xl sm:text-8xl">🧑‍💻</div>

      <ParticipantBanner />

      <div className="w-full">
        <PrimaryButton href="/quiz">내 IT 부캐 확인하러 가기 ➔</PrimaryButton>
        <p className="mt-4 text-xs text-slate-400">
          8개의 질문 · 소요시간 약 1분
        </p>
      </div>
    </main>
  );
}
