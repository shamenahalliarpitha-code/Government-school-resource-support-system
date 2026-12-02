
import { useState } from "react";
import {
  Search,
  Plus,
  School,
  Pencil,
  Trash2,
  X,
  Building2,
  Users,
  MapPin,
} from "lucide-react";

const initialSchools = [
  {
    id: 1,
    name: "Government Higher Primary School",
    udise: "29180100101",
    location: "Davanagere",
    type: "Primary",
    students: 320,
    classrooms: 8,
    toilets: 4,
    drinkingWater: true,
    electricity: true,
    library: true,
    computerLab: false,
  },
  {
    id: 2,
    name: "Government High School",
    udise: "29180100202",
    location: "Harihar",
    type: "High School",
    students: 450,
    classrooms: 12,
    toilets: 6,
    drinkingWater: true,
    electricity: true,
    library: true,
    computerLab: true,
  },
  {
    id: 3,
    name: "Government Primary School",
    udise: "29180100303",
    location: "Channagiri",
    type: "Primary",
    students: 180,
    classrooms: 5,
    toilets: 2,
    drinkingWater: false,
    electricity: true,
    library: false,
    computerLab: false,
  },
];

const emptyForm = {
  name: "",
  udise: "",
  location: "",
  type: "Primary",
  students: "",
  classrooms: "",
  toilets: "",
  drinkingWater: false,
  electricity: false,
  library: false,
  computerLab: false,
};

function Schools() {
  const [schools, setSchools] = useState(initialSchools);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredSchools = schools.filter((school) =>
    `${school.name} ${school.udise} ${school.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (school) => {
    setEditingId(school.id);
    setForm({
      ...school,
      students: String(school.students),
      classrooms: String(school.classrooms),
      toilets: String(school.toilets),
    });
    setShowForm(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const schoolData = {
      ...form,
      students: Number(form.students),
      classrooms: Number(form.classrooms),
      toilets: Number(form.toilets),
    };

    if (editingId !== null) {
      setSchools((previous) =>
        previous.map((school) =>
          school.id === editingId
            ? { ...school, ...schoolData }
            : school
        )
      );
    } else {
      setSchools((previous) => [
        ...previous,
        { id: Date.now(), ...schoolData },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteSchool = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this school?"
    );

    if (confirmed) {
      setSchools((previous) =>
        previous.filter((school) => school.id !== id)
      );
    }
  };

  return (
    <div className="schools-page">
      <div className="schools-heading">
        <div>
          <h2>Schools Management</h2>
          <p>Manage government school registrations and infrastructure.</p>
        </div>

        <button className="school-add-button" onClick={openAddForm}>
          <Plus size={18} />
          Add School
        </button>
      </div>

      <div className="schools-summary">
        <div className="school-summary-card">
          <School size={22} />
          <div>
            <span>Total Schools</span>
            <strong>{schools.length}</strong>
          </div>
        </div>

        <div className="school-summary-card">
          <Users size={22} />
          <div>
            <span>Total Students</span>
            <strong>
              {schools.reduce(
                (total, school) => total + school.students,
                0
              )}
            </strong>
          </div>
        </div>

        <div className="school-summary-card">
          <Building2 size={22} />
          <div>
            <span>Locations Covered</span>
            <strong>
              {new Set(schools.map((school) => school.location)).size}
            </strong>
          </div>
        </div>
      </div>

      <div className="schools-list-panel">
        <div className="schools-list-heading">
          <div>
            <h3>Registered Schools</h3>
            <p>School details and available infrastructure</p>
          </div>

          <div className="schools-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search schools..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="schools-table-wrapper">
          <table className="schools-table">
            <thead>
              <tr>
                <th>School Details</th>
                <th>UDISE Code</th>
                <th>Location</th>
                <th>Students</th>
                <th>Infrastructure</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredSchools.map((school) => (
                <tr key={school.id}>
                  <td>
                    <strong>{school.name}</strong>
                    <span className="school-type">{school.type}</span>
                  </td>

                  <td>{school.udise}</td>

                  <td>
                    <span className="school-location">
                      <MapPin size={14} />
                      {school.location}
                    </span>
                  </td>

                  <td>{school.students}</td>

                  <td>
                    <span className="infrastructure-count">
                      {[
                        school.drinkingWater,
                        school.electricity,
                        school.library,
                        school.computerLab,
                      ].filter(Boolean).length}{" "}
                      / 4 facilities
                    </span>
                  </td>

                  <td>
                    <div className="school-actions">
                      <button
                        className="school-edit-button"
                        title="Edit school"
                        onClick={() => openEditForm(school)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="school-delete-button"
                        title="Delete school"
                        onClick={() => deleteSchool(school.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSchools.length === 0 && (
                <tr>
                  <td colSpan="6" className="schools-empty">
                    No schools found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="school-modal-overlay">
          <div className="school-modal">
            <div className="school-modal-heading">
              <div>
                <h3>
                  {editingId !== null ? "Edit School" : "Add New School"}
                </h3>
                <p>Enter school and infrastructure details.</p>
              </div>

              <button
                type="button"
                className="school-close-button"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="school-form-grid">
                <label>
                  School Name
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter school name"
                    required
                  />
                </label>

                <label>
                  UDISE Code
                  <input
                    name="udise"
                    value={form.udise}
                    onChange={updateField}
                    placeholder="Enter UDISE code"
                    required
                  />
                </label>

                <label>
                  Location
                  <input
                    name="location"
                    value={form.location}
                    onChange={updateField}
                    placeholder="Enter village or town"
                    required
                  />
                </label>

                <label>
                  School Type
                  <select
                    name="type"
                    value={form.type}
                    onChange={updateField}
                  >
                    <option>Primary</option>
                    <option>Upper Primary</option>
                    <option>High School</option>
                    <option>Higher Secondary</option>
                  </select>
                </label>

                <label>
                  Number of Students
                  <input
                    type="number"
                    name="students"
                    min="0"
                    value={form.students}
                    onChange={updateField}
                    required
                  />
                </label>

                <label>
                  Number of Classrooms
                  <input
                    type="number"
                    name="classrooms"
                    min="0"
                    value={form.classrooms}
                    onChange={updateField}
                    required
                  />
                </label>

                <label>
                  Number of Toilets
                  <input
                    type="number"
                    name="toilets"
                    min="0"
                    value={form.toilets}
                    onChange={updateField}
                    required
                  />
                </label>
              </div>

              <div className="school-facilities">
                <h4>Infrastructure Facilities</h4>

                <div className="school-checkbox-grid">
                  <label>
                    <input
                      type="checkbox"
                      name="drinkingWater"
                      checked={form.drinkingWater}
                      onChange={updateField}
                    />
                    Drinking Water
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="electricity"
                      checked={form.electricity}
                      onChange={updateField}
                    />
                    Electricity
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="library"
                      checked={form.library}
                      onChange={updateField}
                    />
                    Library
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="computerLab"
                      checked={form.computerLab}
                      onChange={updateField}
                    />
                    Computer Lab
                  </label>
                </div>
              </div>

              <div className="school-form-actions">
                <button
                  type="button"
                  className="school-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="school-save-button">
                  {editingId !== null ? "Save Changes" : "Add School"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Schools;
