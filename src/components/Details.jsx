import nicLogo from "../Images/Logo.png";

const Details = () => {
  return (
    <div className="flex justify-center font-bold">
      {/* A4 Sheet */}
      <form className="w-full h-auto bg-white p-3 text-[13px]">
        {/* ---------------- Section A ---------------- */}
        <h1 className="font-bold mb-2">
          (A) Lease Details & Mineral QTY to be Transported:
        </h1>

        <div className="border border-gray-500 mt-3">
          {/* Row 1 */}
          <div className="grid grid-cols-2 border-gray-500 h-[30px] border-b">
            <div className=" border-r border-gray-500 ">
              <label className=" font-bold ml-1">eTP No:</label>
              <input className="font-bold ml-2 outline-none" />
            </div>

            <div className="">
              <label className="font-bold ml-1">Date & Time of Transportation:</label>
              <input className="font-bold ml-2 outline-none" />
            </div>
          </div>

          {/* Row 2 */}

          <div className="grid grid-cols-[5fr_1fr] border-b border-gray-500 text-[12.5px] leading-[1.3] h-[30px]">
            {/* Left Side */}
            <div className="flex items-center h-[28px]">
              <label className="ml-1">ML ID:</label>
              <input className="font-bold w-10 outline-none" />
              <span className="mx-1">,</span>

              <label className="ml-1">District:</label>
              <input className="font-bold w-16 outline-none" />
              <span className="mx-1">,</span>

              <label className="ml-1">Tehsil:</label>
              <input className="font-bold w-20 outline-none" />
              <span className="mx-1">,</span>

              <label className="ml-1">Village:</label>
              <input className="font-bold w-28 outline-none" />
            </div>

            {/* Right Side */}
            <div className="flex items-center justify-between px-2 border-l border-gray-500 h-[28px]">
              <label>Area:</label>
              <div className="flex items-center">
                <input className="font-bold w-16 outline-none text-right" />
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className=" border-b">
            <label className="ml-1">Lessee:</label>
            <input className="font-bold ml-2 w-full" />
          </div>

          {/* Row 4 */}
          <div className=" border-b">
            <label className=" ml-1">Sub Lessee:</label>
            <input className="ml-2 w-full" />
          </div>

          {/* Row 5 */}
          <div className="grid grid-cols-3 border-b">
            <div className=" border-r border-gray-500">
              <label className=" ml-1">Mineral:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className=" border-r border-gray-500">
              <label className=" ml-1">Sub Mineral:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className="">
              <label className=" ml-1">Grade:</label>
              <input className="ml-2" />
            </div>
          </div>

          {/* Row 6 */}
          <div className=" border-b">
            <label className=" ml-1">Mineral QTY:</label>
            <input className="font-bold ml-2" />
          </div>

          {/* Row 7 */}
          <div className="grid grid-cols-2 border-b">
            <div className=" border-r border-gray-500">
              <label className=" ml-1">Purpose:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className="">
              <label className=" ml-1">Buyer’s Details:</label>
              <input className="font-bold ml-2 w-72" />
            </div>
          </div>

          {/* Row 8 */}
          <div className="grid grid-cols-3 border-b">
            <div className=" border-r border-gray-500">
              <label className=" ml-1">Loading From:</label>
              <input className="font-bold ml-2 w-full" />
            </div>

            <div className=" border-r border-gray-500">
              <label className=" ml-1">Destination To:</label>
              <input className="font-bold ml-2 w-full" />
            </div>

            <div className="">
              <label className=" ml-1">Route Details/Via:</label>
              <input className="font-bold ml-2 w-full" />
            </div>
          </div>

          {/* Row 9 */}
          <div className="grid grid-cols-2 border-b">
            <div className=" border-r border-gray-500 ">
              <label className=" ml-1">Distance(Approx):</label>
              <input className="font-bold ml-2" />
            </div>

            <div className="">
              <label className=" ml-1">Traveling Duration(Approx):</label>
              <input className="font-bold ml-2" />
            </div>
          </div>

          {/* Row 10 */}
          <div className="grid grid-cols-2">
            <div className=" border-r border-gray-500 ">
              <label className=" ml-1">eTP Generated on:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className="">
              <label className=" ml-1">eTP Valid Upto:</label>
              <input className="font-bold ml-2" />
            </div>
          </div>
        </div>

        {/* ---------------- Section B ---------------- */}
        <h1 className="font-bold mt-4 mb-1">
          (B) Details of Registered Vehicle:
        </h1>

        <div className="border mt-6">
          <div className="grid grid-cols-3 border-b ">
            <div className=" border-r border-gray-500 ">
              <label className=" ml-1">Vehicle No:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className=" border-r border-gray-500 ">
              <label className=" ml-1">Carrier Type:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className="">
              <label className=" ml-1">Load Capacity(in Tonne):</label>
              <input className="font-bold ml-2" />
            </div>
          </div>

          <div className="grid grid-cols-2 border-b ">
            <div className=" border-r border-gray-500 ">
              <label className=" ml-1">Registered with RTO:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className="">
              <label className=" ml-1">State:</label>
              <input className="font-bold ml-2" />
            </div>
          </div>

          <div className=" border-b ">
            <label className=" ml-1">Owner Name & Address:</label>
            <input className="font-bold ml-2 w-full" />
          </div>

          <div className="grid grid-cols-3">
            <div className=" border-r border-gray-500 ">
              <label className=" ml-1">Registered with MRD District:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className=" border-r border-gray-500 ">
              <label className=" ml-1">MRD Registration ID No:</label>
              <input className="font-bold ml-2" />
            </div>

            <div className="">
              <label className=" ml-1">Date:</label>
              <input className="font-bold ml-2" />
            </div>
          </div>
        </div>

        {/* ---------------- Points Section ---------------- */}
        <div className="mt-3 p-2 text-[12.5px] leading-[1.35]">
          <h2 className="font-bold mb-2">Points to be Noted:</h2>

          <p>
            ● The authenticity of an eTP may be checked/verified from the website
            of the department (www.ekhanij.mp.gov.in) using its unique eTP NO.
          </p>

          <p className="mt-2">
           ● The required Mineral quantity is booked in advance by paying Royalty
            & Other charges. Out of this quantity specified mineral is
            transported against eTP.
          </p>

          <p className="mt-2">
           ● In reference to the gazette notification issued by the Mineral
            Resource Department (MRD), GoMP for Prevention of Illegal Mining,
            Illegal Transportation & Storage Rules 2006 dated 6th April 2012.
          </p>

          <p className="mt-2">
            ● The procedure of Vehicle Registration is simple & Vehicle
            Registration may be obtained ONLINE from the official website.
          </p>

          <p className="mt-2">
            ● Overloading a Vehicle is against the transportation rules.
          </p>

          <div className="flex justify-end mt-2">
            <img src={nicLogo} alt="NIC" className="w-[200px]" />
          </div>
        </div>
      </form>
    </div>
  );
};

export default Details;
