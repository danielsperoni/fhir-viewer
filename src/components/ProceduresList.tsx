import { Table, Text } from '@mantine/core';
import type { Procedure } from '@medplum/fhirtypes';

interface Props {
  items: Procedure[];
}

export default function ProceduresList({ items }: Props) {
  if (items.length === 0) return <Text c="dimmed">No procedures recorded.</Text>;
  const sorted = [...items].sort((a, b) =>
    (b.performedDateTime ?? '').localeCompare(a.performedDateTime ?? '')
  );
  return (
    <Table withTableBorder highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Procedure</Table.Th>
          <Table.Th>Status</Table.Th>
          <Table.Th>Performed</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {sorted.map((p) => (
          <Table.Tr key={p.id}>
            <Table.Td>{p.code?.text ?? p.code?.coding?.[0]?.display ?? '—'}</Table.Td>
            <Table.Td>{p.status}</Table.Td>
            <Table.Td>{p.performedDateTime ?? p.performedString ?? '—'}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
