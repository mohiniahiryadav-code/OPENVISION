import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Award, Github, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ProfilePage() {
  const { user, updateProfile, loading } = useAuth();
  const { addToast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [githubUsername, setGithubUsername] = useState(user?.githubUsername || '');
  const [saving, setSaving] = useState(false);

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-16 text-ov-muted">Loading profile...</div>;

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <User className="w-10 h-10 text-[#83E1B1] mx-auto" />
        <h1 className="font-display font-bold text-2xl text-ov-text">Sign in to view your profile</h1>
        <Link to="/auth" className="ov-btn-primary inline-flex">Sign In / Register</Link>
      </div>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        name: name || user.name,
        bio: bio || user.bio,
        githubUsername: githubUsername ?? user.githubUsername,
      });
      addToast('Profile updated!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="ov-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#83E1B1]/20 border border-[#83E1B1]/40 flex items-center justify-center font-display font-bold text-2xl text-[#83E1B1]">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-ov-text">{user.name}</h1>
            <p className="text-sm font-mono text-ov-muted">@{user.username} • {user.role}</p>
            {user.githubUsername && (
              <a
                href={`https://github.com/${user.githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#83E1B1] hover:underline mt-1"
              >
                <Github className="w-3.5 h-3.5" /> {user.githubUsername}
              </a>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(user.badges || ['Maker']).map((b) => (
            <span key={b} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#83E1B1]/15 text-[#83E1B1] text-xs font-mono">
              <Award className="w-3 h-3" /> {b}
            </span>
          ))}
        </div>
      </div>

      <form onSubmit={handleSave} className="ov-card p-6 space-y-4">
        <h2 className="font-display font-bold text-lg text-ov-text">Edit Developer Profile</h2>
        <div>
          <label className="block text-xs text-ov-muted mb-1">Display Name</label>
          <input value={name || user.name} onChange={(e) => setName(e.target.value)} className="ov-input" />
        </div>
        <div>
          <label className="block text-xs text-ov-muted mb-1">GitHub Username</label>
          <input value={githubUsername || user.githubUsername} onChange={(e) => setGithubUsername(e.target.value)} className="ov-input" />
        </div>
        <div>
          <label className="block text-xs text-ov-muted mb-1">Bio</label>
          <textarea rows={3} value={bio || user.bio} onChange={(e) => setBio(e.target.value)} className="ov-input" />
        </div>
        <button type="submit" disabled={saving} className="ov-btn-primary">
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
