"use client";
import {HydrateGlobalStore} from "@/components/hydrate-store";
import MatrixFormGrid from "@/components/matrix-form-grid";
import {WithEpics} from "@/app/epic/with-epics";
import {addEpicAction} from "@/actions";
import { useGlobalStore } from "@/store/global-store";

interface EpicsPageClientProps {
  epics: { id: string; name: string }[];
  epicsHeadCountInvestment: any;
}

export default function EpicsPageClient({ epics, epicsHeadCountInvestment }: EpicsPageClientProps) {
  const currentQuarter = useGlobalStore(state => state.currentQuarter);

  return (
    <div className="container-fluid d-flex flex-column" style={{height: '100%'}}>
      <h1>Epics {currentQuarter.quarter}-{currentQuarter.year}</h1>
      <HydrateGlobalStore>
        <WithEpics>
          <MatrixFormGrid
            y={epics}
            headerName={"Epic"}
            totalUnits={1}
            addtionalActions={[{ name: `Add Epic`, action: addEpicAction }]}
            // @ts-ignore
            initialData={epicsHeadCountInvestment}
          />
        </WithEpics>
      </HydrateGlobalStore>
    </div>
  );
}
