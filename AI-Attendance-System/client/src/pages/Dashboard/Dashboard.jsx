import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1">

        {/* Navbar */}
        <Navbar />

        {/* Dashboard Content */}
        <main className="p-8">

          <h1 className="text-3xl font-bold text-gray-800">
            Overview
          </h1>

          <p className="text-gray-500 mt-2">
            Here's what's happening with your attendance system today.
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

            {/* Students */}
            <div className="bg-white p-6 rounded-xl shadow-sm">

              <div className="flex justify-between">

                <div>
                  <p className="text-gray-500">
                    Total Students
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    0
                  </h2>
                </div>

                <div className="text-3xl">
                  👨‍🎓
                </div>

              </div>

            </div>

            {/* Present */}
            <div className="bg-white p-6 rounded-xl shadow-sm">

              <div className="flex justify-between">

                <div>
                  <p className="text-gray-500">
                    Present Today
                  </p>

                  <h2 className="text-3xl font-bold text-green-600 mt-2">
                    0
                  </h2>
                </div>

                <div className="text-3xl">
                  ✅
                </div>

              </div>

            </div>

            {/* Absent */}
            <div className="bg-white p-6 rounded-xl shadow-sm">

              <div className="flex justify-between">

                <div>
                  <p className="text-gray-500">
                    Absent Today
                  </p>

                  <h2 className="text-3xl font-bold text-red-600 mt-2">
                    0
                  </h2>
                </div>

                <div className="text-3xl">
                  ❌
                </div>

              </div>

            </div>

            {/* Attendance */}
            <div className="bg-white p-6 rounded-xl shadow-sm">

              <div className="flex justify-between">

                <div>
                  <p className="text-gray-500">
                    Attendance Rate
                  </p>

                  <h2 className="text-3xl font-bold text-purple-600 mt-2">
                    0%
                  </h2>
                </div>

                <div className="text-3xl">
                  📈
                </div>

              </div>

            </div>

          </div>

          {/* Recent Attendance */}
          <div className="bg-white rounded-xl shadow-sm mt-8 p-6">

            <h2 className="text-xl font-bold text-gray-800">
              Recent Attendance
            </h2>

            <div className="mt-6 text-center py-10 text-gray-500">

              <p className="text-4xl">
                📋
              </p>

              <p className="mt-3">
                No attendance records yet.
              </p>

              <p className="text-sm mt-1">
                Attendance records will appear here once students are marked present.
              </p>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;