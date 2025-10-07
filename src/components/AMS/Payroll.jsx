import TableComponent from "@/shared/TableComponent";
import { Eye, SquarePen, Trash } from "lucide-react";
import { Badge } from "../ui/badge";

const Payroll = () => {
  // Header
  const headers = [
    { key: "Employee", label: "Employee" },
    { key: "Grosssalary", label: "Gross Salary" },
    { key: "TotalDeduction", label: "Total Deduction" },
    { key: "netSalary", label: "Net Salary" },
    { key: "status", label: "Status" },
    { key: "action", label: "Actions" },
  ];

  // data
  const data = [
    {
      Employee: "Dalton",
      Grosssalary: "123123",
      TotalDeduction: "1233",
      netSalary: "1123",
      status: "Paid",
      action: "",
    },
    {
      Employee: "Cena",
      Grosssalary: "123123",
      TotalDeduction: "123",
      netSalary: "123",
      status: "Paid",
      action: "",
    },
    {
      Employee: "Taniba",
      Grosssalary: "6,500",
      TotalDeduction: "30",
      netSalary: "6,470",
      status: "unPaid",
      action: "",
    },
    {
      Employee: "Smith",
      Grosssalary: "4,500",
      TotalDeduction: "30",
      netSalary: "6,470",
      status: "",
      action: "",
    },
    {
      Employee: "james",
      Grosssalary: "12133123",
      TotalDeduction: "123",
      netSalary: "123",
      status: "Paid",
      action: "",
    },
    {
      Employee: "johnson",
      Grosssalary: "123123",
      TotalDeduction: "123",
      netSalary: "123",
      status: "Paid",
      action: "",
    },
    {
      Employee: "henry",
      Grosssalary: "123123",
      TotalDeduction: "123",
      netSalary: "123",
      status: "Paid",
      action: "",
    },
  ];

  // badge componets for status
  const StatusBadge = ({ status }) => {
    const statusLowercase = status?.toLowerCase();

    if (statusLowercase === "paid") {
      console.log(statusLowercase);
      return <Badge className={"bg-green-100 text-green-700"}>Paid</Badge>;
    } else if (statusLowercase === "unpaid") {
      console.log(statusLowercase);
      return <Badge className={"bg-blue-100 text-blue-700"}>Unpaid</Badge>;
    } else {
      return <Badge className={"bg-white text-black "}>__</Badge>;
    }
  };

  // handle button for view
  const handleView = (row) => {
    console.log("View clicked", row);
  };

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

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Payroll</h2>
      <TableComponent
        headers={headers}
        data={data}
        customRenderers={customRenderers}
      />
    </div>
  );
};

export default Payroll;
