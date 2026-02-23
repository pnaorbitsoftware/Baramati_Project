import Navbar from "../components/Navbar";

export default function Cart() {
  return (
    <>
      <Navbar />
      <div className="p-10">
        <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
        <p>No items added yet.</p>
      </div>
    </>
  );
}