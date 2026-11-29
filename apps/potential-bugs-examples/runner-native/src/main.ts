import './app.css';
import 'virtual:repro-extra-css';
import { Router } from '@effect/ui';
import { MasonHost } from '@nstudio/nativescript-effect-ui/mason';
import { findRepro, ReproPickerApp, ReproRoutes } from '../../registry.ts';

declare const __REPRO_ID__: string;

const selected = findRepro(__REPRO_ID__);
const RootComponent = selected ? selected.component : ReproPickerApp;

// Runs directly on stock upstream MasonHost.run — zero host patches!
MasonHost.run(RootComponent as any, {}, {
  title: selected ? `Repro ${selected.id}` : 'ns-effect-ui Repros',
  layer: Router.memory({ routes: ReproRoutes, url: '/' }),
});
