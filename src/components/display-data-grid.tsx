
"use client";
import {useGlobalStore} from "@/store/global-store";
import {AgGridReact} from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import {router} from "next/client";
import {useRouter} from "next/navigation";


export default function DisplayDataGrid({ columns, rows, routePrefix = "sprint", onRowClicked }: { columns?: any[], rows?: any[], routePrefix?: string, onRowClicked?: (event: any) => void }) {
    console.log("DisplayDataGrid rows:", rows);
    const router = useRouter();

    // Always use the rows prop passed in from the parent
    const columnDefs = columns ?? [
        { headerName: ' ', field: 'actions' },
        { headerName: 'Id', field: 'id' },
        { headerName: 'Name', field: 'name' },
    ];

    return (
        <div className="ag-theme-quartz" style={{ height: '400px', width: '100%' }}>
            <AgGridReact
                rowData={rows}
                // @ts-ignore
                columnDefs={columnDefs}
                defaultColDef={{
                    flex: 1,
                    minWidth: 100,
                    filter: true,
                    sortable: true,
                    resizable: true
                }}

                singleClickEdit={true}
                rowSelection="single"
                onGridReady={(params: any) => {
                    params.api.sizeColumnsToFit();
                }}
                {...(onRowClicked ? { onRowClicked } : {})}

            />
        </div>
  );
}