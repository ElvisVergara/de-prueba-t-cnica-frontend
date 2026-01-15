import { useEffect, useState } from 'react';
import { api } from '../services/api';

export const ListaCursos = ({ refreshKey }) => {
    const [cursos, setCursos] = useState([]);
    const [docentes, setDocentes] = useState([]);

    // Estados para cumplir con los 3 FILTROS requeridos [cite: 21]
    const [filtroNombre, setFiltroNombre] = useState("");
    const [filtroPrecioMax, setFiltroPrecioMax] = useState("");
    const [filtroDocente, setFiltroDocente] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            const [resCursos, resDocentes] = await Promise.all([api.getCursos(), api.getDocentes()]);
            setCursos(resCursos.data);
            setDocentes(resDocentes.data);
        };
        fetchData();
    }, [refreshKey]);

    // Lógica de filtrado
    const cursosFiltrados = cursos.filter(c => {
        return c.nombre.toLowerCase().includes(filtroNombre.toLowerCase()) &&
            (filtroPrecioMax === "" || parseFloat(c.precio) <= parseFloat(filtroPrecioMax)) &&
            (filtroDocente === "" || c.docenteId === filtroDocente);
    });

    return (
        <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Cursos Disponibles</h2>

            {/* Sección de Filtros - Requisito 21 [cite: 21] */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <input placeholder="Filtrar por nombre..." className="border p-2 rounded" onChange={e => setFiltroNombre(e.target.value)} />
                <input type="number" placeholder="Precio máximo..." className="border p-2 rounded" onChange={e => setFiltroPrecioMax(e.target.value)} />
                <select className="border p-2 rounded" onChange={e => setFiltroDocente(e.target.value)}>
                    <option value="">Todos los docentes</option>
                    {docentes.map(d => <option key={d.id} value={d.id}>{d.nombre}</option>)}
                </select>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-2 border">Curso</th>
                            <th className="p-2 border">Precio</th>
                            <th className="p-2 border">Semanas</th>
                            <th className="p-2 border">Docente</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cursosFiltrados.map(curso => (
                            <tr key={curso.id} className="hover:bg-gray-50">
                                <td className="p-2 border">{curso.nombre}</td>
                                <td className="p-2 border">${curso.precio}</td>
                                <td className="p-2 border">{curso.semanas}</td>
                                <td className="p-2 border">{docentes.find(d => d.id === curso.docenteId)?.nombre}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};