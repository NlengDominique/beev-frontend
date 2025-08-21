"use client"

import { ColumnDef } from "@tanstack/react-table"

type VehicleStatus = "in_use" | "available" | "charging";

type EngineType = "BEV" | "ICE"

interface VehicleTimestamp {
    human: string;
    string: string;
    local: string;
    timestamp: number;
}

export interface Vehicle {
    id: string;
    marque: string;
    modele: string;
    statut: VehicleStatus;
    type_moteur: EngineType;
    created_at: VehicleTimestamp;
    updated_at: VehicleTimestamp;
}



export const columns: ColumnDef<Vehicle>[] = [
    {
        accessorKey: "marque",
        header: "Marque",
    },
    {
        accessorKey: "modele",
        header: "Modele",
    },
    {
        accessorKey: "statut",
        header: "Statut",


    },
    {
        accessorKey: "type_moteur",
        header: "Type de moteur",
    }
]


