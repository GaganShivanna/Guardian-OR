import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const CaseRow = ({ caseData }) => {
  const [open, setOpen] = useState(false);
  const compliant = parseFloat(caseData.complianceRate) >= 85;

  return (
    <div className="border-2 border-gray-200 rounded-xl mb-3 bg-white">
      <div
        className="flex items-center p-4 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        {open ? <ChevronDown /> : <ChevronRight />}
        <div className="grid grid-cols-6 gap-6 ml-4 flex-1">
          <div>
            <p className="font-bold">{caseData.room}</p>
            <p className="text-xs text-gray-500">
              {caseData.date.toDateString()}
            </p>
          </div>
          <div className="col-span-2 font-semibold">
            {caseData.procedure}
          </div>
          <div className="text-center">{caseData.totalEntries}</div>
          <div
            className={`text-center font-bold ${
              compliant ? "text-green-600" : "text-red-600"
            }`}
          >
            {caseData.complianceRate}%
          </div>
          <div className="text-right text-sm font-semibold">
            {caseData.status}
          </div>
        </div>
      </div>

      {open && (
        <div className="p-4 border-t bg-gray-50 grid grid-cols-4 gap-4">
          <div>Compliant: {caseData.compliantEntries}</div>
          <div>Non-Compliant: {caseData.nonCompliantEntries}</div>
          <div>Duration: {caseData.duration} min</div>
          <div>Risk: {compliant ? "Low" : "Medium"}</div>
        </div>
      )}
    </div>
  );
};

export default CaseRow;
