import {
  useEffect,
  useState
} from "react";

import API from "../api/axios";

import LeadForm
from "../components/LeadForm";

import EditLeadModal
from "../components/EditLeadModal";

import type { Lead }
from "../types/lead";

import { useDebounce }
from "use-debounce";

import { CSVLink }
from "react-csv";

const DashboardPage = () => {

  // STATES
  const [leads, setLeads] =
    useState<Lead[]>([]);

  const [search, setSearch] =
    useState("");

  const [debouncedSearch] =
    useDebounce(search, 500);

  const [status, setStatus] =
    useState("");

  const [source, setSource] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [totalPages,
    setTotalPages] =
    useState(1);

  const [selectedLead,
    setSelectedLead] =
    useState<Lead | null>(null);

  const [loading,
    setLoading] =
    useState(false);

  const [deleteLoading,
    setDeleteLoading] =
    useState("");



  // USER INFO
  const userInfo =
    JSON.parse(
      localStorage.getItem(
        "userInfo"
      ) || "{}"
    );



  // CSV DATA
  const csvData =
    leads.map((lead) => ({

      Name: lead.name,

      Email: lead.email,

      Status: lead.status,

      Source: lead.source,

      CreatedAt:
        new Date(
          lead.createdAt
        ).toLocaleString()
    }));



  // FETCH LEADS
  const fetchLeads =
  async () => {

    try {

      setLoading(true);

      const { data } =
        await API.get(
          `/leads?page=${page}&search=${debouncedSearch}&status=${status}&source=${source}`
        );

      setLeads(data.leads);

      setTotalPages(
        data.totalPages
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };



  useEffect(() => {

    fetchLeads();

  }, [
    page,
    debouncedSearch,
    status,
    source
  ]);



  // DELETE LEAD
  const deleteLead =
  async (id: string) => {

    try {

      setDeleteLoading(id);

      await API.delete(
        `/leads/${id}`
      );

      fetchLeads();

    } catch (error) {

      console.log(error);

    } finally {

      setDeleteLoading("");
    }
  };



  // LOGOUT
  const logoutHandler = () => {

    localStorage.removeItem(
      "userInfo"
    );

    window.location.href = "/";
  };



  return (

    <div className="p-8 min-h-screen bg-gray-100">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Smart Leads Dashboard
          </h1>

          <p className="text-gray-500 mt-1">

            Role:
            {" "}

            <span className="font-semibold capitalize">
              {userInfo.role}
            </span>

          </p>

        </div>



        <div className="flex gap-4">

          {/* CSV EXPORT */}
          <CSVLink

            data={csvData}

            filename="leads.csv"

            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Export CSV
          </CSVLink>



          {/* LOGOUT */}
          <button
            onClick={logoutHandler}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>

        </div>

      </div>



      {/* ADD LEAD FORM */}
      <LeadForm
        fetchLeads={fetchLeads}
      />



      {/* FILTERS */}
      <div className="bg-white p-6 rounded shadow mb-6">

        <div className="grid md:grid-cols-3 gap-4">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search by name or email"
            className="border p-3 rounded"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />



          {/* STATUS FILTER */}
          <select
            className="border p-3 rounded"
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
          >

            <option value="">
              All Status
            </option>

            <option value="New">
              New
            </option>

            <option value="Contacted">
              Contacted
            </option>

            <option value="Qualified">
              Qualified
            </option>

            <option value="Lost">
              Lost
            </option>

          </select>



          {/* SOURCE FILTER */}
          <select
            className="border p-3 rounded"
            onChange={(e) =>
              setSource(
                e.target.value
              )
            }
          >

            <option value="">
              All Sources
            </option>

            <option value="Website">
              Website
            </option>

            <option value="Instagram">
              Instagram
            </option>

            <option value="Referral">
              Referral
            </option>

          </select>

        </div>

      </div>



      {/* TABLE */}
      <div className="bg-white rounded shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Source
              </th>

              <th className="p-4 text-left">
                Created At
              </th>

              <th className="p-4 text-left">
                Actions
              </th>

            </tr>

          </thead>



          <tbody>

            {
              loading ? (

                <tr>

                  <td
                    colSpan={6}
                    className="text-center p-8"
                  >
                    Loading Leads...
                  </td>

                </tr>

              ) : leads.length > 0 ? (

                leads.map((lead) => (

                  <tr
                    key={lead._id}
                    className="border-t"
                  >

                    <td className="p-4">
                      {lead.name}
                    </td>

                    <td className="p-4">
                      {lead.email}
                    </td>

                    <td className="p-4">
                      {lead.status}
                    </td>

                    <td className="p-4">
                      {lead.source}
                    </td>

                    <td className="p-4">

                      {
                        new Date(
                          lead.createdAt
                        ).toLocaleString()
                      }

                    </td>



                    {/* ACTIONS */}
                    <td className="p-4 flex gap-2">

                      {/* EDIT */}
                      <button
                        onClick={() =>
                          setSelectedLead(
                            lead
                          )
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>



                      {/* DELETE */}
                      {
                        userInfo.role === "admin" && (

                          <button

                            disabled={
                              deleteLoading === lead._id
                            }

                            onClick={() =>
                              deleteLead(
                                lead._id
                              )
                            }

                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded disabled:bg-gray-400"
                          >

                            {
                              deleteLoading === lead._id
                                ? "Deleting..."
                                : "Delete"
                            }

                          </button>
                        )
                      }

                    </td>

                  </tr>
                ))

              ) : (

                <tr>

                  <td
                    colSpan={6}
                    className="text-center p-8 text-gray-500"
                  >
                    No Leads Found 🚫
                  </td>

                </tr>
              )
            }

          </tbody>

        </table>

      </div>



      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-4 mt-6">

        <button
          disabled={page === 1}
          onClick={() =>
            setPage(page - 1)
          }
          className="bg-black text-white px-4 py-2 rounded disabled:bg-gray-400"
        >
          Prev
        </button>

        <p className="font-semibold">
          Page {page} of {totalPages}
        </p>

        <button
          disabled={
            page === totalPages
          }
          onClick={() =>
            setPage(page + 1)
          }
          className="bg-black text-white px-4 py-2 rounded disabled:bg-gray-400"
        >
          Next
        </button>

      </div>



      {/* EDIT MODAL */}
      {
        selectedLead && (

          <EditLeadModal

            lead={selectedLead}

            fetchLeads={fetchLeads}

            closeModal={() =>
              setSelectedLead(null)
            }

          />
        )
      }

    </div>
  );
};

export default DashboardPage;