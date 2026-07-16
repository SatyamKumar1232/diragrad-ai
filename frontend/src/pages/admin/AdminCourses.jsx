import AdminResourceList from "./AdminResourceList";
import { courseService } from "../../services/contentService";

const AdminCourses = () => (
  <AdminResourceList
    title="Manage Courses"
    fetchAll={() => courseService.getAll({ limit: 100 })}
    onDelete={(id) => courseService.remove(id)}
    emptyHint="No courses yet — seed the database or add one via the API."
    columns={[
      { key: "title", label: "Title" },
      { key: "category", label: "Category" },
      { key: "level", label: "Level" },
      { key: "enrolledCount", label: "Enrolled" },
    ]}
  />
);

export default AdminCourses;
