import { mondayClient } from './monday-client';

describe('mondayClient', () => {
  it('should work', () => {
    expect(mondayClient()).toEqual('monday-client');
  });
});
