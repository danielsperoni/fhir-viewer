import { Paper, Group, Stack, Title, Text, Badge } from '@mantine/core';
import type { Patient } from '@medplum/fhirtypes';

function fullName(p: Patient): string {
  const name = p.name?.[0];
  if (!name) return 'Unknown';
  const given = name.given?.join(' ') ?? '';
  return [given, name.family].filter(Boolean).join(' ');
}

interface Props {
  patient: Patient;
}

export default function PatientHeader({ patient }: Props) {
  return (
    <Paper withBorder p="md" radius="md">
      <Group justify="space-between" align="flex-start">
        <Stack gap={4}>
          <Title order={2}>{fullName(patient)}</Title>
          <Group gap="xs">
            {patient.birthDate && (
              <Text size="sm" c="dimmed">DOB: {patient.birthDate}</Text>
            )}
            {patient.gender && (
              <Badge variant="light">{patient.gender}</Badge>
            )}
          </Group>
        </Stack>
        <Text size="xs" c="dimmed">ID: {patient.id}</Text>
      </Group>
    </Paper>
  );
}
