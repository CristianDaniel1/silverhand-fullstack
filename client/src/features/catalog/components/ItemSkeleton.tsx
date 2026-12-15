import { cn } from '@/shared/lib/cn';
import { SKELETON_LINE_CLASSES } from '../styles/catalog.styles';

/** Placeholder of a product card while the catalog loads. */
export const ItemSkeleton = () => (
  <div className="overflow-clip" aria-hidden="true">
    <div className="skeleton aspect-square overflow-clip rounded-md"></div>
    <div className={SKELETON_LINE_CLASSES}></div>
    <div className={SKELETON_LINE_CLASSES}></div>
    <div className={cn('mt-3 w-[70%]', SKELETON_LINE_CLASSES)}></div>
    <div className={cn('w-[60%]', SKELETON_LINE_CLASSES)}></div>
    <div className={cn('w-[80%]', SKELETON_LINE_CLASSES)}></div>
    <div className="skeleton mt-4 mb-2 rounded-md py-6"></div>
  </div>
);
