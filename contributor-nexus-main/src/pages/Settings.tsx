import { Settings as SettingsIcon } from "lucide-react";

const SettingsPage = () => (
  <div className="space-y-6 max-w-3xl">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>
      <p className="text-muted-foreground text-sm mt-1">Manage your account and preferences</p>
    </div>

    <div className="glass-card-solid p-6 space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <SettingsIcon className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Account Settings</h3>
          <p className="text-xs text-muted-foreground">Configure your profile and preferences</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between py-3 border-b border-border">
          <div>
            <p className="text-sm font-medium text-foreground">Email Notifications</p>
            <p className="text-xs text-muted-foreground">Receive email for PR reviews</p>
          </div>
          <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
            <div className="w-4 h-4 bg-primary-foreground rounded-full absolute right-1 top-1" />
          </div>
        </div>
        <div className="flex items-center justify-between py-3 border-b border-border">
          <div>
            <p className="text-sm font-medium text-foreground">Auto-sync Repositories</p>
            <p className="text-xs text-muted-foreground">Automatically detect new repos</p>
          </div>
          <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
            <div className="w-4 h-4 bg-primary-foreground rounded-full absolute right-1 top-1" />
          </div>
        </div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm font-medium text-foreground">Weekly Digest</p>
            <p className="text-xs text-muted-foreground">Summary of your contributions</p>
          </div>
          <div className="w-10 h-6 bg-muted rounded-full relative cursor-pointer">
            <div className="w-4 h-4 bg-muted-foreground rounded-full absolute left-1 top-1" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default SettingsPage;
