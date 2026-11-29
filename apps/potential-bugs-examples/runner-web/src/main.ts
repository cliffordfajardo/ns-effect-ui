import './main.css';
import 'virtual:repro-extra-css';
import { BrowserHost, BrowserRouter } from '@effect/ui/html';
import * as Effect from 'effect/Effect';
import * as Layer from 'effect/Layer';
import { findRepro, ReproPickerApp, ReproRoutes } from '../../registry.ts';

declare const __REPRO_ID__: string;

const urlParam = new URLSearchParams(window.location.search).get('repro') ?? undefined;
const selected = findRepro(urlParam || __REPRO_ID__);
const RootComponent = selected ? selected.component : ReproPickerApp;

const Main = BrowserHost.mount(
  RootComponent as any,
  {},
  document.getElementById('app')!,
).pipe(Layer.provide(BrowserRouter.layer({ routes: ReproRoutes })));

Effect.runFork(Layer.launch(Main as Layer.Layer<never, never, never>));
