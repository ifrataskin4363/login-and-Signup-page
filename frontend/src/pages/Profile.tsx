import React, { useState } from 'react';
import { User, Mail, Calendar, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { Badge } from '../components/ui/Badge';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { formatDisplayDate } from '../utils/formatters';

export const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [saveMessage, setSaveMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    setIsSaving(true);
    const res = await updateProfile({ name: nameInput.trim() });
    setIsSaving(false);

    if (res.success) {
      setSaveMessage('Display name updated!');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="space-y-1">
        <Badge variant="brand" icon={<User className="w-3.5 h-3.5 text-brand-600" />}>
          ACCOUNT PROFILE
        </Badge>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Profile Information
        </h1>
      </div>

      <SurfaceCard elevated className="p-5 sm:p-7 space-y-6">
        <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-brand-700 to-sky-500 p-0.5 shrink-0">
            <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center text-xl font-bold text-brand-700">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'V'}
            </div>
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              {user?.name || 'Vyora Member'}
            </h2>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
              <Calendar className="w-3.5 h-3.5 text-brand-600" />
              <span>Joined {user?.createdAt ? formatDisplayDate(user.createdAt) : 'Recently'}</span>
            </div>
          </div>
        </div>

        {saveMessage && (
          <div className="p-3 rounded-xl bg-blue-50 border border-brand-200 text-xs text-brand-700 font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
            <span>{saveMessage}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <FormInput
            label="Full Name"
            id="profile-name"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            icon={<User className="w-4 h-4" />}
            required
          />

          <FormInput
            label="Email Address"
            id="profile-email"
            type="email"
            value={user?.email || ''}
            readOnly
            disabled
            helperText="Managed by auth session"
            icon={<Mail className="w-4 h-4" />}
          />

          <div className="pt-1">
            <Button
              type="submit"
              variant="primary"
              isLoading={isSaving}
              leftIcon={<Save className="w-4 h-4" />}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </SurfaceCard>
    </div>
  );
};
