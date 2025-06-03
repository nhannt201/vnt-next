import DatacomFlightPlugin from "./DatacomFlightPlugin";

function ListFlightTemplate() {
  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pt-10 pb-6">
       <div
                    id="dtc-plugin"
                    data-flight-url="/danh-sach-chuyen-bay"
                    data-key="DTC10978"
                />
                
                <DatacomFlightPlugin/>
    </div>
  );
}

export default ListFlightTemplate;