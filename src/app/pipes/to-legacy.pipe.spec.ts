import { ToLegacyPipe } from './to-legacy.pipe';

describe('ToLegacyPipe', () => {
  it('create an instance', () => {
    const pipe = new ToLegacyPipe();
    expect(pipe).toBeTruthy();
  });
});
