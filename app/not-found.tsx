import PrimaryButton from "@/components/PrimaryButton";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <div className="text-7xl">🤔</div>
      <div className="space-y-2">
        <h1 className="text-xl font-black text-slate-900">
          존재하지 않는 결과예요
        </h1>
        <p className="text-sm text-slate-500">
          링크가 잘못되었거나 아직 테스트를 완료하지 않았어요.
        </p>
      </div>
      <PrimaryButton href="/quiz">테스트 시작하러 가기 ➔</PrimaryButton>
    </main>
  );
}
