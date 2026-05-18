import { useState }
from "react";

import API
from "../api/axios";

const LeadForm = ({
  fetchLeads
}: any) => {

  const [formData, setFormData] =
    useState({

      name: "",
      email: "",
      status: "New",
      source: "Website"
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement
    >
  ) => {

    setFormData({
      ...formData,
      [e.target.name]:
      e.target.value
    });
  };

  const handleSubmit =
  async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      await API.post(
        "/leads",
        formData
      );

      fetchLeads();

      setFormData({
        name: "",
        email: "",
        status: "New",
        source: "Website"
      });

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow mb-6"
    >

      <div className="grid md:grid-cols-4 gap-4">

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-3 rounded"
        >

          <option>
            New
          </option>

          <option>
            Contacted
          </option>

          <option>
            Qualified
          </option>

          <option>
            Lost
          </option>

        </select>

        <select
          name="source"
          value={formData.source}
          onChange={handleChange}
          className="border p-3 rounded"
        >

          <option>
            Website
          </option>

          <option>
            Instagram
          </option>

          <option>
            Referral
          </option>

        </select>

      </div>

      <button
        className="bg-black text-white px-6 py-3 rounded mt-4"
      >
        Add Lead
      </button>

    </form>
  );
};

export default LeadForm;