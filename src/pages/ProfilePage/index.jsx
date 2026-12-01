import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBanner from "../../components/layout/TopBanner";
import AuthNavbar from "../../components/layout/AuthNavbar";
import Container from "../../components/common/Container";
import ProfileHeaderCard from "../../components/profile/ProfileHeaderCard";
import ProfileQuickTabs from "../../components/profile/ProfileQuickTabs";
import PersonalDetailsCard from "../../components/profile/PersonalDetailsCard";
import SecuritySettingsCard from "../../components/profile/SecuritySettingsCard";
import SavedAddressesCard from "../../components/profile/SavedAddressesCard";
import AddressFormModal from "../../components/profile/AddressFormModal";
import RecentOrdersCard from "../../components/profile/RecentOrdersCard";
import Footer from "../../components/layout/Footer";
import {
  INITIAL_USER_PROFILE,
  INITIAL_ADDRESSES,
  RECENT_ORDERS,
} from "../../data/profileData";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(INITIAL_USER_PROFILE);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [activeTab, setActiveTab] = useState("profile");

  const [addressModal, setAddressModal] = useState({
    isOpen: false,
    mode: "add",
    target: null,
  });

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    const idMap = {
      profile: "profile-personal-details",
      security: "profile-security-settings",
      orders: "profile-recent-orders",
    };
    const el = document.getElementById(idMap[tab]);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSaveProfile = (updatedFields) => {
    setUser((prev) => ({ ...prev, ...updatedFields }));
  };

  const handleSetDefaultAddress = (addressId) => {
    setAddresses((prev) =>
      prev.map((addr) => ({ ...addr, isDefault: addr.id === addressId }))
    );
  };

  const handleDeleteAddress = (addressId) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== addressId));
  };

  const handleSaveAddressModal = (savedAddress) => {
    setAddresses((prev) => {
      const exists = prev.some((addr) => addr.id === savedAddress.id);
      let nextList;

      if (exists) {
        nextList = prev.map((addr) =>
          addr.id === savedAddress.id ? savedAddress : addr
        );
      } else {
        nextList = [...prev, savedAddress];
      }

      if (savedAddress.isDefault) {
        nextList = nextList.map((addr) => ({
          ...addr,
          isDefault: addr.id === savedAddress.id,
        }));
      }
      return nextList;
    });
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50/50 text-slate-900 flex flex-col">
      <TopBanner />
      <AuthNavbar
        user={{
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          avatar: user.avatar,
        }}
      />

      <main className="flex-1 py-6 sm:py-10 pb-14">
        <Container className="space-y-6">
          <ProfileHeaderCard
            user={user}
            onAvatarChange={(avatarUrl) =>
              setUser((prev) => ({ ...prev, avatar: avatarUrl }))
            }
            onLogout={() => navigate("/login")}
          />

          <ProfileQuickTabs
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            activeOrdersCount={2}
          />

          {/* Personal Details + Security Settings Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 min-w-0">
              <PersonalDetailsCard
                user={user}
                onSaveProfile={handleSaveProfile}
                highlighted={activeTab === "profile"}
              />
            </div>

            <div className="lg:col-span-5 min-w-0">
              <SecuritySettingsCard highlighted={activeTab === "security"} />
            </div>
          </div>

          <SavedAddressesCard
            addresses={addresses}
            onAddNew={() =>
              setAddressModal({ isOpen: true, mode: "add", target: null })
            }
            onEditAddress={(addr) =>
              setAddressModal({ isOpen: true, mode: "edit", target: addr })
            }
            onDeleteAddress={handleDeleteAddress}
            onSetDefault={handleSetDefaultAddress}
          />

          <RecentOrdersCard orders={RECENT_ORDERS} />
        </Container>
      </main>

      <Footer />

      <AddressFormModal
        isOpen={addressModal.isOpen}
        mode={addressModal.mode}
        initialAddress={addressModal.target}
        onClose={() =>
          setAddressModal({ isOpen: false, mode: "add", target: null })
        }
        onSubmit={handleSaveAddressModal}
      />
    </div>
  );
}