import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const api = {
  // CRUD de Cursos con toda la info requerida [cite: 8-14]
  getCursos: () => axios.get(`${API_URL}/cursos`),
  saveCurso: (curso) => axios.post(`${API_URL}/cursos`, curso),
  // Gestión de Docentes [cite: 15-18]
  getDocentes: () => axios.get(`${API_URL}/docentes`)
};