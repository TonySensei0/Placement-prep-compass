import type { SVGProps } from 'react';
import { BrainCircuit, Code2, ServerCog } from 'lucide-react';

export const AptitudeIcon = (props: SVGProps<SVGSVGElement>) => (
  <BrainCircuit color="hsl(var(--chart-1))" {...props} />
);

export const DsaIcon = (props: SVGProps<SVGSVGElement>) => (
  <Code2 color="hsl(var(--chart-2))" {...props} />
);

export const MernIcon = (props: SVGProps<SVGSVGElement>) => (
  <ServerCog color="hsl(var(--chart-3))" {...props} />
);
