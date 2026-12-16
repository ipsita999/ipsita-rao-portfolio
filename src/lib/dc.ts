'use client';
import { useReducer, useRef } from 'react';
import type { CSSProperties } from 'react';

/**
 * Tiny class-component shim so the shop's interaction logic (written as
 * a class with state + renderVals) runs as a React hook.
 */
export class DCLogic<P = any, St = any> {
  props: P;
  state!: St;
  private rerender?: () => void;
  constructor(props: P) {
    this.props = props;
  }
  setState(update: Partial<St>) {
    this.state = { ...this.state, ...update };
    this.rerender?.();
  }
  /** @internal */
  bind(rerender: () => void) {
    this.rerender = rerender;
  }
}

export function useDC<T extends DCLogic>(Cls: new (props: any) => T, props: any) {
  const [, force] = useReducer((x: number) => x + 1, 0);
  const ref = useRef<T | null>(null);
  if (!ref.current) ref.current = new Cls(props);
  ref.current.props = props;
  ref.current.bind(force);
  return (ref.current as any).renderVals();
}

/** Inline style helper that allows CSS custom properties like --r. */
export const S = (o: Record<string, string>) => o as CSSProperties;
