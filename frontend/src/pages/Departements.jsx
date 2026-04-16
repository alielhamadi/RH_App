import { useEffect, useState } from "react";
import api from "../api";

export default function Departements() {
  const [deps, setDeps] = useState([]);
  const [nom, setNom] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert({ type: "", message: "" }), 3000);
  };

  const load = async () => {
    try {
      const res = await api.get("/departements");
      setDeps(res.data);
    } catch (error) {
      showAlert("error", "Erreur lors du chargement des départements");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async () => {
    if (!nom.trim()) {
      showAlert("error", "Veuillez entrer un nom de département");
      return;
    }
    
    setIsLoading(true);
    try {
      if (editingId) {
        await api.put(`/departements/${editingId}`, { nom });
        showAlert("success", "Département modifié avec succès !");
        setEditingId(null);
      } else {
        await api.post("/departements", { nom });
        showAlert("success", "Département ajouté avec succès !");
      }
      setNom("");
      await load();
    } catch (error) {
      showAlert("error", editingId ? "Erreur lors de la modification" : "Erreur lors de l'ajout");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (dept) => {
    setEditingId(dept._id);
    setNom(dept.nom);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id, nom) => {
    if (window.confirm(`Supprimer le département "${nom}" ?`)) {
      try {
        await api.delete(`/departements/${id}`);
        await load();
        showAlert("success", "Département supprimé avec succès !");
      } catch (error) {
        showAlert("error", "Erreur lors de la suppression");
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setNom("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alertes */}
        {alert.message && (
          <div className={`mb-4 p-4 rounded-lg shadow-sm transition-all duration-300 ${
            alert.type === "success" 
              ? "bg-green-100 border-l-4 border-green-500 text-green-800" 
              : "bg-red-100 border-l-4 border-red-500 text-red-800"
          }`}>
            <div className="flex items-center">
              {alert.type === "success" ? (
                <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              {alert.message}
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-white rounded-xl shadow-md mb-6 overflow-hidden border border-green-100 transition-all hover:shadow-lg">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Gestion des Départements</h1>
                <p className="text-green-100 text-sm">Organisez votre structure par départements</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex gap-4">
              <input
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="Nom du département *"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white transition-all hover:border-green-300"
              />
              {editingId && (
                <button
                  onClick={cancelEdit}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200"
                >
                  Annuler
                </button>
              )}
              <button
                onClick={handleSubmit}
                disabled={isLoading || !nom.trim()}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                {isLoading ? "Chargement..." : (editingId ? "Modifier" : "Ajouter")}
              </button>
            </div>
          </div>
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-green-100 transition-all hover:shadow-lg">
          <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
            <h2 className="text-lg font-semibold text-gray-800">Liste des départements</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-green-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">#</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Nom du département</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {deps.map((d, index) => (
                  <tr key={d._id} className="hover:bg-green-50 transition-all duration-200 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-green-600 font-medium text-sm">{d.nom?.charAt(0).toUpperCase()}</span>
                        </div>
                        <span className="font-medium text-gray-900">{d.nom}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(d)}
                          className="text-gray-500 hover:text-green-600 transition-all duration-200"
                          title="Modifier"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(d._id, d.nom)}
                          className="text-gray-500 hover:text-red-600 transition-all duration-200"
                          title="Supprimer"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {deps.length === 0 && (
                  <tr>
                    <td colSpan="3" className="px-6 py-12 text-center text-gray-500">
                      Aucun département trouvé
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}