import { Table, Text } from '@mantine/core';
import type { Observation } from '@medplum/fhirtypes';

interface Props {
  items: Observation[];
}

function obsValue(o: Observation): string {
  if (o.valueQuantity) {
    const { value, unit } = o.valueQuantity;
    return `${value ?? ''} ${unit ?? ''}`.trim();
  }
  if (o.valueString) return o.valueString;
  if (o.valueCodeableConcept) {
    return o.valueCodeableConcept.text ?? o.valueCodeableConcept.coding?.[0]?.display ?? '—';
  }
  return '—';
}

export default function ObservationsList({ items }: Props) {
  if (items.length === 0) return <Text c="dimmed">No observations recorded.</Text>;
  const sorted = [...items].sort((a, b) =>
    (b.effectiveDateTime ?? '').localeCompare(a.effectiveDateTime ?? '')
  );
  return (
    <Table withTableBorder highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Observation</Table.Th>
          <Table.Th>Value</Table.Th>
          <Table.Th>Date</Table.Th>
          <Table.Th>Status</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {sorted.map((o) => (
          <Table.Tr key={o.id}>
            <Table.Td>{o.code?.text ?? o.code?.coding?.[0]?.display ?? '—'}</Table.Td>
            <Table.Td>{obsValue(o)}</Table.Td>
            <Table.Td>{o.effectiveDateTime ?? '—'}</Table.Td>
            <Table.Td>{o.status}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
