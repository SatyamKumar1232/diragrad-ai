import api from "./api";

export const roadmapService = {
  getAll: (params) => api.get("/roadmaps", { params }),
  getBySlug: (slug) => api.get(`/roadmaps/${slug}`),
  create: (data) => api.post("/roadmaps", data),
  update: (id, data) => api.put(`/roadmaps/${id}`, data),
  remove: (id) => api.delete(`/roadmaps/${id}`),
};

export const internshipService = {
  getAll: (params) => api.get("/internships", { params }),
  getById: (id) => api.get(`/internships/${id}`),
  create: (data) => api.post("/internships", data),
  update: (id, data) => api.put(`/internships/${id}`, data),
  remove: (id) => api.delete(`/internships/${id}`),
};

export const courseService = {
  getAll: (params) => api.get("/courses", { params }),
  getBySlug: (slug) => api.get(`/courses/${slug}`),
  create: (data) => api.post("/courses", data),
  update: (id, data) => api.put(`/courses/${id}`, data),
  remove: (id) => api.delete(`/courses/${id}`),
};

export const testimonialService = {
  getAll: (featured) => api.get("/testimonials", { params: featured ? { featured: true } : {} }),
  create: (data) => api.post("/testimonials", data),
  update: (id, data) => api.put(`/testimonials/${id}`, data),
  remove: (id) => api.delete(`/testimonials/${id}`),
};

export const blogService = {
  getAll: (params) => api.get("/blogs", { params }),
  getBySlug: (slug) => api.get(`/blogs/${slug}`),
  create: (data) => api.post("/blogs", data),
  update: (id, data) => api.put(`/blogs/${id}`, data),
  remove: (id) => api.delete(`/blogs/${id}`),
};

export const profileService = {
  getMine: () => api.get("/profile"),
  updateMine: (data) => api.put("/profile", data),
};

export const notificationService = {
  getAll: () => api.get("/notifications"),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put("/notifications/read-all"),
};

export const bookmarkService = {
  getAll: (itemType) => api.get("/bookmarks", { params: itemType ? { itemType } : {} }),
  add: (itemType, itemId) => api.post("/bookmarks", { itemType, itemId }),
  remove: (id) => api.delete(`/bookmarks/${id}`),
};

export const applicationService = {
  getAll: (status) => api.get("/applications", { params: status ? { status } : {} }),
  add: (data) => api.post("/applications", data),
  update: (id, data) => api.put(`/applications/${id}`, data),
  remove: (id) => api.delete(`/applications/${id}`),
};
