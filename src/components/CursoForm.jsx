import { useForm } from 'react-hook-form';
import { api } from '../services/api';
import { useEffect, useState } from 'react';

export const CursoForm = ({ onCursoAdded }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [docentes, setDocentes] = useState([]);

    useEffect(() => {
        api.getDocentes().then(res => setDocentes(res.data));
    }, []);

    const onSubmit = async (data) => {
        console.log("Datos capturados:", data); // Esto aparecerá en la consola del navegador (F12)
        try {
            // Validamos que los datos sean números reales
            const cursoData = {
                ...data,
                semanas: Number(data.semanas),
                precio: Number(data.precio)
            };

            const response = await api.saveCurso(cursoData);

            if (response.status === 201 || response.status === 200) {
                alert("✅ ¡Curso guardado exitosamente!");
                reset(); // Limpia los campos
                onCursoAdded(); // Actualiza la tabla de abajo
            }
        } catch (error) {
            console.error("Error detallado:", error);
            alert("❌ Error al guardar: Asegúrate de que el backend (npm run backend) esté encendido.");
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-4">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 space-y-4 text-left">
                <h2 className="text-2xl font-bold text-blue-800 border-b pb-4">Registrar Nuevo Curso</h2>

                <div className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-600">Nombre del Curso</label>
                    <input {...register("nombre", { required: true })} className="border-2 p-2 rounded-lg" />
                </div>

                <div className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-600">Descripción</label>
                    <textarea {...register("descripcion")} className="border-2 p-2 rounded-lg" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        <label className="text-sm font-semibold text-gray-600">Duración (Semanas)</label>
                        <input type="number" {...register("semanas", { required: true })} className="border-2 p-2 rounded-lg" />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-sm font-semibold text-gray-600">Precio ($)</label>
                        <input type="number" step="0.01" {...register("precio", { required: true })} className="border-2 p-2 rounded-lg" />
                    </div>
                </div>

                <div className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-600">Docente Responsable</label>
                    <select {...register("docenteId", { required: true })} className="border-2 p-2 rounded-lg bg-white">
                        <option value="">Seleccione un docente...</option>
                        {docentes.map(d => <option key={d.id} value={d.id}>{d.nombre}</option>)}
                    </select>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition shadow-md">
                    Guardar Curso
                </button>
            </form>
        </div>
    );
};