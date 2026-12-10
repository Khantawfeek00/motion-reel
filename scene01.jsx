// Placeholder: scene01.jsx contents were not opened in the source recording.
import React from 'react';
import { Stage, Header, Caption } from '../../assets/template/src/lib.jsx';
export const Scene01 = ({ dur, tone }) => (
  <Stage dur={dur} tone={tone}>
    <Header left="// 01" right="EXAMPLE" tone={tone} />
    <Caption tone={tone} beats={[{ t: 0, text: 'Example hook scene.' }]} />
  </Stage>
);
