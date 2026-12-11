import React, { Suspense } from "react";
import {createRoot} from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import router from "@route/index"
import Loading from '@/loading'
import './index.scss'

const container = document.getElementById("root") as HTMLElement;
const root = createRoot(container);
root.render(
    <React.StrictMode>
      <Suspense fallback={<Loading />}>
        <RouterProvider router={router} />
      </Suspense>
    </React.StrictMode>
);
