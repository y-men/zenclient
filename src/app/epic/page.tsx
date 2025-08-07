
import {HydrateGlobalStore} from "@/components/hydrate-store";
import MatrixFormGrid from "@/components/matrix-form-grid";
import {dlog} from "@/utils";
import {redirect} from "next/navigation";
import {WithEpics} from "@/app/epic/with-epics";
import {addEpicAction, retriveEpicsHeadCountInvestment} from "@/actions";
import { useGlobalStore } from "@/store/global-store";
import { use } from "react";
import EpicsPageClient from "./epics-page-client";


export default async function EpicsPage() {
    //Just a dummy data
    const epics = [{ id: '1', name: 'Epic 1' }, { id: '2', name: 'Epic 2' }, { id: '3', name: 'Epic 3' }];
    const epicsHeadCountInvestment = await retriveEpicsHeadCountInvestment();
    return (
        <EpicsPageClient
            epics={epics}
            epicsHeadCountInvestment={epicsHeadCountInvestment}
        />
    );
}
