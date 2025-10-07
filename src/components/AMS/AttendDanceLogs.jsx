import TableResuableComponent from "@/shared/TableResuableComponent";


const headers = [
  { key: "employee", label: "Employee" },
  { key: "department", label: "Department" },
  { key: "date", label: "Date" },
  { key: "check_in", label: "Check In" },
  { key: "check_out", label: "Check Out" },
  { key: "status", label: "Status" },
  { key: "source", label: "Source" },
  { key: "hours", label: "Hours" },
  { key: "actions", label: "Actions" },
];
const data= [
  {
    "employee": "Alice Owner",
    "department": "Executive",
    "id": "ACME-001",
    "date": "Oct 7, 2025",
    "check_in": "--:--",
    "check_out": "--:--",
    "status": "Absent",
    "source": "N/A",
    "hours": "0.0h",
    "actions": [
      { "type": "view", "icon": "eye" },
      { "type": "edit", "icon": "edit" }
    ]
  },
  {
    "employee": "Basic Ali",
    "department": "Eng.",
    "id": "VS:1234",
    "date": "Oct 7, 2025",
    "check_in": "--:--",
    "check_out": "--:--",
    "status": "Absent",
    "source": "N/A",
    "hours": "0.0h",
    "actions": [
      { "type": "view", "icon": "eye" },
      { "type": "edit", "icon": "edit" }
    ]
  },
  {
    "employee": "Betty Admin",
    "department": "Operations",
    "id": "ACME-003",
    "date": "Oct 7, 2025",
    "check_in": "--:--",
    "check_out": "--:--",
    "status": "Absent",
    "source": "N/A",
    "hours": "0.0h",
    "actions": [
      { "type": "view", "icon": "eye" },
      { "type": "edit", "icon": "edit" }
    ]
  },
  {
    "employee": "Bob Admin",
    "department": "Administration",
    "id": "ACME-002",
    "date": "Oct 7, 2025",
    "check_in": "--:--",
    "check_out": "--:--",
    "status": "Absent",
    "source": "N/A",
    "hours": "0.0h",
    "actions": [
      { "type": "view", "icon": "eye" },
      { "type": "edit", "icon": "edit" }
    ]
  },
  {
    "employee": "Charlie Employee",
    "department": "Engineering",
    "id": "ACME-004",
    "date": "Oct 7, 2025",
    "check_in": "--:--",
    "check_out": "--:--",
    "status": "Absent",
    "source": "N/A",
    "hours": "0.0h",
    "actions": [
      { "type": "view", "icon": "eye" },
      { "type": "edit", "icon": "edit" }
    ]
  }
]

const AttendDanceLogs = () => {
  return   <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">attendance</h2>
      <TableResuableComponent headers={headers} data={data} ></TableResuableComponent>
    </div>
};

export default AttendDanceLogs;
