// eslint-disable-next-line react/display-name
"use client";
import React, { useState } from "react";
import { useGlobalStore } from "@/store/global-store";
import DisplayDataGrid from "@/components/display-data-grid";
import { retrieveConstraints } from "@/actions/index";
import type { IConstraint } from "@/model/types";
import { updateConstraintValueServer } from "@/actions/constraint-actions";

// Update the constraint value in the database via server action
async function updateConstraintValue(id: string, value: number, name: string, units: string) {
  await updateConstraintValueServer(id, value, name, units);
}

/**
 * ConstraintsDataGrid now accepts an onSave prop (a server action) from its parent Server Component.
 * This is the recommended Next.js App Router pattern for calling server actions from client components.
 * The previous dynamic import is commented out below for reference.
 */
export default function ConstraintsDataGrid({ onSave }: { onSave: (updates: { id: string, value: number, name: string, units: string }[]) => Promise<any> }) {
  // Get constraints from the global store
  const constraints: IConstraint[] = useGlobalStore((state) => state.constraints);
  const setConstraints = useGlobalStore((state) => state.setConstraints);
  const isConstraintsValid = useGlobalStore((state) => state.isConstraintsValid);
  const setConstraintsValid = useGlobalStore((state) => state.setConstraintsValid);
  const [editedRows, setEditedRows] = useState<{ [id: string]: number }>({});
  const [saving, setSaving] = useState(false);

  // Fetch constraints if not valid (fixes hydration/timing issues)
  React.useEffect(() => {
    if (!isConstraintsValid) {
      (async () => {
        const constraintsFromDb = await retrieveConstraints();
        setConstraints(constraintsFromDb || []);
        setConstraintsValid(true);
      })();
    }
  }, [isConstraintsValid, setConstraints, setConstraintsValid]);

  if (!isConstraintsValid) {
    return <div>Loading constraints...</div>;
  }

  // Columns for the grid
  const columns = [
    { headerName: "Name", field: "name", editable: false },
    { headerName: "Units", field: "units", editable: false },
    {
      headerName: "Value",
      field: "value",
      editable: true,
      valueParser: (params: any) => Number(params.newValue),
      onCellValueChanged: (params: any) => {
        setEditedRows((prev) => ({ ...prev, [params.data.id]: params.newValue }));
      },
    },
  ];

  // Prepare rows for the grid
  const rows = constraints.map((c) => ({ ...c, value: editedRows[c.id] ?? c.value }));

  // Save handler
  const handleSave = async () => {
    setSaving(true);
    // Use the merged rows (with edits) for the update
    const updates = rows.map((c) => ({
      id: c.id,
      value: c.value,
      name: c.name,
      units: c.units,
    }));
    // Preferred: use the server action passed as a prop from the parent Server Component
    await onSave(updates);
    // ---
    // Previous working version using dynamic import for server action:
    // This is less idiomatic in Next.js App Router and can be removed after migration.
    // const { updateManyConstraintsServer } = await import("@/actions/constraint-actions");
    // await updateManyConstraintsServer(updates);
    // ---
    // Refresh constraints from DB
    const updatedConstraints = await retrieveConstraints();
    setConstraints(updatedConstraints || []);
    setEditedRows({});
    setSaving(false);
  };



  return (
    <div>
      <button className="btn btn-primary mb-2" onClick={handleSave} disabled={saving}>
        {saving ? "Saving..." : "Save"}
      </button>
      <DisplayDataGrid
        columns={columns}
        rows={rows}
        routePrefix={"constraints"}
      />
    </div>
  );
}