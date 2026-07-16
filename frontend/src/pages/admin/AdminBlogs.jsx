import AdminResourceList from "./AdminResourceList";
import { blogService } from "../../services/contentService";

const AdminBlogs = () => (
  <AdminResourceList
    title="Manage Blogs"
    fetchAll={() => blogService.getAll({ limit: 100 })}
    onDelete={(id) => blogService.remove(id)}
    emptyHint="No blog posts yet — publish one via the API."
    columns={[
      { key: "title", label: "Title" },
      { key: "isPublished", label: "Published", render: (item) => (item.isPublished ? "Yes" : "No") },
      {
        key: "createdAt",
        label: "Created",
        render: (item) => new Date(item.createdAt).toLocaleDateString(),
      },
    ]}
  />
);

export default AdminBlogs;
