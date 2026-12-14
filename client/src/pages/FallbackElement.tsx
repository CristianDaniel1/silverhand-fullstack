const FallbackElement = () => (
  <>
    <header className="fixed top-0 z-30 h-[65px] w-full bg-[#010012] lg:h-24"></header>
    <div className="flex min-h-screen justify-center pt-[65px] lg:pt-24">
      <div className="min-h-screen padding-y">
        <span className="loader"></span>
      </div>
    </div>
  </>
);

export default FallbackElement;
