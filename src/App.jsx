import React, { useState, useEffect } from 'react';
import { Search, Calendar, Building2, MapPin, ExternalLink, Filter, Briefcase, Star, RefreshCw } from 'lucide-react';

// Servicio API integrado en el componente
const API_BASE_URL = 'http://localhost:5000/api';

const fetchJobs = async (filters = {}) => {
  try {
    const params = new URLSearchParams();

    if (filters.source && filters.source !== 'all') {
      params.append('source', filters.source);
    }

    if (filters.category && filters.category !== 'all') {
      params.append('category', filters.category);
    }

    if (filters.search) {
      params.append('search', filters.search);
    }

    const response = await fetch(`${API_BASE_URL}/jobs?${params.toString()}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

// Simulación de datos del backend para demo
const mockJobs = [
  {
    id: 1,
    title: "Técnico/a Informático/a - Ayuntamiento de Valladolid",
    source: "BOP Valladolid",
    organization: "Ayuntamiento de Valladolid",
    location: "Valladolid",
    publishDate: "2026-02-10",
    deadline: "2026-03-15",
    category: "Administración Local",
    description: "Convocatoria para cubrir una plaza de técnico informático en el departamento de sistemas del Ayuntamiento.",
    requirements: "Titulación universitaria en Ingeniería Informática o equivalente",
    url: "https://bop.diputaciondevalladolid.es/ejemplo1"
  },
  {
    id: 2,
    title: "Desarrollador/a Web - Junta de Castilla y León",
    source: "BOCYL",
    organization: "Junta de Castilla y León",
    location: "Valladolid",
    publishDate: "2026-02-09",
    deadline: "2026-03-01",
    category: "Administración Autonómica",
    description: "Proceso selectivo para incorporación de desarrollador web especializado en aplicaciones gubernamentales.",
    requirements: "Experiencia en desarrollo web, conocimientos de React, Node.js",
    url: "https://bocyl.jcyl.es/ejemplo2"
  },
  {
    id: 3,
    title: "Administrador/a de Sistemas - Universidad de Valladolid",
    source: "Boletín UVa",
    organization: "Universidad de Valladolid",
    location: "Valladolid",
    publishDate: "2026-02-08",
    deadline: "2026-02-28",
    category: "Universidad",
    description: "Plaza de administrador de sistemas para el Centro de Proceso de Datos de la UVa.",
    requirements: "Titulación en Informática, conocimientos en Linux, virtualización y redes",
    url: "https://www.uva.es/ejemplo3"
  },
  {
    id: 4,
    title: "Analista Programador/a - Ministerio de Hacienda",
    source: "BOE",
    organization: "Ministerio de Hacienda",
    location: "Madrid",
    publishDate: "2026-02-07",
    deadline: "2026-03-20",
    category: "Administración General del Estado",
    description: "Convocatoria de proceso selectivo para analista programador en el área de desarrollo de aplicaciones tributarias.",
    requirements: "Grado en Ingeniería Informática, conocimientos de Java y bases de datos",
    url: "https://boe.es/ejemplo4"
  },
  {
    id: 5,
    title: "Técnico/a Ciberseguridad - Diputación de Valladolid",
    source: "BOP Valladolid",
    organization: "Diputación Provincial de Valladolid",
    location: "Valladolid",
    publishDate: "2026-02-06",
    deadline: "2026-03-10",
    category: "Administración Provincial",
    description: "Incorporación de técnico especializado en ciberseguridad para la Diputación Provincial.",
    requirements: "Certificaciones en seguridad informática, experiencia en análisis de vulnerabilidades",
    url: "https://bop.diputaciondevalladolid.es/ejemplo5"
  },
  {
    id: 6,
    title: "Investigador/a Tecnologías de la Información - UVa",
    source: "Boletín UVa",
    organization: "Universidad de Valladolid - Departamento de Informática",
    location: "Valladolid",
    publishDate: "2026-02-05",
    deadline: "2026-02-25",
    category: "Universidad",
    description: "Contrato de investigación en el área de inteligencia artificial y aprendizaje automático.",
    requirements: "Doctorado en Informática o campos relacionados, publicaciones en revistas JCR",
    url: "https://www.uva.es/ejemplo6"
  }
];

const App = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sources = ['Todas', 'BOE', 'BOCYL', 'BOP Valladolid', 'Boletín UVa'];
  const categories = ['Todas', 'Administración General del Estado', 'Administración Autonómica',
    'Administración Provincial', 'Administración Local', 'Universidad'];

  // Cargar datos iniciales
  useEffect(() => {
    loadJobs();
    loadFavorites();
  }, []);

  // Cargar ofertas desde la API o datos mock
  const loadJobs = async () => {
    try {
      setLoading(true);

      // Intentar cargar desde la API
      try {
        const data = await fetchJobs();
        setJobs(data);
        setLoading(false);
      } catch (apiError) {
        // Si falla la API, usar datos mock
        console.log('API no disponible, usando datos de demostración');
        setTimeout(() => {
          setJobs(mockJobs);
          setLoading(false);
        }, 500);
      }
    } catch (err) {
      setError('Error al cargar las ofertas');
      setLoading(false);
    }
  };

  // Cargar favoritos desde localStorage
  const loadFavorites = () => {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  };

  // Guardar favoritos en localStorage
  const saveFavorites = (newFavorites) => {
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  // Aplicar filtros
  useEffect(() => {
    let filtered = jobs;

    if (searchTerm) {
      filtered = filtered.filter(job =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.organization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSource !== 'all') {
      filtered = filtered.filter(job => job.source === selectedSource);
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(job => job.category === selectedCategory);
    }

    setFilteredJobs(filtered);
  }, [searchTerm, selectedSource, selectedCategory, jobs]);

  const toggleFavorite = (jobId) => {
    const newFavorites = favorites.includes(jobId)
        ? favorites.filter(id => id !== jobId)
        : [...favorites, jobId];

    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const end = new Date(deadline);
    const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const refreshData = () => {
    loadJobs();
  };

  if (loading) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Cargando ofertas...</p>
          </div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button
                onClick={refreshData}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Reintentar
            </button>
          </div>
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        {/* Header */}
        <header className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Briefcase className="w-8 h-8 text-indigo-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Ofertas IT - Boletines Oficiales</h1>
                  <p className="text-sm text-gray-600">Empleo público en informática y tecnología</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button
                    onClick={refreshData}
                    className="flex items-center space-x-2 px-4 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span className="hidden sm:inline">Actualizar</span>
                </button>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{filteredJobs.length} ofertas disponibles</p>
                  <p className="text-xs text-gray-500">Actualizado hoy</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex flex-col space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Buscar por título, organismo o descripción..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              {/* Filter Toggle */}
              <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 font-medium"
              >
                <Filter className="w-5 h-5" />
                <span>{showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}</span>
              </button>

              {/* Filters */}
              {showFilters && (
                  <div className="grid md:grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fuente del boletín
                      </label>
                      <select
                          value={selectedSource}
                          onChange={(e) => setSelectedSource(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      >
                        <option value="all">Todas las fuentes</option>
                        {sources.slice(1).map(source => (
                            <option key={source} value={source}>{source}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Categoría
                      </label>
                      <select
                          value={selectedCategory}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      >
                        <option value="all">Todas las categorías</option>
                        {categories.slice(1).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>
              )}
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-4">
            {filteredJobs.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                  <p className="text-gray-500 text-lg">No se encontraron ofertas con los criterios seleccionados</p>
                </div>
            ) : (
                filteredJobs.map(job => {
                  const daysRemaining = getDaysRemaining(job.deadline);
                  const isUrgent = daysRemaining <= 7;
                  const isFavorite = favorites.includes(job.id);

                  return (
                      <div key={job.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="text-xl font-bold text-gray-900 flex-1">{job.title}</h3>
                                <button
                                    onClick={() => toggleFavorite(job.id)}
                                    className="ml-4 text-gray-400 hover:text-yellow-500 transition-colors"
                                >
                                  <Star className={`w-6 h-6 ${isFavorite ? 'fill-yellow-500 text-yellow-500' : ''}`} />
                                </button>
                              </div>
                              <div className="flex flex-wrap gap-2 mb-3">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                            {job.source}
                          </span>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            {job.category}
                          </span>
                                {isUrgent && (
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                              ⚡ Plazo próximo
                            </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center text-gray-600">
                              <Building2 className="w-5 h-5 mr-2 text-gray-400" />
                              <span className="text-sm">{job.organization}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <MapPin className="w-5 h-5 mr-2 text-gray-400" />
                              <span className="text-sm">{job.location}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <Calendar className="w-5 h-5 mr-2 text-gray-400" />
                              <span className="text-sm">Publicado: {formatDate(job.publishDate)}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <Calendar className="w-5 h-5 mr-2 text-gray-400" />
                              <span className={`text-sm font-medium ${isUrgent ? 'text-red-600' : ''}`}>
                          Plazo: {formatDate(job.deadline)} ({daysRemaining} días)
                        </span>
                            </div>
                          </div>

                          <p className="text-gray-700 mb-3">{job.description}</p>

                          <div className="bg-gray-50 rounded-lg p-3 mb-4">
                            <p className="text-sm text-gray-600">
                              <span className="font-semibold">Requisitos:</span> {job.requirements}
                            </p>
                          </div>

                          <div className="flex justify-end">
                            <a
                                href={job.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                              Ver convocatoria completa
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </a>
                          </div>
                        </div>
                      </div>
                  );
                })
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white mt-12 border-t">
          <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600">
            <p className="text-sm">
              Visor de Ofertas IT en Boletines Oficiales - Fuentes: BOE, BOCYL, BOP Valladolid, Universidad de Valladolid
            </p>
            <p className="text-xs mt-2 text-gray-500">
              Los datos se actualizan diariamente. Verifica siempre la información en la fuente oficial.
            </p>
          </div>
        </footer>
      </div>
  );
};

export default App;