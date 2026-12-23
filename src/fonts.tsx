import React from "react";
import { AbsoluteFill, staticFile } from "remotion";

export const FontLoader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill>
      <style>
        {`
          @font-face {
            font-family: 'Poppins';
            src: url('${staticFile("fonts/Poppins-SemiBold.ttf")}') format('truetype');
            font-weight: 600;
            font-style: normal;
            font-display: block;
          }
          @font-face {
            font-family: 'Poppins';
            src: url('${staticFile("fonts/Poppins-ExtraBold.ttf")}') format('truetype');
            font-weight: 800;
            font-style: normal;
            font-display: block;
          }
          @font-face {
            font-family: 'Inter';
            src: url('${staticFile("fonts/Poppins-SemiBold.ttf")}') format('truetype');
            font-weight: 600;
            font-style: normal;
            font-display: block;
          }
        `}
      </style>
      {children}
    </AbsoluteFill>
  );
};
