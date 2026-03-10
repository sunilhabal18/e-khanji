import headerImage from "../Images/header.png";
import { QRCodeCanvas } from "qrcode.react";

const Header = () => {
  return (
    <div className="p-3 font-bold">

      {/* Header Image */}
      <img
        src={headerImage}
        alt="header"
        className="w-full h-auto"
      />

      <div className="relative mt-4">

        <h1 className="text-[16px] font-bold text-center">
          Electronic Transit Pass(eTP)
        </h1>



        {/* QR */}
        <div className="absolute right-2 top-2">
          <QRCodeCanvas value="qrcode" size={70} />
        </div>

      </div>

      <div className="mt-4 text-[13px] pr-[90px] ml-4 leading-5">

        <p>
         1. This eTP is valid, for Transportation of declared Mineral QTY on the date & time issued for.

        </p>

        <p>
         2. The Vehicle registered with MRD for Mineral Transportation & for which this eTP is generated, may only be used for the transportation of the specified Mineral QTY.

        </p>

        <p className=" mt-2">
          3. It is mandatory to carry the eTP with the Vehicle during
          transportation of mineral.
        </p>

      </div>

    </div>
  );
};

export default Header;