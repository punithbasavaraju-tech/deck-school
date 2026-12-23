import { MemoryRouter } from 'react-router';
import { mountApp } from '../../src/app/mountApp';

// Hosted previews run in a sandboxed frame where the address bar cannot follow
// the app, so the review copy keeps its route in memory.
mountApp(MemoryRouter);
