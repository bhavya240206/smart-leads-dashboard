import { useState } from "react";

import API from "../api/axios";

import type { Lead }
from "../types/lead";

interface Props {

  lead: Lead;

  fetchLeads: () => void;

  closeModal: () => void;
}

const EditLeadModal = ({
  lead,
  fetchLeads,
  closeModal
}: Props) => {

  const [formData, setFormData] =
    useState({

      name: lead.name,

      email: lead.email,

      status: lead.status,

      source: lead.source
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

      await API.put(
        `/leads/${lead._id}`,
        formData
      );

      fetchLeads();

      closeModal();

    } catch (error) {

      console.log(error);
    }
  };



  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white p-6 rounded-lg w-[400px]">

        <h2 className="text-2xl font-bold mb-4">
          Edit Lead
        </h2>



        <form
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4"
          />



          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4"
          />



          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4"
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
            className="w-full border p-3 rounded mb-4"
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



          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={closeModal}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>



            <button
              className="bg-black text-white px-4 py-2 rounded"
            >
              Update
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default EditLeadModal;