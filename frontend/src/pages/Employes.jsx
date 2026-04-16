import { useEffect, useState } from "react";
import api from "../api";

export default function Employes() {
  const [employes, setEmployes] = useState([]);
  const [postes, setPostes] = useState([]);
  const [departements, setDepartements] = useState([]);
  const [form, setForm] = useState({
    nom: "",
    email: "",
    poste: "",
    departement: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert({ type: "", message: "" }), 3000);
  };

  const loadEmployes = async () => {
    try {
      const res = await api.get("/employes");
      setEmployes(res.data);
    } catch (error) {
      showAlert("error", "Erreur lors du chargement des employés");
    }
  };

  const loadPostes = async () => {
    try {
      const res = await api.get("/postes");
      setPostes(res.data);
    } catch (error) {
      console.error("Erreur chargement postes:", error);
    }
  };

  const loadDepartements = async () => {
    try {
      const res = await api.get("/departements");
      setDepartements(res.data);
    } catch (error) {
      console.error("Erreur chargement départements:", error);
    }
  };

  useEffect(() => {
    loadEmployes();
    loadPostes();
    loadDepartements();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.nom || !form.email) {
      showAlert("error", "Veuillez remplir tous les champs obligatoires");
      return;
    }
    
    setIsLoading(true);
    try {
      if (editingId) {
        await api.put(`/employes/${editingId}`, form);
        showAlert("success", "Employé modifié avec succès !");
        setEditingId(null);
      } else {
        await api.post("/employes", form);
        showAlert("success", "Employé ajouté avec succès !");
      }
      setForm({ nom: "", email: "", poste: "", departement: "" });
      await loadEmployes();
    } catch (error) {
      showAlert("error", editingId ? "Erreur lors de la modification" : "Erreur lors de l'ajout");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (emp) => {
    setEditingId(emp._id);
    setForm({
      nom: emp.nom,
      email: emp.email,
      poste: emp.poste?._id || "",
      departement: emp.departement?._id || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet employé ?")) {
      try {
        await api.delete(`/employes/${id}`);
        await loadEmployes();
        showAlert("success", "Employé supprimé avec succès !");
      } catch (error) {
        showAlert("error", "Erreur lors de la suppression");
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ nom: "", email: "", poste: "", departement: "" });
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Gestion des Employés</h1>
                <p className="text-green-100 text-sm">Gérez votre équipe efficacement</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                name="nom"
                placeholder="Nom complet *"
                onChange={handleChange}
                value={form.nom}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white transition-all hover:border-green-300"
              />
              <input
                name="email"
                type="email"
                placeholder="Email *"
                onChange={handleChange}
                value={form.email}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white transition-all hover:border-green-300"
              />
              <select
                name="poste"
                onChange={handleChange}
                value={form.poste}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white transition-all hover:border-green-300"
              >
                <option value="">Sélectionner un poste</option>
                {postes.map((poste) => (
                  <option key={poste._id} value={poste._id}>{poste.titre}</option>
                ))}
              </select>
              <select
                name="departement"
                onChange={handleChange}
                value={form.departement}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white transition-all hover:border-green-300"
              >
                <option value="">Sélectionner un département</option>
                {departements.map((dept) => (
                  <option key={dept._id} value={dept._id}>{dept.nom}</option>
                ))}
              </select>
            </div>
            <div className="mt-4 flex justify-end space-x-3">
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
                disabled={isLoading || !form.nom || !form.email}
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
            <h2 className="text-lg font-semibold text-gray-800">Liste des employés</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-green-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Employé</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Poste</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Département</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {employes.map((emp) => (
                  <tr key={emp._id} className="hover:bg-green-50 transition-all duration-200 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-green-600 font-medium text-sm">{emp.nom?.charAt(0).toUpperCase()}</span>
                        </div>
                        <span className="font-medium text-gray-900">{emp.nom}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{emp.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs">
                        {emp.poste?.titre || "Non assigné"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs">
                        {emp.departement?.nom || "Non assigné"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(emp)}
                          className="text-gray-500 hover:text-green-600 transition-all duration-200"
                          title="Modifier"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(emp._id)}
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
                {employes.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                      Aucun employé trouvé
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