import 'react';

/* eslint-disable @typescript-eslint/no-unused-vars -- the type parameter must match React's declaration */
// React 18 passes these attributes through but its types do not declare them yet
declare module 'react' {
  interface HTMLAttributes<T> {
    popover?: 'auto' | 'manual';
  }
  interface ButtonHTMLAttributes<T> {
    popovertarget?: string;
    popovertargetaction?: 'show' | 'hide' | 'toggle';
  }
}
