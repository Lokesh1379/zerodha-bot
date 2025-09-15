import ExpiryDateTabs from "../../layouts/expiryDates/components/ExpiryTabs";
import Sidebar from "../../layouts/sidebar/Sidebar";

const TradingOptions = () => {
  return (
    <>
      <div className="w-screen h-screen overflow-auto flex place-items-center border bg-gray-900">
        <div className="w-fit min-w-64 h-screen border border-red-500">
          <Sidebar />{" "}
        </div>
        <div className="w-auto h-full  p-4">
          <ExpiryDateTabs />
        </div>
      </div>
    </>
  );
};

export default TradingOptions;
