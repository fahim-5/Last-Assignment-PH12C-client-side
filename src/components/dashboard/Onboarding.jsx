// File: components/dashboard/Onboarding.jsx
import { useState } from 'react';
import { Briefcase, Coins, Loader2, Upload, UserRound } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/site/Logo';

export default function Onboarding({ onDone }) {
  const { user } = useAuth();
  const [role, setRole] = useState('worker');
  const [name, setName] = useState(user?.full_name || '');
  const [photo, setPhoto] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      setPhoto(file_url);
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await base44.functions.invoke('setupProfile', { role, display_name: name, photo_url: photo });
      await onDone?.();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Could not create your profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="mb-6 text-center"><Logo /></div>
        <div className="rounded-3xl border border-border bg-white te-layer p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-extrabold">Finish setting up your account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose how you want to use TaskEarn. Workers earn coins, buyers fund tasks. This decides your dashboard and your starting coins.
          </p>

          {error && <p className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

          <form onSubmit={submit} className="mt-6 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'worker', label: 'Worker', sub: 'Earn 10 coins', icon: UserRound },
                { key: 'buyer', label: 'Buyer', sub: 'Start with 50 coins', icon: Briefcase },
              ].map(({ key, label, sub, icon: Icon }) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setRole(key)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    role === key ? 'border-gold bg-gold/10' : 'border-border bg-white hover:border-ink/25'
                  }`}
                >
                  <Icon className="h-4 w-4 text-ink/70" />
                  <p className="mt-2 text-sm font-semibold">{label}</p>
                  <p className="text-[11px] text-muted-foreground">{sub}</p>
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Display name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="How buyers and workers see you" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="photo">Profile picture</Label>
              <div className="flex gap-2">
                <Input id="photo" value={photo} onChange={(e) => setPhoto(e.target.value)} placeholder="https://…" />
                <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-muted-foreground hover:text-ink">
                  {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                  <input type="file" accept="image/*" className="hidden" onChange={upload} />
                </label>
              </div>
            </div>

            <Button type="submit" disabled={saving} className="h-11 w-full bg-ink text-white hover:bg-ink-soft">
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Coins className="mr-2 h-4 w-4" />}
              Open my dashboard
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}