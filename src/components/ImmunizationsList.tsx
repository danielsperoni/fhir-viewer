import { Table, Text } from '@mantine/core';
import type { Immunization } from '@medplum/fhirtypes';

interface Props {
  items: Immunization[];
}

export default function ImmunizationsList({ items }: Props) {
  if (items.length === 0) return <Text c="dimmed">No immunizations recorded.</Text>;
  return (
    <Table withTableBorder highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Vaccine</Table.Th>
          <Table.Th>Date</Table.Th>
          <Table.Th>Status</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {items.map((imm) => (
          <Table.Tr key={imm.id}>
            <Table.Td>
              {imm.vaccineCode?.text ?? imm.vaccineCode?.coding?.[0]?.display ?? '—'}
            </Table.Td>
            <Table.Td>{imm.occurrenceDateTime ?? '—'}</Table.Td>
            <Table.Td>{imm.status}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
