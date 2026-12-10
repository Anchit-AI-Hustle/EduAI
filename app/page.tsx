import EveryYearSchoolWorkspace from "./EveryYearSchoolWorkspace";
import embedded from "../content-embedded.json";

export const dynamic = "force-static";

export default function HomePage() {
  const { masterIndex, curricula } = embedded as {
    masterIndex: any;
    curricula: Record<string, any>;
  };

  return (
    <main>
      <EveryYearSchoolWorkspace masterIndex={masterIndex} initialCurricula={curricula} />
    </main>
  );
}
