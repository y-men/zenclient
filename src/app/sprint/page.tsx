
// TODO Display list of sprints
// TODO Generalize the page with all the setup and use it in sprints page

import { retrieveActiveSprints } from "@/actions";
import { HydrateGlobalStore } from "@/components/hydrate-store";
import { useGlobalStore } from "@/store/global-store";
import React from "react";
import Link from "next/link";
import AllSprintsClient from "./all-sprints-client";

export default async function AllSprints() {
    const sprints = await retrieveActiveSprints();
    return (
        <div className="container-fluid d-flex flex-column" style={{ height: "100%" }}>
            <h1> Sprints</h1>

            <HydrateGlobalStore>
                <AllSprintsClient sprints={sprints} />
            </HydrateGlobalStore>
        </div>
    );
}
