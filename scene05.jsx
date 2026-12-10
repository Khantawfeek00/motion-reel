// Placeholder: scene05.jsx contents were not opened in the source recording.
import React from 'react';
import { Stage, Header, Caption } from '../../assets/template/src/lib.jsx';
export const Scene05 = ({ dur, tone }) => (
  <Stage dur={dur} tone={tone}>
    <Header left="// 05" right="EXAMPLE" tone={tone} />
    <Caption tone={tone} beats={[{ t: 0, text: 'Example closing scene.' }]} />
  </Stage>
);
