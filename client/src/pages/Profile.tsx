import profileBackgroundImg from '../assets/guitar-img-2.webp';
import { ProfileInfo } from '../components/profile/profileInfo.tsx';
import { firstNameFormat } from '../utils/stringFormatters.ts';
import { EmailIcon } from '../components/icons/EmailIcon.tsx';
import { useState } from 'react';
import { MyOrders } from '../components/orders/myOrders.tsx';
import { partialDateFormatter } from '../utils/formatting.ts';
import { useAuth } from '../hooks/queries/useAuth.ts';
import { ProfilePic } from '../components/profile/ProfilePic.tsx';

type TabProfile = 'My Orders' | 'Profile Details';

const Profile = () => {
  const { userAuth } = useAuth();
  const [currentTab, setCurrentTab] = useState<TabProfile>('My Orders');

  function handleClickTab(tab: TabProfile) {
    setCurrentTab(tab);
  }

  const isTabInMyOrders = currentTab === 'My Orders';
  const isTabInDetails = currentTab === 'Profile Details';

  if (userAuth) {
    return (
      <main className="relative min-h-screen overflow-x-clip lg:pt-12">
        <section className="padding-y max-container w-full">
          <div className="md:padding-x flex items-center justify-center sm:py-6">
            <div className="fixed left-0 top-0 z-[-1] hidden h-full w-full overflow-clip lg:block">
              <img
                src={profileBackgroundImg}
                alt="guitarra"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="z-[2] w-full animate-[slide-up_0.5s_ease-in-out_backwards] rounded-md bg-white px-6 py-12 md:w-[47rem] md:px-12">
              <div className="items-center gap-8 pb-6 sm:flex sm:pb-10">
                <ProfilePic user={userAuth} />
                <div className="relative flex-1">
                  <div>
                    <h2 className="flex-1 overflow-hidden pb-6 text-center font-merry text-3xl sm:pb-4 sm:text-left sm:text-4xl">
                      Olá, {firstNameFormat(userAuth!.name)}
                    </h2>
                    <div className="flex items-center gap-2 font-medium text-secundary/70">
                      <EmailIcon />
                      e-mail:
                      <span className="font-medium text-primary">{userAuth!.email}</span>
                    </div>
                  </div>
                  <div className="absolute right-0 top-0 hidden grid-cols-1 pt-2 sm:grid sm:justify-items-end sm:pt-0">
                    <p className="text-sm">Criado em:</p>
                    <div className="font-medium">{partialDateFormatter(userAuth!.createdAt)}</div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 border-t border-secundary/20 py-10">
                <button
                  className={`border border-secundary/20 px-4 py-3 font-medium ${
                    isTabInMyOrders
                      ? 'bg-primary/90 text-secundary'
                      : 'duration-200 hover:border-primary hover:text-primary'
                  }`}
                  onClick={() => handleClickTab('My Orders')}
                >
                  Meus Pedidos
                </button>
                <button
                  className={`border border-secundary/20 px-4 py-3 font-medium ${
                    isTabInDetails
                      ? 'bg-primary/90 text-secundary'
                      : 'duration-200 hover:border-primary hover:text-primary'
                  }`}
                  onClick={() => handleClickTab('Profile Details')}
                >
                  Detalhes do Perfil
                </button>
              </div>
              {isTabInDetails && <ProfileInfo userInfo={userAuth!} />}
              {isTabInMyOrders && <MyOrders userId={userAuth!.id} />}
            </div>
          </div>
        </section>
      </main>
    );
  }
};

export default Profile;
