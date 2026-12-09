/* eslint-disable */
import React from "react";
import { mapHref } from "./map";
export default function Link({ href, children, ...rest }: any) { return <a href={mapHref(String(href))} {...rest}>{children}</a>; }
