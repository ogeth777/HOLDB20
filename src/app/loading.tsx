export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border border-panel-border bg-panel backdrop-blur-xl" />
        <div className="absolute inset-0 rounded-full border border-transparent border-t-base-blue border-r-base-blue-2 animate-spin" />
        <div className="absolute -inset-6 rounded-full bg-glow blur-2xl opacity-40" />
      </div>
    </div>
  );
}

