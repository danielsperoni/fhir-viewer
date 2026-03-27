import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Stack,
  Tabs,
  Loader,
  Center,
  Alert,
  Button,
} from '@mantine/core';
import type {
  Patient,
  Condition,
  Immunization,
  AllergyIntolerance,
  MedicationRequest,
  Observation,
  Procedure,
} from '@medplum/fhirtypes';
import { getResource, searchResources, bundleEntries } from '../fhir/client';
import PatientHeader from '../components/PatientHeader';
import ConditionsList from '../components/ConditionsList';
import ImmunizationsList from '../components/ImmunizationsList';
import AllergyList from '../components/AllergyList';
import MedicationsList from '../components/MedicationsList';
import ObservationsList from '../components/ObservationsList';
import ProceduresList from '../components/ProceduresList';

interface PatientData {
  patient: Patient;
  conditions: Condition[];
  immunizations: Immunization[];
  allergies: AllergyIntolerance[];
  medications: MedicationRequest[];
  observations: Observation[];
  procedures: Procedure[];
}

export default function PatientRecord() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    const ref = { subject: `Patient/${id}`, _count: '100' };
    const immRef = { patient: `Patient/${id}`, _count: '100' };

    (async () => {
      const patient       = await getResource<Patient>('Patient', id);
      const conditions    = bundleEntries<Condition>(await searchResources('Condition', ref));
      const immunizations = bundleEntries<Immunization>(await searchResources('Immunization', immRef));
      const allergies     = bundleEntries<AllergyIntolerance>(await searchResources('AllergyIntolerance', ref));
      const medications   = bundleEntries<MedicationRequest>(await searchResources('MedicationRequest', ref));
      const observations  = bundleEntries<Observation>(await searchResources('Observation', ref));
      const procedures    = bundleEntries<Procedure>(await searchResources('Procedure', ref));
      setData({ patient, conditions, immunizations, allergies, medications, observations, procedures });
    })()
      .catch((e: unknown) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Center h="100vh"><Loader size="xl" /></Center>;

  if (error) return (
    <Container py="xl">
      <Alert color="red" mb="md">{error}</Alert>
      <Button onClick={() => navigate('/')}>Back to search</Button>
    </Container>
  );

  if (!data) return null;

  return (
    <Container size="lg" py="xl">
      <Stack>
        <Button variant="subtle" onClick={() => navigate('/')} w="fit-content">
          ← Back
        </Button>
        <PatientHeader patient={data.patient} />
        <Tabs defaultValue="conditions">
          <Tabs.List>
            <Tabs.Tab value="conditions">Conditions</Tabs.Tab>
            <Tabs.Tab value="medications">Medications</Tabs.Tab>
            <Tabs.Tab value="allergies">Allergies</Tabs.Tab>
            <Tabs.Tab value="immunizations">Immunizations</Tabs.Tab>
            <Tabs.Tab value="observations">Observations</Tabs.Tab>
            <Tabs.Tab value="procedures">Procedures</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="conditions" pt="md">
            <ConditionsList items={data.conditions} />
          </Tabs.Panel>
          <Tabs.Panel value="medications" pt="md">
            <MedicationsList items={data.medications} />
          </Tabs.Panel>
          <Tabs.Panel value="allergies" pt="md">
            <AllergyList items={data.allergies} />
          </Tabs.Panel>
          <Tabs.Panel value="immunizations" pt="md">
            <ImmunizationsList items={data.immunizations} />
          </Tabs.Panel>
          <Tabs.Panel value="observations" pt="md">
            <ObservationsList items={data.observations} />
          </Tabs.Panel>
          <Tabs.Panel value="procedures" pt="md">
            <ProceduresList items={data.procedures} />
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </Container>
  );
}
