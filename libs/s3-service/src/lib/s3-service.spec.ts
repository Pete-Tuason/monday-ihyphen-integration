import { s3Service } from './s3-service';

describe('s3Service', () => {
  it('should work', () => {
    expect(s3Service()).toEqual('s3-service');
  });
});
