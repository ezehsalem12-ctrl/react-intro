export default function Navbar() {
  return (
    <section className="flex flex-row px-6 w-full justify-between flex-wrap gap-4">
      <div className="flex flex-row gap-8 ">
        <h1 className="text-green-700">LOGO</h1>
        <ul className="gap-4 flex flex-row  text-green-700">
          <li>Solutions</li>
          <li>Customers</li>
          <li>Pricing</li>
        </ul>
      </div>

      <div className="space-x-5">
        <button className="bg-amber-100 text-green-700 py-1 px-2 hover:bg-amber-200 rounded-lg">
          log in
        </button>
        <button className="bg-emerald-700 text-white py-1 px-2 hover:bg-emerald-600 rounded-lg">
          sign out
        </button>
      </div>
    </section>
  );
}
