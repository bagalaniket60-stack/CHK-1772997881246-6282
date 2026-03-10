import { FaHome, FaUser, FaBell, FaCog } from "react-icons/fa";

function App() {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-blue-600 text-white p-5">
        <h2 className="text-xl font-bold mb-8">Smart Urban Portal</h2>

        <ul className="space-y-4">
          <li className="flex items-center gap-3 cursor-pointer hover:text-gray-200">
            <FaHome /> Dashboard
          </li>

          <li className="cursor-pointer hover:text-gray-200">
            My Requests
          </li>

          <li className="cursor-pointer hover:text-gray-200">
            Payments
          </li>

          <li className="cursor-pointer hover:text-gray-200">
            Profile
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">

        {/* Header */}
        <div className="flex justify-end gap-6 mb-6 text-gray-600">
          <FaBell size={20}/>
          <FaUser size={20}/>
          <FaCog size={20}/>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">

          <div className="bg-blue-400 text-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-bold">Water Supply</h3>
            <button className="mt-4 bg-white text-blue-600 px-4 py-1 rounded">
              Report Issue
            </button>
          </div>

          <div className="bg-orange-400 text-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-bold">Electricity</h3>
            <button className="mt-4 bg-white text-orange-600 px-4 py-1 rounded">
              Lodge Complaint
            </button>
          </div>

          <div className="bg-green-500 text-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-bold">Sanitation</h3>
            <button className="mt-4 bg-white text-green-600 px-4 py-1 rounded">
              Request Service
            </button>
          </div>

          <div className="bg-red-400 text-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-bold">Property Tax</h3>
            <button className="mt-4 bg-white text-red-600 px-4 py-1 rounded">
              Pay Tax
            </button>
          </div>

        </div>

        {/* Table + Right Section */}
        <div className="grid grid-cols-3 gap-6">

          {/* Requests Table */}
          <div className="col-span-2 bg-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-bold mb-4">My Requests</h2>

            <table className="w-full">

              <thead>
                <tr className="text-left border-b">
                  <th>Request ID</th>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody className="space-y-2">

                <tr className="border-b">
                  <td>WS1023</td>
                  <td>Water Supply</td>
                  <td className="text-green-600">Pending</td>
                  <td>20/04/2024</td>
                </tr>

                <tr className="border-b">
                  <td>EL4567</td>
                  <td>Electricity</td>
                  <td className="text-yellow-500">Resolved</td>
                  <td>18/04/2024</td>
                </tr>

                <tr className="border-b">
                  <td>SN3012</td>
                  <td>Sanitation</td>
                  <td className="text-blue-500">In Progress</td>
                  <td>17/04/2024</td>
                </tr>

                <tr>
                  <td>PT8901</td>
                  <td>Property Tax</td>
                  <td className="text-green-600">Completed</td>
                  <td>15/04/2024</td>
                </tr>

              </tbody>

            </table>

          </div>

          {/* Right Side Panel */}
          <div className="space-y-6">

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-xl shadow">

              <h2 className="font-bold mb-4">Quick Actions</h2>

              <button className="w-full bg-blue-600 text-white py-2 rounded mb-3">
                New Complaint
              </button>

              <button className="w-full bg-green-500 text-white py-2 rounded mb-3">
                Pay Property Tax
              </button>

              <button className="w-full bg-gray-500 text-white py-2 rounded">
                Service Status
              </button>

            </div>

            {/* Complaint Tracking */}
            <div className="bg-white p-6 rounded-xl shadow">

              <h2 className="font-bold mb-4">Track Complaint</h2>

              <ul className="space-y-2 text-sm">
                <li>✔ Submitted</li>
                <li>✔ Assigned to Officer</li>
                <li>⏳ In Progress</li>
                <li>○ Resolved</li>
              </ul>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;