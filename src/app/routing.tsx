/* This module intentionally exports router adapters alongside the Link component. */
/* eslint-disable react-refresh/only-export-components */
import type { ComponentProps } from 'react';
import {
  Link as TanStackLink,
  Navigate as TanStackNavigate,
  useNavigate as useTanStackNavigate,
  useParams as useTanStackParams,
} from '@tanstack/react-router';

export type AppLinkProps = Omit<ComponentProps<typeof TanStackLink>, 'to'> & { to: string };

export function Link({ to, ...props }: AppLinkProps) {
  return <TanStackLink {...props} to={to as never} />;
}

export function Navigate({ to }: { to: string }) {
  return <TanStackNavigate to={to as never} replace />;
}

export function useNavigate() {
  const navigate = useTanStackNavigate();
  return (to: string) => navigate({ to: to as never });
}

export function useParams() {
  return useTanStackParams({ strict: false }) as Record<string, string>;
}
