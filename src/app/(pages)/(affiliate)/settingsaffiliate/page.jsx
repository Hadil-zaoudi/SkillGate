import AccountSettingForm from "@/app/components/settingsteacher/AccountSettingForm";
import ChangePassword from "@/app/components/settingsteacher/ChangePassword";
import PaymentCard from "@/app/components/settingsteacher/PaymentCard";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-12">
      <AccountSettingForm className="" isAffiliate={true} />

      <div className="flex flex-row flex-wrap gap-12   justify-center">
        <ChangePassword isAffiliate={true} />
        <PaymentCard isAffiliate={true} />
      </div>
    </div>
  );
}
