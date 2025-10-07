import TableComponent from "@/shared/TableComponent";
import { Eye, SquarePen } from "lucide-react";
import { Badge } from "../ui/badge";

const Attendancelogs = () => {
  const headers = [
    { key: "Employee", label: "Employee" },
    { key: "Department", label: "Department" },
    { key: "Date", label: "Date" },
    { key: "CheckIn", label: "Check In" },
    { key: "CheckOut", label: "Check Out" },
    { key: "Status", label: "Status" },
    { key: "Source", label: "Source" },
    { key: "Hours", label: "Hours" },
    { key: "Actions", label: "Actions" },
  ];
  const data = [
    {
      Employee: "Alice Owner",
      Department: "Executive",
      Date: "Oct 7, 2025",
      CheckIn: "--:--",
      CheckOut: "--:--",
      Status: "Absent",
      Source: "N/A",
      Hours: "0.0h",
      Actions: "",
    },
    {
      Employee: "Bob Smith",
      Department: "Marketing",
      Date: "Oct 7, 2025",
      CheckIn: "09:00",
      CheckOut: "17:00",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Carol Johnson",
      Department: "Finance",
      Date: "Oct 7, 2025",
      CheckIn: "08:45",
      CheckOut: "16:45",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "David Lee",
      Department: "Engineering",
      Date: "Oct 7, 2025",
      CheckIn: "--:--",
      CheckOut: "--:--",
      Status: "Absent",
      Source: "N/A",
      Hours: "0.0h",
      Actions: "",
    },
    {
      Employee: "Eva Green",
      Department: "Human Resources",
      Date: "Oct 7, 2025",
      CheckIn: "09:15",
      CheckOut: "17:15",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Frank Miller",
      Department: "Sales",
      Date: "Oct 7, 2025",
      CheckIn: "10:00",
      CheckOut: "18:00",
      Status: "Late",
      Source: "System",
      Hours: "7.5h",
      Actions: "",
    },
    {
      Employee: "Grace Hall",
      Department: "Customer Support",
      Date: "Oct 7, 2025",
      CheckIn: "09:00",
      CheckOut: "17:00",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Henry Young",
      Department: "Engineering",
      Date: "Oct 7, 2025",
      CheckIn: "--:--",
      CheckOut: "--:--",
      Status: "Absent",
      Source: "N/A",
      Hours: "0.0h",
      Actions: "",
    },
    {
      Employee: "Isabel King",
      Department: "Marketing",
      Date: "Oct 7, 2025",
      CheckIn: "08:30",
      CheckOut: "16:30",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Jack Turner",
      Department: "Finance",
      Date: "Oct 7, 2025",
      CheckIn: "09:00",
      CheckOut: "17:00",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Karen Scott",
      Department: "Human Resources",
      Date: "Oct 7, 2025",
      CheckIn: "09:10",
      CheckOut: "17:10",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Leo Walker",
      Department: "Sales",
      Date: "Oct 7, 2025",
      CheckIn: "09:05",
      CheckOut: "17:05",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Mia Perez",
      Department: "Customer Support",
      Date: "Oct 7, 2025",
      CheckIn: "09:00",
      CheckOut: "17:00",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Nathan Evans",
      Department: "Engineering",
      Date: "Oct 7, 2025",
      CheckIn: "08:50",
      CheckOut: "16:50",
      Status: "Present",
      Source: "System",
      Hours: "8.0h",
      Actions: "",
    },
    {
      Employee: "Olivia Brown",
      Department: "Marketing",
      Date: "Oct 7, 2025",
      CheckIn: "--:--",
      CheckOut: "--:--",
      Status: "Absent",
      Source: "N/A",
      Hours: "0.0h",
      Actions: "",
    },
  ];
// buttons 
  const handleView = (row) => {
    console.log("View clicked", row);
  };

  const handleEdit = (row) => {
    console.log("Edit clicked", row);
  };

  // badge componensts for status
  const StatusBadge = ({ Status }) => {
    const statusLowercase = Status?.toLowerCase();

    if (statusLowercase === "absent") {
      return <Badge className={"bg-red-100 text-red-700 hover:bg-gray-300"}>Absent</Badge>;
    } else if (statusLowercase === "present") {
      return <Badge className={"bg-green-100 text-green-700 hover:bg-gray-300"}>Present</Badge>;
    } 
  };

  const customRenderers = {
    Status: (row) => <StatusBadge Status={row.Status} />,
    Actions: (row) => (
      <div className="flex gap-2">
        <button onClick={() => handleView(row)}>
          <Eye className="scale-75" />
        </button>
        <button onClick={() => handleEdit(row)}>
          <SquarePen className="scale-75" />
        </button>
      </div>
    ),
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Users</h2>
      <TableComponent
        headers={headers}
        data={data}
        customRenderers={customRenderers}
      />
    </div>
  );
};

export default Attendancelogs;
