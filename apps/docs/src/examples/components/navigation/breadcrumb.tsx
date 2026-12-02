import { Fragment, useState } from "react";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@magpie-ui/react";

const pages = ["Workspace", "Projects", "Roadmap"];

export default function BreadcrumbExample() {
  const [page, setPage] = useState(2);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {pages.slice(0, page + 1).map((name, index) => (
          <Fragment key={name}>
            <BreadcrumbItem>
              {index === page ? <BreadcrumbPage>{name}</BreadcrumbPage> : (
                <BreadcrumbLink href={`#${name.toLowerCase()}`} onClick={(event) => {
                  event.preventDefault();
                  setPage(index);
                }}>
                  {name}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {index < page && <BreadcrumbSeparator />}
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
