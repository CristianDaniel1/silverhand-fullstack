/** Placeholder shown while a lazy page or its loader is pending. */
export const PageFallback = () => (
  <>
    <header className="fixed top-0 z-30 h-[65px] w-full bg-secundary lg:h-24"></header>
    <div className="flex min-h-screen justify-center pt-[65px] lg:pt-24">
      <div className="min-h-screen padding-y">
        <span className="loader"></span>
      </div>
    </div>
  </>
);
