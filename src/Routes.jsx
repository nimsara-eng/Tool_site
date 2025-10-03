import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import QRCodeGenerator from './pages/qr-code-generator';
import ImageCompressor from './pages/image-compressor';
import ColorPaletteGenerator from './pages/color-palette-generator';
import PDFConverter from './pages/pdf-converter';
import TextUtilitiesSuite from './pages/text-utilities-suite';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/qr-code-generator" element={<QRCodeGenerator />} />
        <Route path="/image-compressor" element={<ImageCompressor />} />
        <Route path="/color-palette-generator" element={<ColorPaletteGenerator />} />
        <Route path="/pdf-converter" element={<PDFConverter />} />
        <Route path="/text-utilities-suite" element={<TextUtilitiesSuite />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
