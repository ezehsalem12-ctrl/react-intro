import Counter from "./components/counter";
import Navbar from "./components/navbar";
import Header from "./Header";

export default function app() {
  return (
    <section className="bg-gray-400 overflow-hidden p-10 pb-0.5">
      <div className="w-full flex flex-col  bg-gray-300 min-h-[625px] p-2 pt-4">
        <Navbar />
        <div className="bg-gray-200 m-30 ">
          <Header />
        </div>
        {/* <h1 className="text-red-800"> hello world</h1> */}
        <Counter />
      </div>
    </section>
  );
}
