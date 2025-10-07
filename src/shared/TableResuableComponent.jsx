import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const TableResuableComponent = ({ headers = [], data = [] }) => {
  console.log(headers, data);
  return (
    <Table>
      <TableHeader>
        <TableRow className="bg-gray-50">
          {headers.map((header) => (
            <TableHead key={header.key} className="font-semibold text-gray-700">
              {header.label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, index) => (
          <TableRow key={index}>
            {headers.map((header) => (
              <TableCell key={header.key}>{row[header.key]}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

export default TableResuableComponent;
