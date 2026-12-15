import { Toaster as SonnerToaster } from 'sonner';

/** Sonner toasts in the store's look: dark card, bone text, ember accents. */
export const Toaster = () => (
  <SonnerToaster
    position="top-center"
    toastOptions={{
      classNames: {
        toast: 'rounded-control! border-stage-raised! bg-stage! font-sans! text-bone!',
        description: 'text-chrome!',
        actionButton: 'bg-ember! text-ink!',
        success: '[&_[data-icon]]:text-success-bright!',
        error: '[&_[data-icon]]:text-danger-bright!',
      },
    }}
  />
);
