import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineBriefcase, HiTrash } from "react-icons/hi";
import DashboardLayout from "../../layouts/DashboardLayout";
import { applicationService } from "../../services/contentService";

const statuses = [
  { key: "saved", label: "Saved", color: "bg-slate-100 text-slate-600" },
  { key: "applied", label: "Applied", color: "bg-blue-100 text-blue-600" },
  { key: "interviewing", label: "Interviewing", color: "bg-amber-100 text-amber-700" },
  { key: "offer", label: "Offer", color: "bg-emerald-100 text-emerald-700" },
  { key: "rejected", label: "Rejected", color: "bg-rose-100 text-rose-600" },
];

const JobTrackerPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    applicationService
      .getAll()
      .then(({ data }) => setApplications(data.data))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    try {
      await applicationService.update(id, { status });
      load();
    } catch {
      toast.error("Could not update status");
    }
  };

  const removeApplication = async (id) => {
    try {
      await applicationService.remove(id);
      setApplications((prev) => prev.filter((a) => a._id !== id));
    } catch {
      toast.error("Could not remove");
    }
  };

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold text-dark dark:text-white">Job Tracker</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Track every internship application from saved to offer.
      </p>

      {loading && <p className="mt-8 text-slate-400">Loading...</p>}

      {!loading && applications.length === 0 && (
        <div className="mt-8 rounded-card border border-dashed border-slate-200 p-12 text-center dark:border-slate-700">
          <HiOutlineBriefcase className="mx-auto text-3xl text-slate-300" />
          <p className="mt-3 text-sm text-slate-400">
            No applications tracked yet. Save an internship from the Internships page to get started.
          </p>
        </div>
      )}

      {!loading && applications.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-5">
          {statuses.map((status) => (
            <div key={status.key}>
              <p className={`mb-3 w-fit rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}>
                {status.label} ({applications.filter((a) => a.status === status.key).length})
              </p>
              <div className="space-y-3">
                {applications
                  .filter((a) => a.status === status.key)
                  .map((app) => (
                    <div
                      key={app._id}
                      className="rounded-card border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-dark dark:text-white">
                            {app.internship?.company?.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{app.internship?.title}</p>
                        </div>
                        <button onClick={() => removeApplication(app._id)} className="text-slate-300 hover:text-rose-500">
                          <HiTrash size={14} />
                        </button>
                      </div>
                      <select
                        value={app.status}
                        onChange={(e) => updateStatus(app._id, e.target.value)}
                        className="mt-3 w-full rounded-lg border border-slate-200 bg-transparent px-2 py-1.5 text-xs outline-none dark:border-slate-700"
                      >
                        {statuses.map((s) => (
                          <option key={s.key} value={s.key}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default JobTrackerPage;
