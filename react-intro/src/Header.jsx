export default function Header() {
  // return <div className="header">hello People of God</div>;
  return (
    <section className="">
      <div className="mt-1 p-20 flex flex-col">
        <img src="" alt="" />
        <div className="paragraph text-green-800 text-center font-bold text-5xl">
          One tool to manage
        </div>

        <div className="paragraph text-green-800 text-center font-bold text-5xl">
          contracts and your team
        </div>

        <div className="second paragraph text-green-600 text-center text-m mt-4">
          Clause helps legal teams work faster, smarter and more efficiently,
          delivering the visibility and data-driven insights to multigate risk
          and ensure compliance.
        </div>

        <div className="space-x-5 text-center mt-5">
          <button className="bg-emerald-700 text-white py-1 px-2 hover:bg-emerald-600 rounded-lg">
            Start for Free
          </button>
          <button className="bg-amber-100 text-green-700 py-1 px-2 hover:bg-amber-200 rounded-lg">
            Get a Demo
          </button>
        </div>
      </div>
    </section>
  );
}
