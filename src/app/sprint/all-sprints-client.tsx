"use client";
import DisplayDataGrid from "@/components/display-data-grid";

import { useRouter } from "next/navigation";

export default function AllSprintsClient({ sprints }: { sprints: any[] }) {
  const router = useRouter();
  return (
    <DisplayDataGrid
      columns={[{ headerName: "Sprint Name", field: "name" }]}
      rows={sprints}
      routePrefix="sprint"
      onRowClicked={(event) => {
        if (event.data?.id) {
          router.push(`/sprint/${event.data.id}`);
        }
      }}
    />
  );
}
