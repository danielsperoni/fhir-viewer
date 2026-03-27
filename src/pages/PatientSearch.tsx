import { useState, useEffect } from 'react';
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
  Group,
  Pagination,
} from '@mantine/core';
import type { Patient } from '@medplum/fhirtypes';
import { searchResources, bundleEntries } from '../fhir/client';

const PAGE_SIZE = 20;

function patientDisplay(p: Patient): string {
  const name = p.name?.[0];
  const given = name?.given?.join(' ') ?? '';
  const family = name?.family ?? '';
  return `${given} ${family}`.trim() || (p.id ?? '');
}

export default function PatientSearch() {
  const [input, setInput] = useState('');
  const [committedQuery, setCommittedQuery] = useState('');
  const [page, setPage] = useState(1);
  const [results, setResults] = useState<Patient[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params: Record<string, string> = {
      _count: String(PAGE_SIZE),
      _offset: String((page - 1) * PAGE_SIZE),
      _sort: 'name',
    };
    if (committedQuery) params.name = committedQuery;

    searchResources('Patient', params)
      .then((b) => {
        setResults(bundleEntries<Patient>(b));
        setTotal(b.total ?? 0);
      })
      .catch((e: unknown) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [page, committedQuery]);

  function handleSearch() {
    setPage(1);
    setCommittedQuery(input.trim());
  }

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <Container size="md" py="xl">
      <Title mb="lg">FHIR Place</Title>
      <Stack>
        <TextInput
          label="Search patients"
          placeholder="Name or ID"
          value={input}
          onChange={(e) => setInput(e.currentTarget.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <Button onClick={handleSearch} loading={loading} w="fit-content">
          Search
        </Button>

        {error && <Alert color="red">{error}</Alert>}
        {loading && <Center><Loader /></Center>}

        {!loading && results.length > 0 && (
          <>
            <Group justify="space-between" align="baseline">
              <Text size="sm" c="dimmed">{total} patients</Text>
            </Group>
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
            {totalPages > 1 && (
              <Center>
                <Pagination value={page} onChange={setPage} total={totalPages} />
              </Center>
            )}
          </>
        )}

        {!loading && results.length === 0 && !error && (
          <Text c="dimmed">No patients found.</Text>
        )}
      </Stack>
    </Container>
  );
}
