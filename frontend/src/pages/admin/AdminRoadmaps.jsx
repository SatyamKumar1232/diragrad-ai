import AdminResourceList from "./AdminResourceList";
import { roadmapService } from "../../services/contentService";

const AdminRoadmaps = () => (
  <AdminResourceList
    title="Manage Roadmaps"
    fetchAll={() => roadmapService.getAll({ limit: 100 })}
    onDelete={(id) => roadmapService.remove(id)}
    emptyHint="No roadmaps yet — seed the database or add one via the API."
    columns={[
      { key: "title", label: "Title" },
      { key: "category", label: "Category" },
      { key: "difficulty", label: "Difficulty" },
      { key: "duration", label: "Duration" },
    ]}
  />
);

export default AdminRoadmaps;
