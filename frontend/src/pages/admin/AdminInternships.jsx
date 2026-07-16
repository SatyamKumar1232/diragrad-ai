import AdminResourceList from "./AdminResourceList";
import { internshipService } from "../../services/contentService";

const AdminInternships = () => (
  <AdminResourceList
    title="Manage Internships"
    fetchAll={() => internshipService.getAll({ limit: 100 })}
    onDelete={(id) => internshipService.remove(id)}
    emptyHint="No internships yet — seed the database or add one via the API."
    columns={[
      { key: "title", label: "Title" },
      { key: "company", label: "Company", render: (item) => item.company?.name || "—" },
      { key: "location", label: "Location" },
      {
        key: "deadline",
        label: "Deadline",
        render: (item) => new Date(item.deadline).toLocaleDateString(),
      },
    ]}
  />
);

export default AdminInternships;
