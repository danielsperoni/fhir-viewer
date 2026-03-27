import { Table, Text } from '@mantine/core';
import type { Condition } from '@medplum/fhirtypes';

interface Props {
  items: Condition[];
}

function conditionDisplay(c: Condition): string {
  return c.code?.text ?? c.code?.coding?.[0]?.display ?? '—';
}

function clinicalStatus(c: Condition): string {
  return c.clinicalStatus?.coding?.[0]?.code ?? '—';
}

export default function ConditionsList({ items }: Props) {
  if (items.length === 0) return <Text c="dimmed">No conditions recorded.</Text>;
  return (
    <Table withTableBorder highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Condition</Table.Th>
          <Table.Th>Status</Table.Th>
          <Table.Th>Onset</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {items.map((c) => (
          <Table.Tr key={c.id}>
            <Table.Td>{conditionDisplay(c)}</Table.Td>
            <Table.Td>{clinicalStatus(c)}</Table.Td>
            <Table.Td>{c.onsetDateTime ?? c.onsetString ?? '—'}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
