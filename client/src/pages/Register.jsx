import Navbar from "../components/Navbar";

export default function Register() {
  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center h-screen">
        <div className="bg-white p-8 shadow rounded w-96">
          <h2 className="text-2xl font-bold mb-6">Register</h2>

          <input
            type="text"
            placeholder="Name"
            className="w-full border p-2 mb-4 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 mb-4 rounded"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 mb-4 rounded"
          />

          <button className="w-full bg-green-600 text-white py-2 rounded">
            Register
          </button>
        </div>
      </div>
    </>
  );
}