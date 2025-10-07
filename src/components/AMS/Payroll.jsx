
import TableComponent from "@/shared/TableComponent";
import { Eye } from "lucide-react";
import { Badge } from "../ui/badge";
import { useQuery } from "@tanstack/react-query";

// Status badge component
const StatusBadge = ({ status }) => {
  const statusLowercase = status?.toLowerCase();

  if (statusLowercase === "paid") {
    return (
      <Badge className={"bg-green-100 text-green-700 hover:bg-gray-300"}>
        Paid
      </Badge>
    );
  } else if (statusLowercase === "unpaid") {
    return (
      <Badge className={"bg-blue-100 text-blue-700 hover:bg-gray-300"}>
        Unpaid
      </Badge>
    );
  } else {
    return <Badge className={"bg-white text-black"}>__</Badge>;
  }
};

// Fetching from local API
const fetchPayroll = async () => {
  const response = await fetch("/payroll.json");
  if (!response.ok) {
    throw new Error("Error to fetch payroll data");
  }
  return response.json();
};

const Payroll = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["payroll"],
    queryFn: fetchPayroll,
  });

  // headers
  const headers = [
    { key: "Employee", label: "Employee" },
    { key: "Grosssalary", label: "Gross Salary" },
    { key: "TotalDeduction", label: "Total Deduction" },
    { key: "netSalary", label: "Net Salary" },
    { key: "status", label: "Status" },
    { key: "action", label: "Actions" },
  ];

  
  const handleView = (row) => {
    console.log("View clicked", row);
  };

  // Custom renderers for specific columns
  const customRenderers = {
    status: (row) => <StatusBadge status={row.status} />,
    action: (row) => (
      <div className="flex gap-2">
        <button onClick={() => handleView(row)}>
          <Eye className="scale-75" />
        </button>
      </div>
    ),
  };

  if (error)
    return (
      <p className="p-6 text-red-500">
        Error loading data: {error.message || "Unknown error"}
      </p>
    );

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Payroll</h2>
      <TableComponent
        headers={headers}
        data={data || []}
        customRenderers={customRenderers}
        isLoading={isLoading} // Pass loading state here
      />
    </div>
  );
};

export default Payroll;
