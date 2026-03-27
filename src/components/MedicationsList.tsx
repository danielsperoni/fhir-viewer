import { Table, Text, Badge } from '@mantine/core';
import type { MedicationRequest } from '@medplum/fhirtypes';

interface Props {
  items: MedicationRequest[];
}

function medName(m: MedicationRequest): string {
  if (m.medicationCodeableConcept) {
    return (
      m.medicationCodeableConcept.text ??
      m.medicationCodeableConcept.coding?.[0]?.display ??
      '—'
    );
  }
  if (m.medicationReference) {
    return m.medicationReference.display ?? m.medicationReference.reference ?? '—';
  }
  return '—';
}

export default function MedicationsList({ items }: Props) {
  if (items.length === 0) return <Text c="dimmed">No medications recorded.</Text>;
  return (
    <Table withTableBorder highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Medication</Table.Th>
          <Table.Th>Status</Table.Th>
          <Table.Th>Authored</Table.Th>
          <Table.Th>Dosage</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {items.map((m) => (
          <Table.Tr key={m.id}>
            <Table.Td>{medName(m)}</Table.Td>
            <Table.Td><Badge variant="light">{m.status}</Badge></Table.Td>
            <Table.Td>{m.authoredOn ?? '—'}</Table.Td>
            <Table.Td>{m.dosageInstruction?.[0]?.text ?? '—'}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
