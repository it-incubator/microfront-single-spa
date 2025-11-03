import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ReactDOMClient from "react-dom/client";
import singleSpaReact from "single-spa-react";

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

export const { bootstrap, mount, unmount } = singleSpaReact({
    React,
    ReactDOMClient,
    domElementGetter: () => document.getElementById('dashboard-root')!,
    rootComponent: App,
    errorBoundary(err, info, props) {
        // https://reactjs.org/docs/error-boundaries.html
        return <div>This renders when a catastrophic error occurs</div>;
    },
});
