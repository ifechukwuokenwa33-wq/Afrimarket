import React from 'react';
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

function SwaggerDocs() {
  return (
    <div className="docs-page">
      <SwaggerUI url="/openapi.yaml" />
    </div>
  );
}

export default SwaggerDocs;
