import { useState } from 'react';
import { CursoForm } from './components/CursoForm';
import { ListaCursos } from './components/ListaCursos';

function App() {
  // Estado para refrescar la lista automáticamente al guardar un curso
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      {/* Header con estilo CESDE */}
      <header className="bg-blue-700 text-white p-6 shadow-md mb-8">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold">Gestión de Cursos - CESDE</h1>
          <p className="text-blue-100">Prueba de Idoneidad Docente</p>
        </div>
      </header>

      <main className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sección Formulario: Ocupa 1 columna en desktop */}
        <section className="lg:col-span-1">
          <div className="sticky top-4">
            <CursoForm onCursoAdded={handleRefresh} />
          </div>
        </section>

        {/* Sección Tabla y Filtros: Ocupa 2 columnas en desktop */}
        <section className="lg:col-span-2">
          <ListaCursos refreshKey={refreshKey} />
        </section>
      </main>
    </div>
  );
}

export default App;