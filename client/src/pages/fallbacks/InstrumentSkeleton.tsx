const InstrumentDetailsSkeleton = () => (
  <div className="max-container min-h-screen padding-y sm:padding-x">
    <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-20">
      <div className="skeleton aspect-square h-full w-full overflow-clip rounded-md"></div>
      <div className="padding-x py-6 md:py-8 md:pr-12 md:pl-0 lg:py-14 lg:pr-20">
        <div className="skeleton my-2 w-[90%] rounded-md py-8"></div>
        <div className="skeleton my-2 w-[85%] rounded-md py-4"></div>
        <div className="skeleton my-2 mt-6 w-[50%] rounded-md py-3"></div>
        <div className="skeleton my-2 mt-6 w-[50%] rounded-md py-3"></div>
        <div className="skeleton my-2 mt-6 w-[50%] rounded-md py-6"></div>
        <div className="skeleton my-2 mt-6 rounded-md py-6"></div>
        <div className="skeleton my-2 w-[90%] rounded-md py-2"></div>
        <div className="skeleton my-2 w-[60%] rounded-md py-2"></div>
        <div className="skeleton my-2 w-[40%] rounded-md py-2"></div>
        <div className="skeleton mt-1 rounded-md py-6"></div>
      </div>
    </div>
  </div>
);

export default InstrumentDetailsSkeleton;
