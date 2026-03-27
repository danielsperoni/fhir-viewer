import { Table, Text, Badge } from '@mantine/core';
import type { AllergyIntolerance } from '@medplum/fhirtypes';

interface Props {
  items: AllergyIntolerance[];
}

const severityColor: Record<string, string> = {
  mild: 'yellow',
  moderate: 'orange',
  severe: 'red',
};

export default function AllergyList({ items }: Props) {
  if (items.length === 0) return <Text c="dimmed">No allergies recorded.</Text>;
  return (
    <Table withTableBorder highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Allergen</Table.Th>
          <Table.Th>Category</Table.Th>
          <Table.Th>Criticality</Table.Th>
          <Table.Th>Reaction</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {items.map((a) => {
          const severity = a.reaction?.[0]?.severity;
          return (
            <Table.Tr key={a.id}>
              <Table.Td>{a.code?.text ?? a.code?.coding?.[0]?.display ?? '—'}</Table.Td>
              <Table.Td>{a.category?.join(', ') ?? '—'}</Table.Td>
              <Table.Td>{a.criticality ?? '—'}</Table.Td>
              <Table.Td>
                {severity ? (
                  <Badge color={severityColor[severity] ?? 'gray'}>{severity}</Badge>
                ) : '—'}
              </Table.Td>
            </Table.Tr>
          );
        })}
      </Table.Tbody>
    </Table>
  );
}
