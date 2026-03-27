import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  TextInput,
  Button,
  Stack,
  Table,
  Text,
  Alert,
  Loader,
  Center,
} from '@mantine/core';
import type { Patient } from '@medplum/fhirtypes';
import { searchResources, bundleEntries } from '../fhir/client';

function patientDisplay(p: Patient): string {
  const name = p.name?.[0];
  const given = name?.given?.join(' ') ?? '';
  const family = name?.family ?? '';
  return `${given} ${family}`.trim() || (p.id ?? '');
}

export default function PatientSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const bundle = await searchResources('Patient', { name: query, _count: '20' });
      setResults(bundleEntries<Patient>(bundle));
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container size="md" py="xl">
      <Title mb="lg">FHIR Place</Title>
      <Stack>
        <TextInput
          label="Search patients"
          placeholder="Name or ID"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          onKeyDown={(e) => e.key === 'Enter' && void handleSearch()}
        />
        <Button onClick={() => void handleSearch()} loading={loading} w="fit-content">
          Search
        </Button>

        {error && <Alert color="red">{error}</Alert>}
        {loading && <Center><Loader /></Center>}

        {!loading && results.length > 0 && (
          <Table highlightOnHover withTableBorder>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Name</Table.Th>
                <Table.Th>DOB</Table.Th>
                <Table.Th>Gender</Table.Th>
                <Table.Th>ID</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {results.map((p) => (
                <Table.Tr
                  key={p.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/patient/${p.id}`)}
                >
                  <Table.Td>{patientDisplay(p)}</Table.Td>
                  <Table.Td>{p.birthDate ?? '—'}</Table.Td>
                  <Table.Td>{p.gender ?? '—'}</Table.Td>
                  <Table.Td>
                    <Text size="xs" c="dimmed">{p.id}</Text>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        )}

        {!loading && results.length === 0 && query && !error && (
          <Text c="dimmed">No patients found.</Text>
        )}
      </Stack>
    </Container>
  );
}
