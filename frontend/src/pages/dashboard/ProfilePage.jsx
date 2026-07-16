import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiPlus, HiX } from "react-icons/hi";
import DashboardLayout from "../../layouts/DashboardLayout";
import FormInput from "../../components/ui/FormInput";
import { profileService } from "../../services/contentService";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [skillInput, setSkillInput] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    profileService.getMine().then(({ data }) => setProfile(data.data));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await profileService.updateMine(profile);
      setProfile(data.data);
      toast.success("Profile updated");
    } catch {
      toast.error("Could not update profile");
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => {
    if (!skillInput.trim()) return;
    setProfile({ ...profile, skills: [...(profile.skills || []), skillInput.trim()] });
    setSkillInput("");
  };

  const removeSkill = (skill) => {
    setProfile({ ...profile, skills: profile.skills.filter((s) => s !== skill) });
  };

  if (!profile) {
    return (
      <DashboardLayout>
        <p className="text-slate-400">Loading profile...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold text-dark dark:text-white">Your Profile</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Keep this updated — it powers your AI career report and recommendations.
      </p>

      <form onSubmit={handleSave} className="mt-8 max-w-2xl rounded-card border border-slate-100 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
        <FormInput
          label="Headline"
          placeholder="e.g. Aspiring Full Stack Developer"
          value={profile.headline || ""}
          onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
        />

        <div className="mb-5">
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Bio</label>
          <textarea
            rows={4}
            value={profile.bio || ""}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <FormInput
          label="Location"
          value={profile.location || ""}
          onChange={(e) => setProfile({ ...profile, location: e.target.value })}
        />
        <FormInput
          label="Career Goal"
          placeholder="e.g. SDE at a top product company"
          value={profile.careerGoal || ""}
          onChange={(e) => setProfile({ ...profile, careerGoal: e.target.value })}
        />

        <div className="mb-6">
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Skills</label>
          <div className="flex gap-2">
            <input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
              placeholder="Add a skill and press Enter"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <button type="button" onClick={addSkill} className="rounded-xl bg-primary/10 px-4 text-primary">
              <HiPlus />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.skills?.map((skill) => (
              <span
                key={skill}
                className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
              >
                {skill}
                <button type="button" onClick={() => removeSkill(skill)}>
                  <HiX size={12} />
                </button>
              </span>
            ))}
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-gradient disabled:opacity-60">
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </DashboardLayout>
  );
};

export default ProfilePage;
