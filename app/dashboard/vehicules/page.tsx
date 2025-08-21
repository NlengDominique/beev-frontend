
import {columns,Vehicle} from "@/app/dashboard/vehicules/columns";

import {DataTable} from "@/app/dashboard/vehicules/data-table";

async function getVehicules() {

    const response = await fetch('http://backend.test/api/v1/vehicles')

    const vehicles = await response.json()

    return vehicles as Vehicle[]

}


export default async function Page() {
    const data = await getVehicules()

    return (
        <div className="container mx-auto py-10">
            <DataTable columns={columns} data={data} />
        </div>
    )
}