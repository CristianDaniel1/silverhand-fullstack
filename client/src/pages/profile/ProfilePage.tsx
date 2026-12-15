import { useState } from 'react';
import profileBackgroundImage from '@/assets/guitar-img-2.webp';
import { useAuth } from '@/features/auth';
import { MyOrders } from '@/features/orders';
import { ProfileInfo, ProfilePicture } from '@/features/profile';
import { EmailIcon } from '@/shared/components/icons/EmailIcon';
import { cn } from '@/shared/lib/cn';
import { formatDate } from '@/shared/utils/format.utils';
import { firstName } from '@/shared/utils/string.utils';
import type { ProfileTab } from './interfaces/profile-tab.interface';
import { ACTIVE_TAB_CLASSES, IDLE_TAB_CLASSES, TAB_CLASSES } from './styles/profile-page.styles';

/** The route loader guarantees a signed-in user. */
export const ProfilePage = () => {
  const { userAuth } = useAuth();
  const [currentTab, setCurrentTab] = useState<ProfileTab>('orders');

  if (!userAuth) return null;

  return (
    <main className="relative min-h-screen overflow-x-clip lg:pt-12">
      <section className="max-container w-full padding-y">
        <div className="flex items-center justify-center sm:py-6 md:padding-x">
          <div className="fixed top-0 left-0 z-[-1] hidden h-full w-full overflow-clip lg:block">
            <img
              src={profileBackgroundImage}
              alt="guitarra"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="z-2 w-full animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-6 py-12 md:w-188 md:px-12">
            <div className="items-center gap-8 pb-6 sm:flex sm:pb-10">
              <ProfilePicture user={userAuth} />
              <div className="relative flex-1">
                <div>
                  <h2 className="flex-1 overflow-hidden pb-6 text-center font-merry text-3xl sm:pb-4 sm:text-left sm:text-4xl">
                    Olá, {firstName(userAuth.name)}
                  </h2>
                  <div className="flex items-center gap-2 font-medium text-secundary/70">
                    <EmailIcon />
                    e-mail:
                    <span className="font-medium text-primary">{userAuth.email}</span>
                  </div>
                </div>
                <div className="absolute top-0 right-0 hidden grid-cols-1 pt-2 sm:grid sm:justify-items-end sm:pt-0">
                  <p className="text-sm">Criado em:</p>
                  <div className="font-medium">{formatDate(userAuth.createdAt)}</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 border-t border-secundary/20 py-10">
              <button
                type="button"
                aria-pressed={currentTab === 'orders'}
                className={cn(
                  TAB_CLASSES,
                  currentTab === 'orders' ? ACTIVE_TAB_CLASSES : IDLE_TAB_CLASSES,
                )}
                onClick={() => setCurrentTab('orders')}
              >
                Meus Pedidos
              </button>
              <button
                type="button"
                aria-pressed={currentTab === 'details'}
                className={cn(
                  TAB_CLASSES,
                  currentTab === 'details' ? ACTIVE_TAB_CLASSES : IDLE_TAB_CLASSES,
                )}
                onClick={() => setCurrentTab('details')}
              >
                Detalhes do Perfil
              </button>
            </div>
            {currentTab === 'details' && <ProfileInfo userInfo={userAuth} />}
            {currentTab === 'orders' && <MyOrders />}
          </div>
        </div>
      </section>
    </main>
  );
};
