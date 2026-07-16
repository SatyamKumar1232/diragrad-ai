import AdminResourceList from "./AdminResourceList";
import { testimonialService } from "../../services/contentService";

const AdminTestimonials = () => (
  <AdminResourceList
    title="Manage Testimonials"
    fetchAll={() => testimonialService.getAll()}
    onDelete={(id) => testimonialService.remove(id)}
    emptyHint="No testimonials yet — seed the database or add one via the API."
    columns={[
      { key: "studentName", label: "Student" },
      { key: "companyName", label: "Company" },
      { key: "rating", label: "Rating" },
      { key: "isFeatured", label: "Featured", render: (item) => (item.isFeatured ? "Yes" : "No") },
    ]}
  />
);

export default AdminTestimonials;
