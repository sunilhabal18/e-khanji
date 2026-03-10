import Header from "./components/Header";
import Details from "./components/Details";

function App() {
  return (
   <div className="flex justify-center bg-gray-300 py-1 print:bg-white print:p-0">
  <div  className="
      w-[210mm]
      max-h-[297mm]
      overflow-hidden
      bg-white
      shadow-lg
      p-4
      text-[13px]
      leading-5
      print:shadow-none
      print:scale-[0.93]
      print:origin-top
    ">
    <Header />
    <Details />
  </div>
</div>
  );
}

export default App;