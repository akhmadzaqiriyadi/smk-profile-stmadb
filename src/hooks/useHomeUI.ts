import { useReducer } from "react";
import type { AdbDivisionId } from "@/data/school";

export interface HomeUIState {
  activeAdb: AdbDivisionId;
  selectedMajorCode: string | null;
  selectedNewsId: string | null;
  contactOpen: boolean;
  contactSubject: string;
}

export type HomeUIAction =
  | { type: "SET_ADB"; division: AdbDivisionId }
  | { type: "OPEN_MAJOR"; code: string }
  | { type: "CLOSE_MAJOR" }
  | { type: "OPEN_NEWS"; id: string }
  | { type: "CLOSE_NEWS" }
  | { type: "OPEN_CONTACT"; subject?: string }
  | { type: "CLOSE_CONTACT" };

export const INITIAL_HOME_UI: HomeUIState = {
  activeAdb: "humas",
  selectedMajorCode: null,
  selectedNewsId: null,
  contactOpen: false,
  contactSubject: "Informasi Sekolah & PPDB / SPMB",
};

export function homeUIReducer(state: HomeUIState, action: HomeUIAction): HomeUIState {
  switch (action.type) {
    case "SET_ADB":
      return { ...state, activeAdb: action.division };
    case "OPEN_MAJOR":
      return { ...state, selectedMajorCode: action.code };
    case "CLOSE_MAJOR":
      return { ...state, selectedMajorCode: null };
    case "OPEN_NEWS":
      return { ...state, selectedNewsId: action.id };
    case "CLOSE_NEWS":
      return { ...state, selectedNewsId: null };
    case "OPEN_CONTACT":
      return {
        ...state,
        contactOpen: true,
        contactSubject: action.subject ?? "Informasi Sekolah & Kemitraan DUDI",
      };
    case "CLOSE_CONTACT":
      return { ...state, contactOpen: false };
    default:
      return state;
  }
}

export function useHomeUI() {
  const [state, dispatch] = useReducer(homeUIReducer, INITIAL_HOME_UI);

  return {
    state,
    setAdbDivision: (division: AdbDivisionId) => dispatch({ type: "SET_ADB", division }),
    openMajor: (code: string) => dispatch({ type: "OPEN_MAJOR", code }),
    closeMajor: () => dispatch({ type: "CLOSE_MAJOR" }),
    openNews: (id: string) => dispatch({ type: "OPEN_NEWS", id }),
    closeNews: () => dispatch({ type: "CLOSE_NEWS" }),
    openContact: (subject?: string) => dispatch({ type: "OPEN_CONTACT", subject }),
    closeContact: () => dispatch({ type: "CLOSE_CONTACT" }),
  };
}
