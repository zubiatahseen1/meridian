import { useState } from "react";
import {
  Input,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableColumn,
  TableRow,
} from "@heroui/react";
import { Search } from "lucide-react";
import { clients } from "../../data/clients";
import StatusChip from "../../components/StatusChip";

export default function ClentsPage() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLocaleLowerCase();
  const filteredClients = clients.filter((client) =>
    [client.name, client.industry, client.accountLead].some((value) =>
      value.toLowerCase().includes(search),
    ),
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Clients</h1>
        <p className="mt-1 text-default-500">
          Every client Fernhill Creative works with
        </p>
      </div>
      <Input
        placeholder="Search by name, industry or account lead"
        startContent={<Search size={16} className="text-default-400" />}
        className="max-w-sm align-middle"
        value={query}
        onValueChange={setQuery}
        isClearable
        onClear={() => setQuery("")}
      ></Input>

      <Table aria-label="Clients">
        <TableHeader>
          <TableColumn>CLIENT</TableColumn>
          <TableColumn>INDUSTRY</TableColumn>
          <TableColumn>ACCOUNT LEAD</TableColumn>
          <TableColumn>ACTIVE PROJECTS</TableColumn>
          <TableColumn>CLIENT SINCE</TableColumn>
          <TableColumn>STATUS</TableColumn>
        </TableHeader>
        <TableBody
          items={filteredClients}
          emptyContent="No clients atch your search"
        >
          {(client) => (
            <TableRow key={client.id}>
              <TableCell className="font-medium">{client.name}</TableCell>
              <TableCell>{client.industry}</TableCell>
              <TableCell>{client.accountLead}</TableCell>
              <TableCell>{client.activeProjects}</TableCell>
              <TableCell>{client.clientSince}</TableCell>
              <TableCell>
                <StatusChip status={client.status} />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
