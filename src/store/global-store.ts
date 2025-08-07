import create from 'zustand';
import { getCurrentQuarter } from "../utils";

interface GlobalStore {
    currentSprint: { id: string; name: string };
    setCurrentSprint: (sprint: { id: string; name: string }) => void;
    sprints: { id: string; name: string }[];
    setSprints: (sprints: { id: string; name: string }[]) => void;

    isSprintsValid: boolean;
    setSprintsValid: (isValid: boolean) => void;

    constraints: import("@/model/types").IConstraint[];
    setConstraints: (constraints: import("@/model/types").IConstraint[]) => void;
    isConstraintsValid: boolean;
    setConstraintsValid: (isValid: boolean) => void;

    owners: { id: string, name: string }[];
    setOwners: (owners: { id: string, name: string }[]) => void;
    isOwnersValid: boolean;
    setOwnersValid: (isValid: boolean) => void;

    epics: { id: string, name: string, shortDesc?:string, epicDesc?:string, priority?:number }[];
    setEpics: (epics: { id: string, name: string, shortDesc?:string, epicDesc?:string, priority?:number }[]) => void;
    isEpicsValid: boolean;
    setEpicsValid: (isValid: boolean) => void;

    currentQuarter: {id:string, quarter:string, year:string};
    setCurrentQuarter: (quarter: {id:string, quarter:string, year:string}) => void;
}

export const useGlobalStore = create<GlobalStore>((set) => ({
    owners: [],
    sprints: [],
    constraints: [],
    epics: [],
    setOwners: (owners) => set({ owners }),
    setSprints: (sprints) => set({ sprints }),
    setConstraints: (constraints) => set({ constraints }),
    setEpics: (epics) => set({ epics }),
    isSprintsValid: false,
    setSprintsValid: (isValid) => set({ isSprintsValid: isValid }),
    isConstraintsValid: false,
    setConstraintsValid: (isValid) => set({ isConstraintsValid: isValid }),
    isOwnersValid: false,
    setOwnersValid: (isValid) => set({ isOwnersValid: isValid }),
    isEpicsValid: false,
    setEpicsValid: (isValid) => set({ isEpicsValid: isValid }),
    currentQuarter: getCurrentQuarter(), // Uses utility that returns the correct object shape
    setCurrentQuarter: (quarter) => set({ currentQuarter: quarter }),
    currentSprint: { id: 'S1Q22024', name: 'S1Q22024' },
    setCurrentSprint: (sprint) => set({ currentSprint: sprint }),
}));