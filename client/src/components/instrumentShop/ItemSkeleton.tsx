const classes = 'py-1 my-2 skeleton rounded-md';

export const ItemSkeleton = () => (
  <div className="overflow-clip" aria-hidden="true">
    <div className="skeleton aspect-square overflow-clip rounded-md"></div>
    <div className={`${classes}`}></div>
    <div className={`${classes}`}></div>
    <div className={`mt-3 ${classes} w-[70%]`}></div>
    <div className={`${classes} w-[60%]`}></div>
    <div className={`${classes} w-[80%]`}></div>
    <div className="skeleton mt-4 mb-2 rounded-md py-6"></div>
  </div>
);
