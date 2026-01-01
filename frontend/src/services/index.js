import api from './api';

export const appointmentService = {
  // Get all appointments
  getAll: async () => {
    const response = await api.get('/appointments');
    return response.data;
  },

  // Create appointment
  create: async (appointmentData) => {
    const response = await api.post('/appointments', appointmentData);
    return response.data;
  },

  // Update appointment
  update: async (id, appointmentData) => {
    const response = await api.put(`/appointments/${id}`, appointmentData);
    return response.data;
  },

  // Delete appointment
  delete: async (id) => {
    const response = await api.delete(`/appointments/${id}`);
    return response.data;
  }
};

export const doctorService = {
  // Get all doctors
  getAll: async () => {
    const response = await api.get('/doctors');
    return response.data;
  }
};

export const blogService = {
  // Get all blog posts
  getAll: async () => {
    const response = await api.get('/blog');
    return response.data;
  },

  // Get single blog post
  getById: async (id) => {
    const response = await api.get(`/blog/${id}`);
    return response.data;
  }
};

export const contactService = {
  // Send contact form
  send: async (contactData) => {
    const response = await api.post('/contact', contactData);
    return response.data;
  }
};