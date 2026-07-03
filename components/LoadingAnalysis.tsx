export default function LoadingAnalysis() {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-6 text-center">
      <div className="relative h-20 w-20">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
        <div className="absolute inset-2 animate-spin rounded-full border-4 border-cyan-100 border-b-cyan-500 [animation-direction:reverse] [animation-duration:1.2s]" />
      </div>
      <div className="space-y-2">
        <p className="text-lg font-bold text-slate-800">
          당신의 IT 부캐를 분석하고 있어요
        </p>
        <p className="animate-pulse-soft text-sm text-slate-500">
          8개의 답변을 조합하는 중... 잠시만 기다려주세요
        </p>
      </div>
    </div>
  );
}
