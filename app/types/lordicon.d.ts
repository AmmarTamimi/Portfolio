// types/lordicon.d.ts
import 'react';

declare module 'react' {
  interface JSX {
    IntrinsicElements: {
      'lord-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        trigger?: string;
        colors?: string;
        delay?: string;
        state?: string;
        target?: string;
      };
    };
  }
}